// src/app/components/form-builder/Canvas.tsx

import { useFormBuilder } from "../../context/FormBuilderContext";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

export default function Canvas() {
  const {
    form,
    addRow,
    addField,
    deleteRow,
    deleteField,
    selectField,
    selectedField,
    reorderRows,
    reorderFields,
    toggleSection,
  } = useFormBuilder();

  const handleDragEnd = (result: DropResult, sectionId: string) => {
    if (!result.destination) return;

    const { type, source, destination } = result;

    // Reorder ROWS
    if (type === "ROW") {
      reorderRows(sectionId, source.index, destination.index);
      return;
    }

    // Reorder FIELDS (no width validation needed)
    if (type === "FIELD") {
      reorderFields(
        sectionId,
        source.droppableId,
        destination.droppableId,
        source.index,
        destination.index
      );
    }
  };

  const isSelected = (sectionId: string, rowId: string, fieldId: string) =>
    selectedField &&
    selectedField.sectionId === sectionId &&
    selectedField.rowId === rowId &&
    selectedField.fieldId === fieldId;

  return (
    <div className="space-y-6">
      {form.sections.map((section) => (
        <div key={section.id} className="border rounded p-4 bg-white shadow-sm">
          {/* Section Header */}
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-lg">{section.label}</h3>
            <button
              onClick={() => toggleSection(section.id)}
              className="text-sm px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              {section.isOpen ? "Hide" : "Show"}
            </button>
          </div>

          {section.isOpen && (
            <DragDropContext
              onDragEnd={(result) => handleDragEnd(result, section.id)}
            >
              <Droppable droppableId={section.id} type="ROW">
                {(provided) => (
                  <div ref={provided.innerRef} {...provided.droppableProps}>
                    {section.rows.map((row, rowIndex) => (
                      <Draggable
                        key={row.id}
                        draggableId={row.id}
                        index={rowIndex}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className="border rounded bg-gray-50 p-3 shadow-sm mb-3"
                          >
                            {/* Row Drag Handle */}
                            <div
                              {...provided.dragHandleProps}
                              className="cursor-move text-xs text-gray-500 mb-1"
                            >
                              ⣿ Drag Row
                            </div>

                            {/* FIELDS AREA — UNLIMITED FIELDS, AUTO WRAP */}
                            <Droppable
                              droppableId={row.id}
                              type="FIELD"
                              direction="horizontal"
                            >
                              {(fieldDrop) => (
                                <div
                                  ref={fieldDrop.innerRef}
                                  {...fieldDrop.droppableProps}
                                  className="flex gap-2 flex-wrap"
                                >
                                  {row.fields.map((field, index) => (
                                    <Draggable
                                      key={field.id}
                                      draggableId={field.id}
                                      index={index}
                                    >
                                      {(dragField) => (
                                        <div
                                          ref={dragField.innerRef}
                                          {...dragField.draggableProps}
                                          {...dragField.dragHandleProps}
                                          className={`border rounded bg-white p-2 relative shadow-sm cursor-move ${
                                            isSelected(section.id, row.id, field.id)
                                              ? "ring-2 ring-blue-500"
                                              : ""
                                          }`}
                                          style={{
                                            width: `${field.size}%`,
                                            ...dragField.draggableProps.style,
                                          }}
                                          onClick={() =>
                                            selectField(section.id, row.id, field.id)
                                          }
                                        >
                                          <p className="text-sm font-medium">
                                            {field.label}
                                          </p>
                                          <p className="text-xs text-gray-400">
                                            {field.type}
                                          </p>

                                          <button
                                            className="absolute top-1 right-1 text-red-500 text-xs"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              deleteField(section.id, row.id, field.id);
                                            }}
                                          >
                                            ✕
                                          </button>
                                        </div>
                                      )}
                                    </Draggable>
                                  ))}

                                  {fieldDrop.placeholder}
                                </div>
                              )}
                            </Droppable>

                            {/* ADD FIELD */}
                            <button
                              onClick={() => addField(section.id, row.id)}
                              className="mt-2 px-2 py-1 text-xs bg-blue-600 text-white rounded"
                            >
                              + Add Field
                            </button>

                            {/* DELETE ROW */}
                            <button
                              onClick={() =>
                                deleteRow(section.id, row.id)
                              }
                              className="ml-2 mt-2 px-2 py-1 text-xs text-red-600 hover:underline"
                            >
                              Delete Row
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}

                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          )}

          {/* ADD ROW */}
          {section.isOpen && (
            <button
              onClick={() => addRow(section.id)}
              className="mt-3 px-3 py-1 bg-green-600 text-white text-sm rounded"
            >
              + Add Row
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
