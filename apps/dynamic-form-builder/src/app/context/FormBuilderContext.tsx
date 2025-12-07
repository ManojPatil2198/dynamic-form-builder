// src/app/context/FormBuilderContext.tsx

import React, { createContext, useContext, useState } from "react";
import { FormSchema, Section, Row, Field, FieldSize } from "../types/form";

interface SelectedField {
  sectionId: string;
  rowId: string;
  fieldId: string;
}

interface HistoryEntry {
  id: string;
  timestamp: string;
  data: any;
  formSnapshot: FormSchema;
}

interface FormBuilderContextProps {
  form: FormSchema;

  updateFormLabel: (label: string) => void;
  updateViewType: (view: "create" | "edit" | "view") => void;

  addSection: () => void;
  deleteSection: (sectionId: string) => void;
  toggleSection: (sectionId: string) => void;

  addRow: (sectionId: string) => void;
  deleteRow: (sectionId: string, rowId: string) => void;

  addField: (sectionId: string, rowId: string, fieldType?: string) => void;
  deleteField: (sectionId: string, rowId: string, fieldId: string) => void;

  updateField: (
    sectionId: string,
    rowId: string,
    fieldId: string,
    updated: Partial<Field>
  ) => void;

  resizeField: (
    sectionId: string,
    rowId: string,
    fieldId: string,
    newSize: FieldSize
  ) => void;

  validateRowWidth: (fields: Field[]) => boolean;

  selectedField: SelectedField | null;
  selectField: (sectionId: string, rowId: string, fieldId: string) => void;

  // HISTORY
  history: HistoryEntry[];
  saveHistory: (data: any) => string;
  loadHistoryItem: (entryId: string) => void;
  deleteHistoryItem: (entryId: string) => void;
  clearAllHistory: () => void;

  // ✅ NEW: VIEW / EDIT HELPERS
  getSubmissionById: (entryId: string) => HistoryEntry | null;
  updateSubmission: (entryId: string, newData: any) => void;

  // SUCCESS MESSAGE
  message: string | null;
  setMessage: (msg: string | null) => void;

  // DRAG & DROP
  reorderSections: (from: number, to: number) => void;
  reorderRows: (sectionId: string, from: number, to: number) => void;
  reorderFields: (
    sectionId: string,
    sourceRowId: string,
    destRowId: string,
    from: number,
    to: number
  ) => void;
}

const FormBuilderContext = createContext<FormBuilderContextProps | null>(null);

// helper
function reorderList<T>(list: T[], from: number, to: number): T[] {
  const updated = [...list];
  const [moved] = updated.splice(from, 1);
  updated.splice(to, 0, moved);
  return updated;
}

export const FormBuilderProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [form, setForm] = useState<FormSchema>({
    id: "form-1",
    label: "Untitled Form",
    viewType: "create",
    sections: [],
  });

  const [selectedField, setSelectedField] = useState<SelectedField | null>(
    null
  );

  const [message, setMessage] = useState<string | null>(null);

  const uid = () => Math.random().toString(36).substring(2, 9);

  // ---------------- HISTORY ----------------
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("formHistory");
    return saved ? (JSON.parse(saved) as HistoryEntry[]) : [];
  });

  const saveHistory = (submittedData: any): string => {
    const entry: HistoryEntry = {
      id: uid(),
      timestamp: new Date().toISOString(),
      data: submittedData,
      formSnapshot: form,
    };

    const updated = [entry, ...history];
    setHistory(updated);
    localStorage.setItem("formHistory", JSON.stringify(updated));

    return entry.id;
  };

  const loadHistoryItem = (entryId: string) => {
    const found = history.find((h) => h.id === entryId);
    if (found) setForm(found.formSnapshot);
  };

  const deleteHistoryItem = (entryId: string) => {
    const updated = history.filter((h) => h.id !== entryId);
    setHistory(updated);
    localStorage.setItem("formHistory", JSON.stringify(updated));
  };

  const clearAllHistory = () => {
    setHistory([]);
    localStorage.removeItem("formHistory");
  };

  // ✅ NEW: VIEW / EDIT HELPERS
  const getSubmissionById = (entryId: string) =>
    history.find((h) => h.id === entryId) || null;

  const updateSubmission = (entryId: string, newData: any) => {
    const updated = history.map((h) =>
      h.id === entryId ? { ...h, data: newData } : h
    );
    setHistory(updated);
    localStorage.setItem("formHistory", JSON.stringify(updated));
  };

  // ---------------- FORM HANDLERS ----------------
  const updateFormLabel = (label: string) =>
    setForm((prev) => ({ ...prev, label }));

  const updateViewType = (view: "create" | "edit" | "view") =>
    setForm((prev) => ({ ...prev, viewType: view }));

  const addSection = () => {
    const section: Section = {
      id: uid(),
      label: `Section ${form.sections.length + 1}`,
      isOpen: true,
      rows: [],
    };
    setForm((prev) => ({ ...prev, sections: [...prev.sections, section] }));
  };

  const deleteSection = (sectionId: string) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.filter((s) => s.id !== sectionId),
    }));

  const toggleSection = (sectionId: string) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId ? { ...s, isOpen: !s.isOpen } : s
      ),
    }));

  const addRow = (sectionId: string) => {
    const row: Row = { id: uid(), fields: [], totalSize: 0 };
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === sectionId ? { ...s, rows: [...s.rows, row] } : s
      ),
    }));
  };

  const deleteRow = (sectionId: string, rowId: string) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id !== sectionId
          ? s
          : { ...s, rows: s.rows.filter((r) => r.id !== rowId) }
      ),
    }));

  const total = (fields: Field[]) => fields.reduce((sum, f) => sum + f.size, 0);

  const validateRowWidth = (fields: Field[]) => total(fields) <= 100;

  const addField = (
    sectionId: string,
    rowId: string,
    type: string = "text"
  ) => {
    const field: Field = {
      id: uid(),
      label: "New Field",
      type: type as Field["type"],
      size: 33,
      required: false,
      placeholder: "",
      options: type === "select" || type === "radio" ? ["Option 1"] : [],
    };

    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id !== sectionId
          ? s
          : {
              ...s,
              rows: s.rows.map((r) =>
                r.id !== rowId
                  ? r
                  : {
                      ...r,
                      fields: [...r.fields, field],
                      totalSize: total([...r.fields, field]),
                    }
              ),
            }
      ),
    }));
  };

  const deleteField = (sectionId: string, rowId: string, fieldId: string) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id !== sectionId
          ? s
          : {
              ...s,
              rows: s.rows.map((r) =>
                r.id !== rowId
                  ? r
                  : {
                      ...r,
                      fields: r.fields.filter((f) => f.id !== fieldId),
                      totalSize: total(r.fields.filter((f) => f.id !== fieldId)),
                    }
              ),
            }
      ),
    }));

  const updateField = (
    sectionId: string,
    rowId: string,
    fieldId: string,
    updated: Partial<Field>
  ) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id !== sectionId
          ? s
          : {
              ...s,
              rows: s.rows.map((r) => {
                if (r.id !== rowId) return r;

                const newFields = r.fields.map((f) =>
                  f.id === fieldId ? { ...f, ...updated } : f
                );

                return {
                  ...r,
                  fields: newFields,
                  totalSize: total(newFields),
                };
              }),
            }
      ),
    }));

  const resizeField = (
    sectionId: string,
    rowId: string,
    fieldId: string,
    newSize: FieldSize
  ) => updateField(sectionId, rowId, fieldId, { size: newSize });

  const selectField = (sectionId: string, rowId: string, fieldId: string) =>
    setSelectedField({ sectionId, rowId, fieldId });

  // ---------------- DRAG & DROP ----------------
  const reorderSections = (from: number, to: number) =>
    setForm((prev) => ({
      ...prev,
      sections: reorderList(prev.sections, from, to),
    }));

  const reorderRows = (sectionId: string, from: number, to: number) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id !== sectionId
          ? s
          : { ...s, rows: reorderList(s.rows, from, to) }
      ),
    }));

  const reorderFields = (
    sectionId: string,
    sourceRowId: string,
    destRowId: string,
    from: number,
    to: number
  ) =>
    setForm((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => {
        if (s.id !== sectionId) return s;

        const rowsCopy = [...s.rows];
        const sourceRow = rowsCopy.find((r) => r.id === sourceRowId);
        const destRow = rowsCopy.find((r) => r.id === destRowId);
        if (!sourceRow || !destRow) return s;

        const [moved] = sourceRow.fields.splice(from, 1);
        destRow.fields.splice(to, 0, moved);

        return { ...s, rows: rowsCopy };
      }),
    }));

  return (
    <FormBuilderContext.Provider
      value={{
        form,
        updateFormLabel,
        updateViewType,

        addSection,
        deleteSection,
        toggleSection,

        addRow,
        deleteRow,

        addField,
        deleteField,
        updateField,
        resizeField,
        validateRowWidth,

        selectedField,
        selectField,

        history,
        saveHistory,
        loadHistoryItem,
        deleteHistoryItem,
        clearAllHistory,

        // ✅ NEW
        getSubmissionById,
        updateSubmission,

        message,
        setMessage,

        reorderSections,
        reorderRows,
        reorderFields,
      }}
    >
      {children}
    </FormBuilderContext.Provider>
  );
};

export const useFormBuilder = () => {
  const ctx = useContext(FormBuilderContext);
  if (!ctx) throw new Error("useFormBuilder must be inside provider");
  return ctx;
};
