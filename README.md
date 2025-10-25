# 📝 ToDo App

A **modern, feature-rich todo application** built with **React** and **Tailwind CSS** — designed for simplicity, productivity, and elegance.

---

## 🚀 Features

- ✅ **Add, edit, and delete** todos
- 🔍 **Filter** by _All_, _Active_, or _Completed_
- 💾 **LocalStorage persistence** — your tasks stay saved
- ✨ **Toggle all** todos at once
- 🗑️ **Clear completed** tasks in one click
- 📱 **Responsive UI** — works beautifully on any device
- ⚡ **Lightweight & Fast** — optimized with React hooks

---

## 🧠 Tech Stack

| Tool                    | Purpose                     |
| ----------------------- | --------------------------- |
| ⚛️ **React 18**         | Core frontend library       |
| 🎨 **Tailwind CSS**     | Utility-first styling       |
| 🧩 **Lucide Icons**     | Clean and consistent icons  |
| 💾 **LocalStorage API** | Persistent state management |

---

## 🗂️ Project Structure

```bash
src/
├── components/
│   ├── TodoInput.jsx
│   ├── FilterButton.jsx
│   ├── FilterControls.jsx
│   ├── EmptyState.jsx
│   ├── TodoItemEdit.jsx
│   ├── TodoItemView.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   └── Footer.jsx
├── hooks/
│   ├── useTodos.js
│   └── useFilter.js
└── App.jsx
```

---

## ⚙️ Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/todo-app.git

# 2. Navigate into the project
cd todo-app

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 💡 Key Concepts

- **Component-based architecture** – Each feature lives in its own modular component.
- **Custom hooks** – Logic separated from UI for better reusability (`useTodos`, `useFilter`).
- **Props-driven communication** – Clear and predictable data flow between components.
- **Unique ID tracking** – Todos are managed using unique IDs (not array indices).
- **Local state management** – Each `TodoItem` manages its own edit state.

---

## 🧩 Usage Guide

1. **Add tasks** in the input field and press Enter.
2. **Mark complete** by checking the box.
3. **Edit** any task by clicking the ✏️ icon.
4. **Delete** tasks using the 🗑️ icon.
5. **Filter** your list using _All / Active / Done_ tabs.
6. **Toggle All** to complete or reset every task.
7. **Clear Done** to instantly remove completed todos.

---

## 🌐 Live Demo: [**Click to View**](https://dotodo.vercel.app)


## 🖼️ Screenshots

```md
![Todo App Screenshot](./homepage.png)
```

---

## 🧰 Future Improvements

- 🌙 Dark mode
- 🔔 Reminders or due dates
- ☁️ Cloud sync (Firebase / Supabase)
- 🧭 Drag-and-drop task ordering

---

## 🪪 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute it as you wish.

---

## 💬 Author

Built with ❤️ by [**Refadul Islam**](https://github.com/refaduL).
If you like this project, ⭐ the repo and share your feedback!

---

## 🧷 Tech Badges

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38BDF8?logo=tailwindcss)
![Lucide Icons](https://img.shields.io/badge/Lucide%20Icons-%20-lightgrey)
![License: MIT](https://img.shields.io/badge/License-MIT-green)

---
