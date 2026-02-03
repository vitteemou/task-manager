import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';

import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import {
  useGetTaskByIdQuery,
  useDeleteTaskMutation,
} from '@/features/tasks/api/tasksApi';

export const TaskPage = () => {
    const { id } = useParams<{id: string}>();
    const navigate = useNavigate();

    const { data: task, isLoading, error } = useGetTaskByIdQuery(id!);
    const [deleteTask] = useDeleteTaskMutation();

    const [open, setOpen] = useState(false);

    if(isLoading) {
        return <CircularProgress />
    }

    if(error || !task) {
        return <Typography>Error loading task</Typography>
    }

    const handleDelete = async () => {
        await deleteTask(task.id);
        navigate('/');
    };

    return (
        <Box>
            <Stack spacing={2}>
                <Typography variant="h4">
                    {task.title}
                </Typography>

                {task.description && (
                    <Typography>{task.description}</Typography>
                )}

                <Typography>Status: {task.status}</Typography>
                <Typography>Priority: {task.priority}</Typography>
                <Typography>Deadline: {task.deadline}</Typography>

                <Stack direction="row" spacing={1}>
                  {task.tags.map((tag) => (
                   <Chip key={tag} label={tag} />
                  ))}
                </Stack>

                <Typography variant="body2" color="text.secondary">
                  Created: {new Date(task.createdAt).toLocaleString()}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Updated: {new Date(task.updatedAt).toLocaleString()}
                </Typography>

                <Stack direction="row" spacing={2} mt={2}>
                    <Button
                      variant="contained"
                      onClick={() => navigate(`/task/${task.id}/edit`)}
                    >
                        Edit
                    </Button>

                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => setOpen(true)}
                    >
                        Delete
                    </Button>
                </Stack>
            </Stack>

            {/* Confirm delete modal */}
            <Dialog open={open} onClose={() => setOpen(false)}>
              <DialogTitle>Delete task</DialogTitle>

              <DialogContent>
                <DialogContentText>
                  Are you sure you want to delete this task?
                </DialogContentText>
              </DialogContent>

              <DialogActions>
                <Button onClick={() => setOpen(false)}>Cancel</Button>

                <Button color="error" onClick={handleDelete}>
                  Delete
                </Button>
              </DialogActions>
            </Dialog>
        </Box>
    );
}