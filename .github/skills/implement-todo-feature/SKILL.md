---
name: implement-todo-feature
description: Use when asked to add, change, or fix a feature in this Angular daily task app.
---

# Implement a TODO feature

Follow this workflow when implementing a requested feature:

1. Read the project instructions and inspect the existing app structure, related code, and tests. Follow established patterns; do not assume the app's architecture.
2. Check the Git working tree and verify that `main` and `develop` exist, with `develop` based on `main`. If the repository or a branch is missing, there are uncommitted changes, or the branch state is unclear, stop and ask the user how to proceed. Do not discard or overwrite changes.
3. Create a separate feature branch from `develop`, using a short name such as `feature/add-task`. Do not implement the feature directly on `main` or `develop`. If the branch name already exists, ask the user how to proceed.
4. Make the smallest change that satisfies the request and stays within the agreed MVP. Do not add reminders, categories, or synchronization without the user's approval. Put reusable Angular components in `src/app/components` and create or update a dedicated skill in `.github/skills` for each one.
5. Add or update focused unit tests for the changed behavior. Run the relevant tests, fix failures, and rerun them. Report any checks that could not be run.
6. Place each test file alongside the feature file it tests, using the same base name with a `.spec.ts` suffix.
7. Summarize the implementation and validation results. Before pushing changes to any branch, ask for the user's explicit permission and wait for approval.
8. Before every merge, perform a code review and describe the changes in the pull request. Do not merge until the repository owner explicitly approves. After receiving permission to push, transfer the feature branch with the user's permission, open a pull request from the feature branch into `develop`, perform a code review, and provide the repository owner with a pull request description for approval. When the application is ready, open a pull request from `develop` into `main`; before merging, perform another code review, describe the pull request, and wait for approval from the repository owner.
