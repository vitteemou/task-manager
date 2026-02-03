import { TaskPriority, TaskStatus } from "./types";

export interface TaskFormValues {
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    deadline: string;
    tags: string[];
};