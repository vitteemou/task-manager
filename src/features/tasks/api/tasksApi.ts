import { baseApi } from '@/shared/api/baseApi';
import { Task, TaskStatus } from '../model/types';

export const tasksApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // GET /tasks
        getTasks: builder.query<Task[], void>({
            query: () => '/tasks',
            providesTags: ['Tasks'],
        }),
        // GET /tasks/:id
        getTaskById: builder.query<Task, string>({
            query: (id) => `/tasks/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Tasks', id }],
        }),
        // POST /tasks
        createTask: builder.mutation<Task, Omit<Task, 'id'>>({
            query: (task) => ({
                url: '/tasks',
                method: 'POST',
                body: task,
            }),
            invalidatesTags: ['Tasks'],
        }),
        // PUT /tasks/:id
        updateTask: builder.mutation<Task, Task>({
            query: ({ id, ...task }) => ({
                url: `/tasks/${id}`,
                method: 'PUT',
                body: task
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: 'Tasks', id },
            ],
        }),
        // PATCH /tasks/:id
        patchTaskStatus: builder.mutation<
          Task, 
          { id: string, status: TaskStatus }
        >({
            query: ({ id, status }) => ({
                url: `tasks/${id}`,
                method: 'PATCH',
                body: { status, updatedAt: new Date().toISOString() },
            }),
            invalidatesTags: (_result, _error, { id }) => [
                { type: 'Tasks', id },
            ],
        }),
        // DELETE /tasks/:id
        deleteTask: builder.mutation<void, string>({
            query: (id) => ({
                url: `tasks/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Tasks'],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useGetTaskByIdQuery,
    useCreateTaskMutation,
    useUpdateTaskMutation,
    usePatchTaskStatusMutation,
    useDeleteTaskMutation
} = tasksApi;
