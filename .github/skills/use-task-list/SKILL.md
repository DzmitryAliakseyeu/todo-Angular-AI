---
name: use-task-list
description: Use when adding, reusing, or changing the Angular task list.
---

# Task list

- The standalone `TaskList` component is in `src/app/components/task-list`.
- Import `TaskList` and render `<app-task-list [tasks]="tasks()" />`.
- Pass a readonly array of `Task` objects from `src/app/task.ts`. IDs must be unique within the list.
- The component displays titles in order, wraps long unbroken titles, and shows an empty-state message when there are no tasks. The parent owns the collection; keep the component test alongside its implementation.
