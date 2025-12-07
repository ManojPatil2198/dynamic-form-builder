// ---------------------------------------------
// Allowed Field Widths (Assessment Requirement)
// ---------------------------------------------
export type FieldSize = 33 | 50 | 66 | 100;
// Small = 33%, Medium = 50%, Large = 66%, Full = 100%

// ---------------------------------------------
// Supported Field Types (Assessment Approved)
// ---------------------------------------------
export type FieldType =
  | "text"
  | "number"
  | "email"
  | "select"
  | "date"
  | "checkbox"
  | "radio";

// ---------------------------------------------
// FIELD MODEL
// ---------------------------------------------
export interface Field {
  id: string;            // Unique ID
  label: string;         // Field label
  type: FieldType;       // Field input type
  size: FieldSize;       // Field width percentage
  placeholder?: string;  // Optional placeholder
  required?: boolean;    // Validation requirement
  options?: string[];    // For select / radio fields
}

// ---------------------------------------------
// ROW MODEL
// ---------------------------------------------
export interface Row {
  id: string;
  fields: Field[];
  totalSize: number; // Sum of all field sizes (must be <= 100)
}

// ---------------------------------------------
// SECTION MODEL
// ---------------------------------------------
export interface Section {
  id: string;
  label: string;
  isOpen: boolean; // Expand/Collapse state
  rows: Row[];
}

// ---------------------------------------------
// FORM VIEW MODE
// ---------------------------------------------
export type ViewType = "create" | "edit" | "view";

// ---------------------------------------------
// FORM SCHEMA (MAIN STRUCTURE)
// ---------------------------------------------
export interface FormSchema {
  id: string;
  label: string;
  viewType: ViewType;
  sections: Section[];
}
