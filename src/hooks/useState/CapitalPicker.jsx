import React, { useState } from "react";

export default function CapitalPicker() {
  const [capital, setCapital] = useState("New Delhi");
  const capitals = [
    { label: "India", value: "New Delhi" },
    { label: "Nepal", value: "Kathmandu" },
    { label: "Bhutan", value: "Thimphu" },
    { label: "Shrilanka", value: "Colombo" },
    { label: "Pakistan", value: "Islamabad" },
    { label: "Bagladesh", value: "Dhaka" },
  ];
  const onChangeFun = (e) => {
    setCapital(e.target.value);
  };
  console.log(capital, "capital");
  return (
    <>
      <select value={capital} onChange={onChangeFun}>
        {capitals.map((capital) => {
          return <option key={capital.label} value={capital.value}>{capital.label}</option>;
        })}
      </select>
      <div
        style={{
            backgroundColor:"#e1e6e2",
          width: "200px",
          height: "100px",
          marginTop: "20PX",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h3>{capital}</h3>
      </div>
    </>
  );
}
