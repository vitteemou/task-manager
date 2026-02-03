import { Autocomplete, Chip, TextField } from '@mui/material';

import { useGetTagsQuery } from '../api/tagsApi';

interface Props {
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

export const TagsAutocomplete = ({ value, onChange, error }: Props) => {
  const { data: tags = [] } = useGetTagsQuery();

  const selectedTags = tags.filter((tag) =>
    value.includes(tag.id)
  );

  return (
    <Autocomplete
      multiple
      options={tags}
      getOptionLabel={(option) => option.name}
      value={selectedTags}
      onChange={(_, newValue) =>
        onChange(newValue.map((tag) => tag.id))
      }
      renderTags={(tagValue, getTagProps) =>
        tagValue.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={option.id}
            label={option.name}
          />
        ))
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label="Tags"
          error={!!error}
          helperText={error}
        />
      )}
    />
  );
};
