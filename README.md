**TicketApp Frontend: Streamlined Event Management** 🎟️

A modern and responsive frontend application for managing event tickets, built with React, TypeScript, and Tailwind CSS. This project features robust user authentication and a comprehensive ticket management system, providing a seamless experience for users to create, view, update, and delete their tickets.

## Features ✨

*   **User Authentication**: Secure signup and login flows with client-side validation for user accounts.
*   **Dashboard Overview**: Personalized dashboard displaying real-time ticket statistics (Open, In Progress, Closed tickets).
*   **Ticket Management**: Intuitive interface for creating new tickets, editing existing ones, and deleting tickets.
*   **Form Validation**: Robust form handling implemented using `react-hook-form` and `Zod` for ensuring data integrity and a smooth user experience.
*   **Client-Side Persistence**: Utilizes `localStorage` to securely persist user sessions and ticket data across browsing sessions, eliminating the need for a separate backend API.
*   **Responsive UI**: Crafted with `Tailwind CSS` and `Shadcn/ui` to deliver a modern, adaptive design that looks great on various devices.
*   **Toast Notifications**: Provides instant feedback to users for actions like login, signup, ticket creation, and updates using `sonner`.

## Getting Started 🚀

Follow these steps to set up and run the project on your local machine.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url> # Replace with your actual repository URL
    ```
2.  **Navigate to the project directory**:
    ```bash
    cd react-app
    ```
3.  **Install dependencies**:
    ```bash
    npm install # or yarn install
    ```
4.  **Start the development server**:
    ```bash
    npm run dev # or yarn dev
    ```
    The application will typically be available at `http://localhost:5173`.

### Environment Variables

This frontend application manages user and ticket data entirely within your browser's `localStorage`. Therefore, no external environment variables are required for its operation.

## Usage 🧑‍💻

Once the application is running, you can interact with it through your web browser.

1.  **Accessing the Application**: Open your web browser and navigate to the URL provided by Vite (e.g., `http://localhost:5173`).

2.  **User Authentication**:
    *   **Sign Up**: On the landing page, click "Get Started" or navigate to `/auth/signup`. Fill in your full name, email, and a password to create a new account. All user data is stored locally in your browser's `localStorage`.
    *   **Log In**: After successful registration, or if you already have an account, go to `/auth/login`. Enter your registered email and password to log in. Your session is managed through `localStorage`.

3.  **Dashboard**:
    *   Upon successful login, you will be redirected to the `/dashboard` page. This page provides a summary of your ticket activity, including the number of open, in-progress, and closed tickets.

4.  **Ticket Management**:
    *   **Create Ticket**: Navigate to the `/tickets` page. Use the "Create New Ticket" form to add a new ticket. Provide a title, an optional description, and select its initial status (open, in progress, or closed).
    *   **View Tickets**: All your created tickets are displayed in a clear, card-based layout on the `/tickets` page.
    *   **Edit Ticket**: To modify a ticket, click the "Edit" button on its respective card. A modal will appear, allowing you to update the title, description, and status.
    *   **Delete Ticket**: To remove a ticket, click the "Delete" button on its card. A confirmation prompt will appear to prevent accidental deletions.

## Technologies Used 🛠️

| Technology            | Description                                        | Link                                                                      |
| :-------------------- | :------------------------------------------------- | :------------------------------------------------------------------------ |
| **React**             | A JavaScript library for building user interfaces. | [https://react.dev/](https://react.dev/)                                  |
| **TypeScript**        | A strongly typed superset of JavaScript.           | [https://www.typescriptlang.org/](https://www.typescriptlang.org/)        |
| **Vite**              | A fast frontend build tool.                        | [https://vitejs.dev/](https://vitejs.dev/)                                |
| **Tailwind CSS**      | A utility-first CSS framework.                     | [https://tailwindcss.com/](https://tailwindcss.com/)                      |
| **Shadcn/ui**         | Re-usable components built with Radix UI and Tailwind CSS. | [https://ui.shadcn.com/](https://ui.shadcn.com/)                          |
| **React Router DOM**  | Declarative routing for React.js.                  | [https://reactrouter.com/](https://reactrouter.com/)                      |
| **Zod**               | A TypeScript-first schema declaration and validation library. | [https://zod.dev/](https://zod.dev/)                                      |
| **React Hook Form**   | Performant, flexible, and extensible forms with easy-to-use validation. | [https://react-hook-form.com/](https://react-hook-form.com/)              |
| **Sonner**            | An opinionated toast component for React.          | [https://sonner.emilkowalski.no/](https://sonner.emilkowalski.no/)        |

## Author

**Mmaduabuchi Okereke**

Feel free to connect with me!

*   [Twitter](https://twitter.com/your-twitter-handle)
*   [LinkedIn](https://www.linkedin.com/in/your-linkedin-profile)
*   [Portfolio](https://your-portfolio-website.com)

---

### Project Badges

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Shadcn/ui](https://img.shields.io/badge/Shadcn%2Fui-000000?style=for-the-badge&logo=shadcn%2Fui&logoColor=white)](https://ui.shadcn.com/)

---

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)