import React from "react";
import FieldEditor from "./FieldEditor";

export default function FormBuilder({ fields, setFields }) {
  const addField = (type) => {
    const newField = {
      id: Date.now(),
      type,
      label: "New Field",
      placeholder: "",
      required: false,
      options: type === "dropdown" ? ["Option 1", "Option 2"] : [],
    };
    setFields([...fields, newField]);
  };

  const updateField = (id, updatedField) => {
    setFields(fields.map((f) => (f.id === id ? updatedField : f)));
  };

  const deleteField = (id) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4 text-indigo-500">Form Builder</h2>

      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => addField("text")}
          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600"
        >
          + Text
        </button>
        <button
          onClick={() => addField("number")}
          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600"
        >
          + Number
        </button>
        <button
          onClick={() => addField("checkbox")}
          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600"
        >
          + Checkbox
        </button>
        <button
          onClick={() => addField("dropdown")}
          className="bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600"
        >
          + Dropdown
        </button>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <FieldEditor
            key={field.id}
            field={field}
            updateField={updateField}
            deleteField={deleteField}
          />
        ))}
      </div>
    </div>
  );
}
