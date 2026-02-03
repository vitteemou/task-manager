import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
} from '@mui/material';

import React from 'react';

import { TagsAutocomplete } from '@/features/tags/ui/TagsAutocomplete';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useParams } from 'react-router-dom';

import {
  useGetTaskByIdQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation
} from '@/features/tasks/api/tasksApi';

import { taskSchema, TaskSchema } from '@/features/tasks/model/schema';

export const TaskFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { data: task } = useGetTaskByIdQuery(id!, {
    skip: !isEditMode,
  });

  const [createTask] = useCreateTaskMutation();
  const [updateTask] = useUpdateTaskMutation();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid },
  } = useForm<TaskSchema>({
    resolver: zodResolver(taskSchema),
    mode: 'onChange',
    defaultValues: {
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      deadline: '',
      tags: [],
    },
  });

  React.useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        deadline: task.deadline,
        tags: task.tags,
      });
    }
  }, [task, reset]);

  const onSubmit = async (data: TaskSchema) => {
    const now = new Date().toISOString();

    if (isEditMode && task) {
      await updateTask({
        ...task,
        ...data,
        updatedAt: now,
      });
    } else {
      await createTask({
        ...data,
        createdAt: now,
        updatedAt: now,
      });
    }

    navigate('/');
  };

  return (
    <Box maxWidth={600}>
      <Typography variant="h4" mb={2}>
        {isEditMode ? 'Edit task' : 'Create task'}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          {/* Title */}
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Title"
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            )}
          />


          {/* Description */}
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                multiline
                rows={4}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            )}
          />

          {/* Status */}
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <TextField {...field} select label="Status">
                <MenuItem value="todo">To do</MenuItem>
                <MenuItem value="inProgress">In progress</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </TextField>
            )}
          />

          {/* Priority */}
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <RadioGroup {...field} row>
                <FormControlLabel
                  value="low"
                  control={<Radio />}
                  label="Low"
                />
                <FormControlLabel
                  value="medium"
                  control={<Radio />}
                  label="Medium"
                />
                <FormControlLabel
                  value="high"
                  control={<Radio />}
                  label="High"
                />
              </RadioGroup>
            )}
          />

           {/* Deadline */}
          <Controller
            name="deadline"
            control={control}
            render={({ field }) => (

            <TextField
              {...field}
              type="date"
              label="Deadline"
              InputLabelProps={{ shrink: true }}
              error={!!errors.deadline}
              helperText={errors.deadline?.message}
              fullWidth
            />
          )}
/>

          {/* Tags */}
          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <TagsAutocomplete
                value={field.value}
                onChange={field.onChange}
                error={errors.tags?.message}
              />
            )}
           />

          {/* Submit */}
          <Button type="submit" variant="contained">
            {isEditMode ? 'Save changes' : 'Create task'}
          </Button>
        </Stack>
      </form>

      <pre style={{ background: '#f5f5f5', padding: 12 }}>
  {JSON.stringify(
    {
      isValid,
      errors,
      values: watch(),
    },
    null,
    2
  )}
</pre>
    </Box>
  );
};