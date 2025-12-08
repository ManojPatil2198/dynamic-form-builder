
# Dynamic Form Builder

This project is a dynamic form builder application that allows users to create, preview, and manage forms with a drag-and-drop interface.

## Features

*   **Drag-and-Drop Form Building:** Easily create forms by dragging and dropping different field types onto the canvas.
*   **Form Preview:** Preview the created form before saving.
*   **Form Validation:** Utilizes `zod` for robust form validation.
*   **PDF Export:** Export forms as PDF documents.
*   **Routing:** Uses `react-router-dom` for navigating between different pages.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js and npm (or yarn/pnpm)

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/ManojPatil2198/dynamic-form-builder.git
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
     nx serve dynamic-form-builder
     ```
     or
     npx nx serve dynamic-form-builder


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

Folder structure-
src/
 ├── app/
 │   ├── pages/
 │   │   ├── FormBuilderPage.tsx
 │   │   ├── FormPreviewPage.tsx
 │   │   ├── EditSubmissionPage.tsx
 │   │   └── ViewPage.tsx
 │   ├── context/
 │   │   └── FormBuilderContext.tsx
 │   ├── components/
 │   │   ├── form-builder/
 │   │   │   ├── Canvas.tsx
 │   │   │   ├── SectionPanel.tsx
 │   │   │   ├── FieldPanel.tsx
 │   │   └── common/
 │   │       └── Navbar.tsx
 │   ├── utils/
 │   │   ├── pdfUtils.ts
 │   │   ├── generateZodSchema.ts
 │   │   └── validationUtils.ts
 │   └── types/
 │       └── form.ts
