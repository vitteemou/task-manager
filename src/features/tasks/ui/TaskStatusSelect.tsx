import {
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';

import { TaskStatus } from '../model/types';

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To do',
  inProgress: 'In progress',
  done: 'Done',
};

interface Props {
  value: TaskStatus;
  onChange: (status: TaskStatus) => void;
}

export const TaskStatusSelect = ({value, onChange}: Props) => {
    const handleChange = (event: SelectChangeEvent) => {
        onChange(event.target.value as TaskStatus);
    };

    return (
      <Select size="small" value={value} onChange={handleChange}>
        {(Object.entries(STATUS_LABELS) as [TaskStatus, string][]).map(
          ([value, label]) => (
            <MenuItem key={value} value={value}>
              {label}
            </MenuItem>
          )
        )}
      </Select>
    );
}