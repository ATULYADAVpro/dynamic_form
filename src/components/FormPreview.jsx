import React, { useState } from "react";
import InputField from "./InputField";

export default function FormPreview({ fields }) {
  const [formData, setFormData] = useState({});

  const handleChange = (id, value) => {
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("✅ Check the console for submitted data!");
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4 text-indigo-500">Live Form Preview</h2>

      {fields.length === 0 ? (
        <p className="text-gray-500">No fields added yet.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <InputField
              key={field.id}
              field={field}
              value={formData[field.id] || ""}
              onChange={handleChange}
            />
          ))}

          <button
            type="submit"
            className="w-full bg-indigo-500 text-white py-2 rounded hover:bg-indigo-600"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
