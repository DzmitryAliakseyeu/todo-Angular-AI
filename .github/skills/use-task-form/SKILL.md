---
name: use-task-form
description: Use when adding, reusing, or changing the Angular task creation form.
---

# Task form

- The standalone `TaskForm` component is in `src/app/components/task-form`.
- Import `TaskForm` and render `<app-task-form inputId="unique-id" (taskAdded)="addTask($event)" />`.
- Give each instance a unique `inputId` for its label and validation message.
- `taskAdded` emits a trimmed, nonempty title. The component shows an error for an empty title and clears the input after a valid submission.
- The parent owns the task collection and handles the emitted title. Keep the component test alongside its implementation.
