// src/app/components/common/Navbar.tsx

import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const path = location.pathname;

  // Detect current pages
  const isBuilder = path === "/";
  const isPreview = path.startsWith("/preview");

  // Works for:
  // /edit-submission
  // /edit-submission/:id
  // /edit-submission/:id/edit
  const isEdit = path.startsWith("/edit-submission");

  let showPreview = false;
  let showEdit = false;

  if (isBuilder) {
    showPreview = true;
    showEdit = true;
  } else if (isPreview) {
    showPreview = true;
  } else if (isEdit) {
    showEdit = true;
  } else {
    showPreview = true;
    showEdit = true;
  }

  const baseLink =
    "px-4 py-2 rounded-md text-lg font-medium transition-colors";

  return (
    <nav className="w-full bg-slate-900 text-slate-100 shadow-md h-20 flex items-center">
      <div className="max-w-6xl mx-auto flex items-center justify-between w-full px-4">
        
        <div className="text-xl font-semibold tracking-wide">
          Dynamic Form Builder
        </div>

        <div className="flex items-center gap-4">
          
          {/* Builder */}
          <Link
            to="/"
            className={`${baseLink} ${
              isBuilder ? "bg-slate-100 text-slate-900" : "hover:bg-slate-700"
            }`}
          >
            Builder
          </Link>

          {/* Preview */}
          {showPreview && (
            <Link
              to="/preview"
              className={`${baseLink} ${
                isPreview ? "bg-slate-100 text-slate-900" : "hover:bg-slate-700"
              }`}
            >
              Preview
            </Link>
          )}

          {/* Edit Submission */}
          {showEdit && (
            <Link
              to="/edit-submission"
              className={`${baseLink} ${
                isEdit ? "bg-slate-100 text-slate-900" : "hover:bg-slate-700"
              }`}
            >
              Edit Submission
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
