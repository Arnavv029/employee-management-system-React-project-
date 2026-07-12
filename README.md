# 👨‍💼 Employee Management System

A modern **Employee Management System** built using **React.js** and **Tailwind CSS**. This project was developed as part of my React learning journey to understand component-based architecture, state management, props, context API, and local storage.

## 🚀 About the Project

The Employee Management System is a frontend application that simulates an employee task management platform. It provides separate dashboards for administrators and employees, allowing task management and progress tracking in a simple and user-friendly interface.

The project uses **React Context API** for global state management and **Local Storage** to simulate data persistence without requiring a backend.

## ✨ Features

### 👨‍💼 Admin Dashboard

* Secure Admin Login
* View employee information
* Assign new tasks to employees
* Monitor task status
* Track completed, active, new, and failed tasks

### 👨‍💻 Employee Dashboard

* Secure Employee Login
* View assigned tasks
* View task details
* Track task progress
* Separate sections for:

  * New Tasks
  * Active Tasks
  * Completed Tasks
  * Failed Tasks

### 📊 Dashboard Statistics

* Total New Tasks
* Active Tasks
* Completed Tasks
* Failed Tasks

### 💾 Local Storage

* Stores employee and admin data
* Persists login information
* Simulates a simple database for learning purposes

## 🛠️ Technologies Used

* React.js
* JavaScript (ES6+)
* Tailwind CSS
* React Context API
* Local Storage
* Vite

## 📚 What I Learned

This project helped me improve my understanding of:

* React Components
* JSX
* Props
* State Management (`useState`)
* Side Effects (`useEffect`)
* Context API
* Conditional Rendering
* Component Communication
* Local Storage
* React Project Structure
* Responsive UI Design

## 📂 Project Structure

```text
employee-management-system/
│── public/
│── src/
│   ├── component/
│   │   ├── Auth/
│   │   ├── Dashboard/
│   │   ├── Tasklist/
│   │   ├── other/
│   ├── context/
│   ├── util/
│   ├── App.jsx
│   ├── main.jsx
│── package.json
│── README.md
```

## 🔐 Demo Credentials

### Admin

```text
Email: admin@example.com
Password: 123
```

### Employee

```text
Email: e@e.com
Password: 123
```

You can also use other employee credentials stored in the local storage data.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/employee-management-system.git
```

### 2. Navigate to the Project

```bash
cd employee-management-system
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:5173
```

## 👨‍💻 Author

**Arnav Tiwari**

If you found this project helpful or interesting, feel free to ⭐ the repository and share your feedback. Contributions, suggestions, and improvements are always welcome!
