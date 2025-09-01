import React, { useState } from "react";

export default function InputSubmit() {
  const [inputs, setInputs] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputs.trim() !== "") {
      alert(`you entered:${inputs}`);
      setInputs("");
    }
  };
  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputs}
          onChange={(e) => setInputs(e.target.value)}
          className="border rounded px-3 py-2 mr-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
