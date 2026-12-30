# TaskFlow – Simple Task Manager

TaskFlow is a clean, simple, and responsive task management web application designed to help users organise their professional and personal tasks in one place.

It provides a Kanban-style dashboard where tasks can be created, updated, deleted, searched, and organised according to their progress.

## ✨ Features

- **Dashboard:** View all professional and personal tasks in one place.
- **Professional Tasks:** Manage work, studies, projects, and professional activities.
- **My Personal Tasks:** Organise personal goals and everyday activities.
- **Task Management:** Create, edit, and delete tasks.
- **Kanban Board:** Organise tasks into four stages:
  - To Do
  - In Progress
  - Review
  - Done
- **Priority Management:** Set task priority to Low, Medium, or High.
- **Due Dates:** Assign deadlines to tasks.
- **Search:** Quickly find tasks by title or description.
- **Priority Filter:** Filter tasks according to priority.
- **Task Statistics:** View total tasks, tasks in progress, and completed tasks.
- **Local Storage:** Automatically saves tasks in the browser.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Browser LocalStorage

## 📂 Project Structure

```text
TaskFlow/
│
├── index.html       # Main application structure
├── style.css        # Styling and responsive design
├── working.js       # Application functionality
│
└── README.md        # Project documentation
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd TaskFlow
```

### 3. Run the application

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

## 💾 Data Storage

TaskFlow currently uses the browser's LocalStorage to save task information.

- Tasks remain saved after refreshing the page.
- Tasks are stored separately in each browser.
- Data is not automatically synchronised between devices or users.
- Clearing browser data may remove saved tasks.

**Note:** A shared database and user authentication can be added in a future version.

## 🌐 Deployment

TaskFlow can be deployed using GitHub Pages.

1. Push the project files to a GitHub repository.
2. Open the repository's **Settings**.
3. Select **Pages**.
4. Choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder.
6. Click **Save**.

Your website will be available through the GitHub Pages URL provided by GitHub.

## 🔮 Future Improvements

- User registration and login.
- Cloud database integration.
- Synchronisation across multiple devices.
- Individual user task management.
- Shared team workspaces.
- Drag-and-drop task management.
- Dark mode.
- Calendar and reminder functionality.

## 👨‍💻 Author

**Vivek Gupta**

## 📄 License

This project is open-source and available under the MIT License.

---

*TaskFlow – Stay organised. Stay productive. One task at a time.*
