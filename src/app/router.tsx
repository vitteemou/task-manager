import { createBrowserRouter } from 'react-router-dom';
import { TaskListPage } from '@/pages/TaskListPage/TaskListPage'
import { TaskPage } from '@/pages/TaskPage/TaskPage';
import { TaskFormPage } from '@/pages/TaskFormPage/TaskFormPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <TaskListPage />,
  },
  {
    path: '/task/:id',
    element: <TaskPage />,
  },
  {
    path: '/task/:id/edit',
    element: <TaskFormPage />,
  },
  {
    path: '/create',
    element: <TaskFormPage />,
  },
]);
