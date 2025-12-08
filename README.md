# Dynamic Form Builder

This project is a dynamic form builder application that allows users to create, preview, and manage forms with a drag-and-drop interface.

## Features

*   **Drag-and-Drop Form Building:** Easily create forms by dragging and dropping different field types onto the canvas.
*   **Section and Row Management:** Organize your form with sections and rows. Reorder them with drag-and-drop.
*   **Field Configuration:** Customize each field's label, placeholder, type, size, and validation rules.
*   **Form Preview:** Preview the created form before saving.
*   **Form Validation:** Utilizes `zod` for robust form validation.
*   **Submission History:** View, edit, and delete previous form submissions.
*   **PDF Export:** Export forms as PDF documents.
*   **Routing:** Uses `react-router-dom` for navigating between different pages.

## Components

### Core Components

*   **`FormBuilderPage`**: The main page for building and managing forms.
*   **`FormPreviewPage`**: Displays a preview of the form with validation.
*   **`EditSubmissionPage`**: Allows users to view, edit, and delete form submissions.
*   **`ViewPage`**: A read-only view of the form with the latest submission data.
*   **`EditModePage`**: A page for editing the form with the latest submission data pre-filled.

### Form Builder Components

*   **`Canvas`**: The main area where the user builds the form using drag-and-drop.
*   **`FieldPanel`**: A configuration panel for the selected field.
*   **`SectionPanel`**: A panel for adding, deleting, and reordering sections.
*   **`Navbar`**: The navigation bar at the top of the page.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js and npm (or yarn/pnpm)

### Installation

1.  Clone the repo
    ```sh
    git clone https://your-repository-url.com
    ```
2.  Navigate to the `frontend` directory
    ```sh
    cd frontend
    ```
3.  Install NPM packages
    ```sh
    npm install
    ```

### Running the Application

1.  Navigate to the `frontend` directory.
2.  Run the development server:
    ```sh
    npm run dev
    ```
    This will start the application on `http://localhost:4200`.

## Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **Vite:** A build tool that aims to provide a faster and leaner development experience for modern web projects.
*   **Nx:** A next-generation build system with first-class monorepo support and powerful integrations.
*   **React Router:** For declarative routing in React applications.
*   **React Hook Form:** Performant, flexible and extensible forms with easy-to-use validation.
*   **Zod:** A TypeScript-first schema declaration and validation library.
*   **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
*   **@hello-pangea/dnd:** For drag-and-drop functionality.
*   **jsPDF:** A library to generate PDFs in JavaScript.