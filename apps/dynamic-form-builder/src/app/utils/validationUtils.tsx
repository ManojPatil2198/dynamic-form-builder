import { FormSchema, Row, Field } from "../types/form";

/**
 * MAIN VALIDATOR — CLEAN, ACCURATE, NO FALSE ERRORS
 */
export const validateForm = (form: FormSchema): string[] => {
  const errors: string[] = [];

  if (!form) return ["Form data is missing."];

  // 1. Validate form metadata
  if (!form.label || form.label.trim() === "") {
    errors.push("Form must have a label.");
  }

  if (!form.viewType) {
    errors.push("Form view type is required (create/edit/view).");
  }

  // 2. Validate Sections
  if (!form.sections || form.sections.length === 0) {
    errors.push("At least one section is required.");
    return errors;
  }

  form.sections.forEach((section, sIndex) => {
    const sectionLabel = section.label?.trim() || `Section ${sIndex + 1}`;

    // Section label required
    if (!section.label || section.label.trim() === "") {
      errors.push(`Section ${sIndex + 1}: label is required.`);
    }

    // Rows required
    if (!section.rows || section.rows.length === 0) {
      errors.push(`Section "${sectionLabel}" must have at least one row.`);
      return;
    }

    // Validate rows
    section.rows.forEach((row, rIndex) => {
      validateRow(sectionLabel, row, rIndex, errors);
    });
  });

  return errors;
};

/**
 * ROW VALIDATION
 */
const validateRow = (
  sectionLabel: string,
  row: Row,
  rowIndex: number,
  errors: string[]
) => {
  if (!row.fields || row.fields.length === 0) {
    errors.push(
      `Section "${sectionLabel}" → Row ${rowIndex + 1}: must contain at least one field.`
    );
    return;
  }

  // // Width check
  // const totalWidth = row.fields.reduce(
  //   (sum, f) => sum + (f?.size ?? 0),
  //   0
  // );

  

  // if (totalWidth > 100) {
  //   errors.push(
  //     `Section "${sectionLabel}" → Row ${rowIndex + 1}: field widths exceed 100%.`
  //   );
  // }

  // Field validation
  row.fields.forEach((field, fIndex) => {
    validateField(sectionLabel, rowIndex, fIndex, field, errors);
  });
};

/**
 * FIELD VALIDATION
 */
const validateField = (
  sectionLabel: string,
  rowIndex: number,
  fieldIndex: number,
  field: Field,
  errors: string[]
) => {
  const location = `Section "${sectionLabel}" → Row ${rowIndex + 1} → Field ${
    fieldIndex + 1
  }`;

  if (!field.label || field.label.trim() === "") {
    errors.push(`${location}: Field label is required.`);
  }

  if (!field.type) {
    errors.push(`${location}: Field type is required.`);
  }

  if (!field.size) {
    errors.push(`${location}: Field size is required.`);
  }

  // Select / Radio fields must have options
  if ((field.type === "select" || field.type === "radio") &&
      (!field.options || field.options.length === 0)) {
    errors.push(`${location}: Options are required for ${field.type} fields.`);
  }
};
