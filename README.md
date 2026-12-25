# Task Board

A Kanban-style task management application built with React and TypeScript. It organizes tasks across workflow columns and uses drag-and-drop interactions to move tasks between stages.

## Features

- Task board with workflow columns.
- Create and manage task cards.
- Drag-and-drop task movement.
- Zustand-based state management.
- Persisted client-side application state.

## Built With

- React
- TypeScript
- Vite
- Zustand
- Tailwind CSS
- Atlaskit Pragmatic Drag and Drop

## Getting Started

```bash
git clone https://github.com/hsnaregia/my-app.git
cd my-app
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Scripts

- `npm run dev` — start the development server.
- `npm run build` — run the configured TypeScript/build pipeline.
- `npm run preview` — preview the production build.
- `npm run lint` — run linting if configured in the package scripts.

## Project Status

An active frontend project under development. The current task form and persisted date hydration need fixes before the main task-creation and refresh workflows can be considered reliable. Accessibility and drag-and-drop lifecycle behavior also need further review.
