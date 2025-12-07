// src/app/pages/FormBuilderPage.tsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import { useFormBuilder } from "../context/FormBuilderContext";

import SectionPanel from "../components/form-builder/sectionPanel";
import Canvas from "../components/form-builder/canvas";
import FieldPanel from "../components/form-builder/FieldPanel";

// PDF UTIL
import { buildPDF } from "../utils/pdfUtils";

function BuilderContent() {
  const {
    form,
    updateFormLabel,
    updateViewType,

    history,
    deleteHistoryItem,
    clearAllHistory,
  } = useFormBuilder();

  const navigate = useNavigate();
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />

      {/* ---- TOP BAR ---- */}
      <div className="p-4 bg-gray-100 border-b flex justify-between items-center">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-8">
          
          {/* Form Label */}
          <div className="flex flex-col">
            <label className="text-sm font-medium">Form Label</label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => updateFormLabel(e.target.value)}
              className="border p-2 rounded w-64"
            />
          </div>

          {/* MODE BUTTONS */}
          <div className="flex flex-col">
            <label className="text-sm font-medium mb-1">Mode</label>

            <div className="flex items-center gap-2">

              {/* Create Button */}
              <button
                onClick={() => updateViewType("create")}
                className={`px-4 py-2 rounded-md text-sm font-medium shadow-sm transition ${
                  form.viewType === "create"
                    ? "bg-blue-600 text-white"
                    : "bg-white border hover:bg-gray-200"
                }`}
              >
                Create
              </button>

              {/* Edit Button -> Navigate to Edit Mode Page */}
              <button
                onClick={() => navigate("/edit-mode")}
                className="px-4 py-2 rounded-md text-sm font-medium shadow-sm bg-white border hover:bg-gray-200"
              >
                Edit
              </button>

              {/* View Button -> Navigate to View Page */}
              <button
                onClick={() => navigate("/view")}
                className="px-4 py-2 rounded-md text-sm font-medium shadow-sm bg-white border hover:bg-gray-200"
              >
                View
              </button>

            </div>
          </div>
        </div>

        {/* PREVIEW BUTTON */}
        <Link
          to="/preview"
          className="px-4 py-2 bg-blue-600 text-white rounded shadow"
        >
          Preview Form
        </Link>
      </div>

      {/* ---- THREE PANEL LAYOUT ---- */}
      <div className="flex flex-1 h-[calc(100vh-80px)]">
        <div className="w-1/4 border-r p-4">
          <SectionPanel />
        </div>

        <div className="w-2/4 border-r p-4 bg-gray-50 overflow-auto">
          <Canvas />
        </div>

        <div className="w-1/4 p-4">
          <FieldPanel />
        </div>
      </div>

      {/* ---- HISTORY SIDEBAR ---- */}
      {showHistory && (
        <div className="fixed top-0 right-0 w-96 h-full bg-white shadow-xl p-4 overflow-y-auto z-50">
          <h2 className="text-xl font-bold">Submission History</h2>

          <button
            onClick={() => setShowHistory(false)}
            className="text-red-600 mt-2"
          >
            Close ✕
          </button>

          <button
            onClick={clearAllHistory}
            className="block mt-4 px-4 py-2 bg-red-600 text-white rounded w-full"
          >
            Delete All History
          </button>

          <hr className="my-4" />

          {history.length === 0 ? (
            <p>No history found.</p>
          ) : (
            history.map((entry) => (
              <div
                key={entry.id}
                className="border p-3 rounded mb-3 bg-gray-50"
              >
                <p className="text-sm text-gray-600">
                  {new Date(entry.timestamp).toLocaleString()}
                </p>

                <div className="mt-2 text-sm bg-white p-2 rounded border max-h-40 overflow-y-auto">
                  {Object.entries(entry.data).map(([key, value]) => (
                    <p key={key}>
                      <strong>{key.replace("field_", "")}:</strong>{" "}
                      {String(value)}
                    </p>
                  ))}
                </div>

                <div className="flex justify-between mt-3 gap-2">
                  <button
                    onClick={() => deleteHistoryItem(entry.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-xs"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => {
                      const blob = buildPDF(
                        entry.formSnapshot.label,
                        entry.data
                      );
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `form-${entry.id}.pdf`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="px-3 py-1 bg-green-600 text-white rounded text-xs"
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default function FormBuilderPage() {
  return <BuilderContent />;
}
