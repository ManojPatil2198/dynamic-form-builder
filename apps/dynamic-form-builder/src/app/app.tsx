// src/app/App.tsx

import { Routes, Route, Navigate } from "react-router-dom";

import FormBuilderPage from "./pages/FormBuilderPage";
import FormPreviewPage from "./pages/FormPreviewPage";
import EditSubmissionPage from "./pages/EditSubmissionPage";
import ViewPage from "./pages/ViewPage";
import EditModePage from "./pages/EditModePage"; // ⭐ NEW PAGE


export default function App() {
  return (
    <>

      <Routes>
        {/* Builder */}
        <Route path="/" element={<FormBuilderPage />} />

        {/* Preview */}
        <Route path="/preview" element={<FormPreviewPage />} />

        {/* View only page */}
        <Route path="/view" element={<ViewPage />} />

        {/* Edit Mode Page (new) */}
        <Route path="/edit-mode" element={<EditModePage />} />

        {/* All Edit / View / List of submissions */}
        <Route path="/edit-submission" element={<EditSubmissionPage />} />
        <Route path="/edit-submission/:id" element={<EditSubmissionPage />} />
        <Route path="/edit-submission/:id/edit" element={<EditSubmissionPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
