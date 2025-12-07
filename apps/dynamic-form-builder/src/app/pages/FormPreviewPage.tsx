// --------------------------------------------------------
// src/app/pages/FormPreviewPage.tsx
// --------------------------------------------------------

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useFormBuilder } from "../context/FormBuilderContext";
import { validateForm } from "../utils/validationUtils";
import { generateZodSchema } from "../utils/generateZodSchema";
import { Field } from "../types/form";
import Navbar from "../components/common/Navbar";

export default function FormPreviewPage() {
  const { form, saveHistory, message, setMessage } = useFormBuilder();

  // Zod schema from form structure
  const schema = generateZodSchema(form);

  // Always empty preview form (NO auto-fill)
  const defaultValues = {};

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Validate form structure before rendering fields
  useEffect(() => {
    const errors = validateForm(form);
    setValidationErrors(errors);
  }, [form]);

  const onSubmit = (data: any) => {
    saveHistory(data);
    setMessage("Form submitted successfully and saved in history!");
  };

  // 🚫 If form structure is invalid, show error page
  if (validationErrors.length > 0) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="p-8 max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold mb-4">{form.label} (Preview)</h1>

          <div className="p-4 bg-red-100 border border-red-300 rounded">
            <h2 className="font-bold text-red-700">Form is invalid</h2>
            <ul className="list-disc pl-6 text-red-600">
              {validationErrors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>

          <p className="mt-4 text-gray-600">
            Please return to builder page to fix the issues.
          </p>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------
  // VALID PREVIEW MODE
  // --------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Success message ONLY on preview page */}
      {message && (
        <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 text-sm">
          {message}
        </div>
      )}

      <div className="p-8 max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">{form.label}</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {form.sections.map((section) => (
            <div key={section.id} className="p-4 bg-gray-100 border rounded">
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
                        {field.required && (
                          <span className="text-red-500 ml-1">*</span>
                        )}
                      </label>

                      {renderField(field, register, errors)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}

          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded shadow"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

// --------------------------------------------------------
// FIELD RENDERER (same fields as View + Edit)
// --------------------------------------------------------
function renderField(field: Field, register: any, errors: any) {
  const name = `field_${field.id}`;

  switch (field.type) {
    case "text":
    case "email":
    case "number":
    case "date":
      return (
        <>
          <input
            type={field.type}
            placeholder={field.placeholder || ""}
            className="border p-2 rounded"
            {...register(name)}
          />
          {errors[name] && (
            <p className="text-red-500 text-xs">{errors[name].message}</p>
          )}
        </>
      );

    case "checkbox":
      return (
        <>
          <input type="checkbox" {...register(name)} />
          {errors[name] && (
            <p className="text-red-500 text-xs">{errors[name].message}</p>
          )}
        </>
      );

    case "radio":
      return (
        <>
          <div className="flex gap-3">
            {field.options?.map((opt) => (
              <label key={opt} className="flex items-center gap-1">
                <input type="radio" value={opt} {...register(name)} />
                {opt}
              </label>
            ))}
          </div>
          {errors[name] && (
            <p className="text-red-500 text-xs">{errors[name].message}</p>
          )}
        </>
      );

    case "select":
      return (
        <>
          <select className="border p-2 rounded" {...register(name)}>
            <option value="">Select</option>
            {field.options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors[name] && (
            <p className="text-red-500 text-xs">{errors[name].message}</p>
          )}
        </>
      );

    default:
      return <p>Unsupported field</p>;
  }
}
