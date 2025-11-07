import React, { useState } from "react";
import FormBuilder from "./components/FormBuilder";
import FormPreview from "./components/FormPreview";

export default function App() {
  const [fields, setFields] = useState([]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-indigo-600">
       Dynamic Form Builder
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormBuilder fields={fields} setFields={setFields} />
        <FormPreview fields={fields} />
      </div>
    </div>
  );
}
