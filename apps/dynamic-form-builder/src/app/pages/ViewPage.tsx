// --------------------------------------------------------
// src/app/pages/ViewPage.tsx
// --------------------------------------------------------

import React from "react";
import Navbar from "../components/common/Navbar";
import { useFormBuilder } from "../context/FormBuilderContext";
import { Field } from "../types/form";

export default function ViewPage() {
  const { form, history } = useFormBuilder();

  // Latest submission values
  const latestData = history[0]?.data || {};

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">{form.label} — View Only</h1>

        {form.sections.map((section) => (
          <div
            key={section.id}
            className="bg-white p-6 border rounded-lg shadow mb-6"
          >
            <h2 className="text-xl font-semibold mb-4">{section.label}</h2>

            {section.rows.map((row) => (
              <div key={row.id} className="flex flex-wrap gap-4 mb-4">
                {row.fields.map((field) => {
                  const name = `field_${field.id}`;
                  return (
                    <div
                      key={field.id}
                      style={{ width: `${field.size}%` }}
                      className="flex flex-col"
                    >
                      <label className="font-medium mb-1">{field.label}</label>
                      {renderReadonlyField(field, latestData[name] || "")}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderReadonlyField(field: Field, value: any) {
  const base =
    "border p-2 rounded bg-gray-100 text-gray-700 cursor-not-allowed";

  return <input disabled className={base} value={value} />;
}
