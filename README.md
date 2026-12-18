# UniFlow (Campus Flow)

UniFlow is a web application for managing academic life, helping students organize courses, track tasks, and review course and task details in one place.

I originally started this project as a UI/UX design in Figma to sharpen my React.js skills and translate a full product concept into code. Later, I collaborated with a 5-member team to build and ship the full frontend application.

- **Figma Design:** [UniFlow on Figma](https://www.figma.com/design/Po7yoPe7iC3eoVi9QVKcwm/UniFlow?node-id=39-2970&t=WIuL2h75JfKozwBR-1)

---

## Table of Contents

1. [Key Features](#1-key-features)
2. [Team & Responsibilities](#2-team--responsibilities)
3. [Tech Stack](#3-tech-stack)

---

## 1. Key Features

- **Dashboard Overview:** Summarizes courses, tasks, and quick navigation across the workspace.
- **Courses Management (CRUD):** Create, view, update, and delete courses with core metadata such as name, code, instructor, and description.
- **Tasks Management (CRUD & Status Flow):** Manage academic tasks and switch states across To Do, In Progress, and Completed.
- **Details Views:** Dedicated views for inspecting individual courses and tasks.
- **Search, Filtering & Sorting:** Locate items quickly and organize lists by relevant criteria.
- **User Profile:** View and update student details (name, email, university) persisted to the mock API.
- **Light & Dark Theme:** Switch between light and dark modes using CSS variables and persisted preferences.
- **Shared UI & Confirmation Modal:** Reusable layout and common components, including a portal-based confirmation modal with auto-focus for destructive actions.

---

## 2. Team & Responsibilities

Built collaboratively by a 5-member team:

| Member | Responsibilities |
|---|---|
| Member 1 | Infrastructure, Profile, Theme, CSS Modules & Confirmation Modal |
| Member 2 | Layout, Navigation, Routing & Dashboard |
| Member 3 | Courses CRUD |
| Member 4 | Tasks CRUD & Status Management |
| Member 5 | Details Pages, Search, Filter, Sort & Shared Components |

---

## 3. Tech Stack

| Category | Tools |
|---|---|
| Frontend | React.js, JavaScript, React Hooks, React Router |
| Styling | CSS, CSS Modules, CSS Variables |
| State & Networking | Context API, Axios |
| Mock Backend | JSON Server (`json-server@0.17.4`) |
| Design | Figma |

---

