# Task Tracker CLI 
# https://roadmap.sh/projects/task-tracker

This project provides a RESTful API for managing tasks, consumed via a command-line interface (CLI).

## Getting Started

To start the server, run the following command:

```bash
npm run start
```

## CLI Usage

Here are the command-line commands and their functionalities:

- **Add a task:**
  ```bash
  node ./src/task-cli add "YOUR_TASK_DESCRIPTION"
  ```

- **Update a task:**
  ```bash
  node ./src/task-cli update <TASK_ID> "NEW_TASK_DESCRIPTION"
  ```

- **Delete a task:**
  ```bash
  node ./src/task-cli delete <TASK_ID>
  ```

- **Mark a task as in progress:**
  ```bash
  node ./src/task-cli mark-in-progress <TASK_ID>
  ```

- **Mark a task as done:**
  ```bash
  node ./src/task-cli mark-done <TASK_ID>
  ```

- **List all tasks:**
  ```bash
  node ./src/task-cli list
  ```

- **List tasks by status:**
  ```bash
  node ./src/task-cli list <STATUS>
  ```
  Available statuses: `done`, `todo`, `in-progress`