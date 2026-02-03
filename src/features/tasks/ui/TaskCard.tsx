import {
    Card,
    CardContent,
    Chip,
    Stack,
    Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { Task } from '../model/types';
import { TaskStatusSelect } from './TaskStatusSelect';

import { usePatchTaskStatusMutation } from '../api/tasksApi';

interface Props {
    task: Task
};

export const TaskCard = ({ task }: Props) => {
  const navigate = useNavigate();
  const [patchStatus] = usePatchTaskStatusMutation();

  const isOverdue =
    task.status !== 'done' &&
    new Date(task.deadline) < new Date();

  const handleStatusChange = (status: Task['status']) => {
    patchStatus({ id: task.id, status });
  };

  return (
    <Card
      sx={{
        border: isOverdue ? '1px solid red' : undefined,
        cursor: 'pointer',
      }}
      onClick={() => navigate(`/task/${task.id}`)}
    >
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="h6">
            {task.title}
          </Typography>

          {task.description && (
            <Typography variant="body2" color="text.secondary">
              {task.description}
            </Typography>
          )}

          <Typography variant="body2">
            Deadline: {task.deadline}
          </Typography>

          <Typography variant="body2">
            Priority: {task.priority}
          </Typography>

          <Stack direction="row" spacing={1}>
            {task.tags.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>

          <TaskStatusSelect
            value={task.status}
            onChange={handleStatusChange}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};