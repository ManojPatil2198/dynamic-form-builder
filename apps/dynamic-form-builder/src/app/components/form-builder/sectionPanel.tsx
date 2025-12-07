// src/app/components/form-builder/SectionPanel.tsx

import React from "react";
import { useFormBuilder } from "../../context/FormBuilderContext";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

export default function SectionPanel() {
  const { form, addSection, deleteSection, toggleSection, reorderSections } =
    useFormBuilder();

  // DRAG END HANDLER
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const from = result.source.index;
    const to = result.destination.index;

    if (from !== to) reorderSections(from, to);
  };

  return (
    <div>
      <h2 className="font-semibold text-lg mb-3">Sections</h2>

      {/* ADD SECTION BUTTON */}
      <button
        onClick={addSection}
                     className="px-2 py-1 bg-blue-600 text-white rounded text-sm mb-3"

      >
        + Add Section
      </button>

      {/* SECTION DRAG-DROP */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="sections" type="SECTION">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {form.sections.map((section, index) => (
                <Draggable key={section.id} draggableId={section.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className="p-3 mb-3 border rounded bg-white shadow-sm"
                    >
                      {/* DRAG HANDLE */}
                      <div
                        {...provided.dragHandleProps}
                        className="cursor-move text-xs text-gray-500 mb-1"
                      >
                        ⣿ Drag Section
                      </div>

                      {/* TITLE + DELETE */}
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{section.label}</span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteSection(section.id);
                          }}
                          className="text-red-500 text-xl leading-none"
                        >
                          ✕
                        </button>
                      </div>

                      {/* TOGGLE ROW VISIBILITY */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSection(section.id);
                        }}
                        className="mt-2 text-blue-600 text-sm underline"
                      >
                        {section.isOpen ? "Hide Rows ▲" : "Show Rows ▼"}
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
    </div>
  );
}
