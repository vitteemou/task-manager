# Task Manager

Task Manager is a frontend test application for managing tasks.
The project is implemented with modern FE stack: React 18, Typescript, MaterialUI, json-server for mock backend

Business logic includes CRUD operations, form handling, validation, data filtering.

---

## Features

- View task list
- Create a new task
- Edit an existing task
- View a single task page
- Delete a task with confirmation
- Work with tags (selection from list)
- Form validation
- Asynchronous data loading
- Loading and error states

---

## Project Architecture

The project follows a feature-based architecture approach.

- Code is organized by business features (tasks, tags)
- UI, API, and data models are separated
- Forms are decoupled from UI components
- Server state is managed via RTK Query
- Components are loosely coupled and reusable

---

## Get Started

Full instruction below

### Prerequisites

- Node.js (v18+ recommended)
- npm

### 1. Install dependencies

```bash
npm install

```

### 2. Run mock API server

In a separate terminal:

```
npm run server
```

The mock backend will be available at:

```http://localhost:3001```


### 3. Run client application

In another terminal:

```npm run dev```


The app will be available at:

```http://localhost:3000```




