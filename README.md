# My Doist

A Kanban-style task management app built with React and TypeScript. Organize work into Draft, Active, and Completed columns, manage task details, and move tasks between stages with drag and drop.

## Features

- Create tasks with a title, description, priority, start date, and due date.
- Edit and delete tasks.
- Organize tasks across Draft, Active, and Completed columns.
- Move tasks with drag and drop.
- Persist task data in the browser using Zustand and local storage.
- Restore task dates after refreshing the page
- Validate task form dates and persisted task records
- Validate required fields and date ranges.

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Zustand with persist middleware
- Atlaskit Pragmatic Drag and Drop

## Getting started

### Requirements

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/hsnaregia/my-app.git
cd my-app
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production build

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

### Tests

```bash
npm test
```

The unit tests cover date-input parsing, invalid calendar dates, task form validation, and restoration of serialized LocalStorage tasks.

## Project structure

```text
src/
  assets/          # Icons, images, and fonts
  components/
    layout/        # Sidebar, workspace, and task columns
    ui/            # Task cards, forms, columns, and modals
  hooks/           # Drag-and-drop behavior
  store/           # Zustand task store
  App.tsx
  main.tsx
types/             # Shared TypeScript types
```

## Data storage

Tasks are stored locally in the browser under the `task-storage` key. No backend or account synchronization is currently configured. Clearing browser storage will remove locally saved tasks.

## Current limitations

- Data is local to the current browser and is not synchronized across devices.
- Authentication, collaboration, and remote backups are not implemented.
- The theme and navigation controls are currently presentation-level UI and do not provide full theme switching or routing.

## License

No explicit open-source license has been added to this repository yet.
