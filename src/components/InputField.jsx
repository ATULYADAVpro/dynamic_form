import React from "react";

export default function InputField({ field, value, onChange }) {
  const handleInputChange = (e) => {
    const val = field.type === "checkbox" ? e.target.checked : e.target.value;
    onChange(field.id, val);
  };

  return (
    <div className="flex flex-col space-y-1">
      {field.type !== "checkbox" && (
        <label className="font-medium text-gray-700">{field.label}</label>
      )}

      {field.type === "text" || field.type === "number" ? (
        <input
          type={field.type}
          placeholder={field.placeholder}
          required={field.required}
          value={value}
          onChange={handleInputChange}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      ) : field.type === "checkbox" ? (
        <label className="inline-flex items-center space-x-2">
          <input
            type="checkbox"
            checked={value || false}
            onChange={handleInputChange}
            className="w-4 h-4 text-indigo-500"
          />
          <span>{field.label}</span>
        </label>
      ) : field.type === "dropdown" ? (
        <select
          required={field.required}
          value={value}
          onChange={handleInputChange}
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">Select...</option>
          {field.options.map((opt, i) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : null}
    </div>
  );
}
