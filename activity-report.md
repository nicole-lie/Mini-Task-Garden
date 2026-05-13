# Mini Task Application Activity Report

## Activity Title
Build a Mini Task Application using Expo Router and SQLite.

## Overview
This app includes:
- `lib/database.ts` — SQLite database setup with a `tasks` table.
- `app/index.tsx` — Home screen with a girly green welcome card.
- `app/tasks.tsx` — Task list screen with add, detail navigation, and delete support.
- `app/add-tasks.tsx` — Add task form with title, description, status selection, and save button.
- `app/task-detail.tsx` — Task details screen showing ID, title, description, and status.
- `app/(tabs)/_layout.tsx` — Expo Router bottom tab layout with icons and database initialization.

## Design Concept
The UI uses a girly green palette with soft pastel greens, clean rounded cards, and gentle shadows to make the app feel fresh and friendly.

## Files and Features
### `lib/database.ts`
- Initializes the SQLite database.
- Creates the `tasks` table with `id`, `title`, `description`, and `status`.
- Exposes `addTask`, `deleteTask`, and `getTask`.

### `app/index.tsx`
- Created as the Home screen.
- Includes a greeting card and quick shortcut to the Tasks screen.
- Calls `initDatabase()` on startup.

### `app/tasks.tsx`
- Displays all saved tasks.
- Shows task status badges.
- Includes a `+ New` button to navigate to Add Task.
- Includes a delete button for each task.
- Navigates to Task Detail screen.

### `app/add-tasks.tsx`
- Form for creating a new task.
- Includes title and description inputs.
- Includes status chips for selection.
- Saves tasks into SQLite and returns to `/tasks`.

### `app/task-detail.tsx`
- Displays the selected task.
- Shows Task ID, title, description, and status.
- Includes a Back button.

### `app/(tabs)/_layout.tsx`
- Sets up Expo Router tabs.
- Uses icon buttons for Home, Tasks, Add Task.
- Hides the Task Detail route from the tab bar.
- Initializes the database on app startup.

## Notes
- The current emulator/mobile output is not captured here, but the app now has the requested screens and a professional, girly green theme.
- To create a PDF or DOCX, convert this Markdown file using your preferred tool.
