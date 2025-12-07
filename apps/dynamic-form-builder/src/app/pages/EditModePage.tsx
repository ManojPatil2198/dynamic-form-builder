// src/app/pages/EditModePage.tsx

import Navbar from "../components/common/Navbar";
import { useFormBuilder } from "../context/FormBuilderContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { generateZodSchema } from "../utils/generateZodSchema";
import { Field } from "../types/form";

export default function EditModePage() {
  const { form, history, updateSubmission, saveHistory, setMessage } =
    useFormBuilder();

  // Load latest submission data
  const latestData = history.length > 0 ? history[0].data : {};

  const schema = generateZodSchema(form);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: latestData,
  });

  const onSubmit = (data: any) => {
    if (history.length > 0) {
      updateSubmission(history[0].id, data);
      setMessage("Form updated successfully!");
    } else {
      saveHistory(data);
      setMessage("Form submitted & saved successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="p-8">
        <div className="max-w-3xl mx-auto bg-white shadow rounded-lg p-6">
          <h1 className="text-3xl font-bold mb-6">{form.label} — Edit Mode</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {form.sections.map((section) => (
              <div key={section.id} className="border p-4 rounded bg-gray-50">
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
              Update Form
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Field Renderer (same as preview)
function renderField(field: Field, register: any, errors: any) {
  const fieldName = `field_${field.id}`;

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
            {...register(fieldName)}
          />
          {errors[fieldName] && (
            <p className="text-red-500 text-xs">{errors[fieldName].message}</p>
          )}
        </>
      );

    case "checkbox":
      return (
        <>
          <input type="checkbox" {...register(fieldName)} />
        </>
      );

    case "radio":
      return (
        <div className="flex gap-3">
          {field.options?.map((opt) => (
            <label key={opt} className="flex items-center gap-1">
              <input type="radio" value={opt} {...register(fieldName)} />
              {opt}
            </label>
          ))}
        </div>
      );

    case "select":
      return (
        <select className="border p-2 rounded" {...register(fieldName)}>
          <option value="">Select</option>
          {field.options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );

    default:
      return <p>Unsupported field</p>;
  }
}
