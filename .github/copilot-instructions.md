# Project instructions

- Before starting work in a new chat, read the root `LESSONS.md` for learning progress and project decisions.
- This is an Angular app for managing daily tasks.
- Keep the agreed MVP focused on adding, viewing, completing, editing, and deleting tasks.
- Do not add reminders, categories, or synchronization unless the user approves them.
- Put reusable Angular components in `src/app/components`, with a dedicated skill in `.github/skills` for each component.
- Use `main` as the primary branch. Create `develop` from `main`, and create each `feature/<short-name>` branch from `develop`.
- Merge feature branches into `develop` through pull requests. When the application is ready, merge `develop` into `main` through a pull request.
- Ask for the user's explicit permission before pushing changes to any branch.
- Before creating a new feature branch, ensure that `develop` is up to date with previous changes from previous branches by pulling the latest changes from the remote repository and merging them into `develop`, and that any local changes are committed and stashed if necessary.
- Automatocally create Pull  Request from `feature/<short-name>` to `develop` after pushing changes.
- Automatiсally start code review with using github copilot
- Replace CRLF to LF in all project files to maintain consistent line endings.
- Ensure that all Angular components follow the agreed project structure and naming conventions.
