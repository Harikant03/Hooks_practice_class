import React, { useState } from "react";
export default function DataSearching() {
  const [searchTerm, setSearchTerm] = useState("");

  const data = [
    "Apple",
    "Banana",
    "Mango",
    "Orange",
    "Pineapple",
    "Grapes",
    "Watermelon",
  ];
  const filterData = data.filter((i) =>
    i.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Data Search</h2>
      <input
        type="text"
        placeholder="Please Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {filterData.length > 0 ? (
          filterData.map((i, j) => <li key={j}>{i}</li>)
        ) : (
          <li>No results found</li>
        )}
      </ul>
    </div>
  );
}
