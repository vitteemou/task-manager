import { useGetTasksQuery } from "@/features/tasks/api/tasksApi";

import { Typography, Grid } from '@mui/material';

import { TaskCard } from '@/features/tasks/ui/TaskCard';

export const TaskListPage = () => {
    const { data, isLoading, error } = useGetTasksQuery();

    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>{ `Error loading tasks: ${JSON.stringify(error)}`} </div>;

    return (
    <>
      <Typography variant="h4" mb={2}>
        Tasks
      </Typography>

      <Grid container spacing={2}>
        {data?.map((task) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={task.id}>
            <TaskCard task={task} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}