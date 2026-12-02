# Task Manager

A simple, responsive task management application built using HTML, CSS and vanilla JavaScript without external libraries or frameworks.

## Features

- Add and delete tasks.
- Mark tasks as completed or active.
- Filter tasks by All, Active and Done.
- Clear all completed tasks.
- Display the remaining task count.
- Persist tasks across page refreshes.
- Display dynamic empty-state messages.
- Responsive desktop and mobile layout.

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- Browser LocalStorage API

## Getting Started

1. Clone or download this repository.
2. Open the project folder.
3. Run the application using a local development server, such as VS Code Live Server.

No package installation or build process is required.

## How It Works

The application maintains a single array of task objects. Each task contains a unique ID, a description and a completion status.

Whenever the task state changes, the application dynamically updates the DOM through a central render function.

Event delegation is used to handle task completion and deletion through a single event listener on the task list.

## Data Persistence

Tasks are serialized using `JSON.stringify()` and stored in the browser's localStorage.

When the application loads, saved tasks are retrieved and converted back into JavaScript objects using `JSON.parse()`.

Error handling prevents invalid stored JSON from crashing the application.

## Testing

The application passed 28 manual test cases covering task management, input validation, filtering, persistence, edge cases and responsive design.

## Key Learning Outcomes

- DOM manipulation
- Event handling and delegation
- JavaScript array methods
- State management
- LocalStorage and JSON
- Error handling
- Responsive CSS
- Manual testing

## Live Demo

https://ayushkas3ra.github.io/task-manager/
