// --------------------------------------------------------
// src/app/pages/EditSubmissionPage.tsx
// --------------------------------------------------------

import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import { useFormBuilder } from "../context/FormBuilderContext";
import { useForm } from "react-hook-form";
import { generateZodSchema } from "../utils/generateZodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, Section, Row } from "../types/form";
import { buildPDF } from "../utils/pdfUtils";

// 🔥 Convert fieldId → readable label
function findFieldLabel(snapshot: any, fieldId: string): string {
  for (const section of snapshot.sections) {
    for (const row of section.rows) {
      for (const field of row.fields) {
        if (field.id === fieldId) return field.label;
      }
    }
  }
  return fieldId; // fallback
}

// ----------------------------------------------
// MAIN ENTRY — Decide LIST, VIEW or EDIT
// ----------------------------------------------
export default function EditSubmissionPage() {
  const { id } = useParams();
  const { pathname } = useLocation();

  if (!id) return <EditSubmissionList />;

  if (pathname.endsWith("/edit")) return <EditSubmissionForm id={id} />;

  return <EditSubmissionView id={id} />;
}

/* --------------------------------------------------------
   1) SUBMISSION HISTORY LIST
---------------------------------------------------------*/
function EditSubmissionList() {
  const {
    history,
    deleteHistoryItem,
    clearAllHistory,
    message,
    setMessage,
  } = useFormBuilder();

  const navigate = useNavigate();

  // Auto hide messages
  React.useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {message && (
        <div className="bg-green-100 border border-green-400 text-green-800 px-4 py-3">
          {message}
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold mb-6">Edit Submissions</h1>

        <button
          onClick={clearAllHistory}
          className="px-6 py-2 mb-6 bg-red-600 text-white rounded-xl shadow"
        >
          Delete All History
        </button>

        {history.length === 0 && (
          <div className="bg-white p-6 border rounded-xl shadow text-center">
            No submissions available.
          </div>
        )}

        <div className="space-y-6">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-xl shadow border hover:shadow-lg transition"
            >
              {/* Timestamp */}
              <div className="px-5 py-3 bg-gray-50 border-b font-semibold">
                {new Date(entry.timestamp).toLocaleString()}
              </div>

              {/* 🔥 FIXED: SHOW LABELS, NOT FIELD IDs */}
              <div className="px-5 py-4">
                <div className="bg-gray-100 p-4 rounded-xl border max-h-40 overflow-y-auto text-sm">
                  {Object.entries(entry.data).map(([key, value]) => {
                    const fieldId = key.replace("field_", "");
                    const label = findFieldLabel(entry.formSnapshot, fieldId);

                    return (
                      <p key={key} className="border-b pb-1 mb-1">
                        <strong>{label}:</strong> {String(value)}
                      </p>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 px-5 py-3 bg-gray-50 border-t">
                <button
                  onClick={() => navigate(`/edit-submission/${entry.id}/edit`)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteHistoryItem(entry.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg"
                >
                  Delete
                </button>

                <button
                  onClick={() => {
                    const blob = buildPDF(entry.formSnapshot.label, entry.data);
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `form-${entry.id}.pdf`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg"
                >
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------
   2) VIEW SINGLE SUBMISSION
---------------------------------------------------------*/
function EditSubmissionView({ id }: { id: string }) {
  const { getSubmissionById } = useFormBuilder();
  const navigate = useNavigate();

  const entry = getSubmissionById(id);
  if (!entry) return <div className="p-10 text-center">Not Found</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold mb-6">
          View Submission — {entry.formSnapshot.label}
        </h1>

        <div className="bg-white p-6 rounded-xl shadow border">
          {Object.entries(entry.data).map(([key, value]) => {
            const fieldId = key.replace("field_", "");
            const label = findFieldLabel(entry.formSnapshot, fieldId);

            return (
              <p key={key} className="text-lg border-b pb-1 mb-3">
                <strong>{label}:</strong> {String(value)}
              </p>
            );
          })}
        </div>

        <button
          onClick={() => navigate(`/edit-submission/${id}/edit`)}
          className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Edit
        </button>
      </div>
    </div>
  );
}

/* --------------------------------------------------------
   3) EDIT SUBMISSION FORM
---------------------------------------------------------*/
function EditSubmissionForm({ id }: { id: string }) {
  const { getSubmissionById, updateSubmission, setMessage } = useFormBuilder();
  const navigate = useNavigate();

  const entry = getSubmissionById(id);
  if (!entry) return <div className="p-10 text-center">Not Found</div>;

  const schema = generateZodSchema(entry.formSnapshot);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: entry.data,
  });

  const onSubmit = (updatedData: any) => {
    updateSubmission(id, updatedData);
    setMessage("Changes saved successfully!");
    navigate("/edit-submission");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold mb-8">
          Edit Submission — {entry.formSnapshot.label}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {entry.formSnapshot.sections.map((section) => (
            <div key={section.id} className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-semibold mb-4">{section.label}</h2>

              {section.rows.map((row) => (
                <div key={row.id} className="flex flex-wrap gap-4 mb-4">
                  {row.fields.map((field) => (
                    <div
                      key={field.id}
                      style={{ width: `${field.size}%` }}
                      className="flex flex-col"
                    >
                      <label className="font-medium text-sm mb-1">
                        {field.label}
                      </label>

                      {renderEditField(field, register, errors)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}

          <div className="flex items-center space-x-4 mt-6">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => navigate("/edit-submission")}
              className="px-6 py-2 bg-gray-700 text-white rounded-lg shadow"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

// FIELD EDIT RENDERER
function renderEditField(field: Field, register: any, errors: any) {
  const name = `field_${field.id}`;
  const err = errors[name];

  return (
    <>
      <input
        className="border p-2 rounded-lg"
        type={field.type}
        {...register(name)}
      />
      {err && <p className="text-red-500 text-xs">{err.message}</p>}
    </>
  );
}
