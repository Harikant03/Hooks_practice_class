import React, { useState } from "react";

export default function BulbOnOff() {
  const [bulbOnOff, setBulbOnOff] = useState(true);

  return (
    <div>
      <img
        src={bulbOnOff ? "src/image/bulbOn.jpeg" : "src/image/bulbOff.jpeg"}
        alt="Bulb"
        width={150}
      />
      <br />
      <button onClick={() => setBulbOnOff(!bulbOnOff)}>
        {bulbOnOff ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}
