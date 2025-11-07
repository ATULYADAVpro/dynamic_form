import React from "react";

export default function FieldEditor({ field, updateField, deleteField }) {
  const handleChange = (key, value) => {
    updateField(field.id, { ...field, [key]: value });
  };

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...field.options];
    updatedOptions[index] = value;
    handleChange("options", updatedOptions);
  };

  const addOption = () => {
    handleChange("options", [...field.options, "New Option"]);
  };

  return (
    <div className="border border-gray-300 rounded-lg p-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-medium text-gray-700">{field.type.toUpperCase()}</h3>
        <button
          onClick={() => deleteField(field.id)}
          className="text-red-500 hover:text-red-600 text-sm"
        >
          🗑 Delete
        </button>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          className="w-full border rounded px-2 py-1"
          value={field.label}
          onChange={(e) => handleChange("label", e.target.value)}
          placeholder="Label"
        />
        {field.type !== "checkbox" && (
          <input
            type="text"
            className="w-full border rounded px-2 py-1"
            value={field.placeholder}
            onChange={(e) => handleChange("placeholder", e.target.value)}
            placeholder="Placeholder"
          />
        )}

        <label className="flex items-center space-x-2 text-sm">
          <input
            type="checkbox"
            checked={field.required}
            onChange={(e) => handleChange("required", e.target.checked)}
          />
          <span>Required</span>
        </label>

        {field.type === "dropdown" && (
          <div>
            <p className="font-medium text-sm mb-1">Options</p>
            {field.options.map((opt, i) => (
              <input
                key={i}
                type="text"
                className="w-full border rounded px-2 py-1 mb-1"
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
              />
            ))}
            <button
              onClick={addOption}
              className="bg-green-500 text-white px-2 py-1 rounded text-sm hover:bg-green-600"
            >
              + Add Option
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
