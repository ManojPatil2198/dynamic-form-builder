
import { useFormBuilder } from "../../context/FormBuilderContext";
import { Field, FieldSize, FieldType } from "../../types/form";

export default function FieldPanel() {
  const { selectedField, form, updateField, resizeField } = useFormBuilder();

  if (!selectedField) {
    return <p className="text-gray-500 text-sm">Select a field to configure.</p>;
  }

  const { sectionId, rowId, fieldId } = selectedField;

  const section = form.sections.find((s) => s.id === sectionId);
  const row = section?.rows.find((r) => r.id === rowId);
  const field = row?.fields.find((f) => f.id === fieldId);

  if (!field) {
    return <p className="text-gray-500 text-sm">Field not found.</p>;
  }

  // FIXED: Correct type for update()
  const update = (data: Partial<Field>) => {
    updateField(sectionId, rowId, fieldId, data);
  };

  // Add new option
  const addOption = () => {
    const next = (field.options?.length || 0) + 1;
    update({ options: [...(field.options || []), `Option ${next}`] });
  };

  // Update option text
  const updateOption = (index: number, value: string) => {
    let opts = [...(field.options || [])];
    opts[index] = value;
    update({ options: opts });
  };

  // Remove option with safety fallback
  const removeOption = (index: number) => {
    let opts = [...(field.options || [])].filter((_, i) => i !== index);

    // Ensure at least 1 option remains (important)
    if (opts.length === 0) {
      opts = ["Option 1"];
    }

    update({ options: opts });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Field Configuration</h2>

      {/* Label */}
      <div>
        <label className="text-sm font-medium">Label</label>
        <input
          type="text"
          value={field.label}
          onChange={(e) => update({ label: e.target.value })}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Placeholder (only for text/number/email/date) */}
      {field.type !== "checkbox" &&
        field.type !== "radio" &&
        field.type !== "select" && (
          <div>
            <label className="text-sm font-medium">Placeholder</label>
            <input
              type="text"
              value={field.placeholder || ""}
              onChange={(e) => update({ placeholder: e.target.value })}
              className="border p-2 rounded w-full"
            />
          </div>
        )}

      {/* Field Type */}
      <div>
        <label className="text-sm font-medium">Field Type</label>
        <select
          value={field.type}
          onChange={(e) => {
            const newType = e.target.value as FieldType;

            if (newType === "select" || newType === "radio") {
              update({
                type: newType,
                options: field.options?.length ? field.options : ["Option 1", "Option 2"],
              });
            } else {
              update({ type: newType, options: [] }); // FIXED
            }
          }}
          className="border p-2 rounded w-full"
        >
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="email">Email</option>
          <option value="date">Date</option>
          <option value="checkbox">Checkbox</option>
          <option value="radio">Radio</option>
          <option value="select">Select</option>
        </select>
      </div>

      {/* Required */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={field.required || false}
          onChange={(e) => update({ required: e.target.checked })}
        />
        <label className="text-sm font-medium">Required</label>
      </div>

      {/* Field Size */}
      <div>
        <label className="text-sm font-medium">Field Size</label>
        <select
          value={field.size}
          onChange={(e) =>
            resizeField(sectionId, rowId, fieldId, Number(e.target.value) as FieldSize)
          }
          className="border p-2 rounded w-full"
        >
          <option value={33}>33% (Small)</option>
          <option value={50}>50% (Medium)</option>
          <option value={66}>66% (Large)</option>
          <option value={100}>100% (Full Width)</option>
        </select>
      </div>

      {/* Options for Select / Radio */}
      {(field.type === "select" || field.type === "radio") && (
        <div className="space-y-2">
          <label className="text-sm font-medium">Options</label>

          {field.options?.map((opt, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(index, e.target.value)}
                className="border p-2 rounded w-full"
              />
              <button
                onClick={() => removeOption(index)}
                className="text-red-500 text-sm"
              >
                ✕
              </button>
            </div>
          ))}

          <button
            onClick={addOption}
            className="px-2 py-1 text-xs bg-blue-600 text-white rounded"
          >
            + Add Option
          </button>
        </div>
      )}
    </div>
  );
}
