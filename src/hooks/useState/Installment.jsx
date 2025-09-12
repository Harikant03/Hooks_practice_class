import React, { useState } from "react";

export default function Installment() {
  const [price, setPrice] = useState("");
  const [finalPrice, setFinalPrice] = useState(null);
  const [installments, setInstallments] = useState([]);

  const handleCalculate = () => {
    if (!price || isNaN(price)) return;

    // Step 1: 5% Discount
    const discountedPrice =  price * 0.05;

    // Step 2: Installments
    const plan = [
      { label: "First Payment (10%)", amount: discountedPrice * 0.1 },
      { label: "Second Installment (20%)", amount: discountedPrice * 0.2 },
      { label: "Third Installment (30%)", amount: discountedPrice * 0.3 },
      { label: "After Delivery (40%)", amount: discountedPrice * 0.4 },
    ];

    setFinalPrice(discountedPrice);
    setInstallments(plan);
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        marginLeft:"50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2> Installment Calculator</h2>

      <input
        type="number"
        placeholder="Enter Price..."
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        style={{
          padding: "10px",
          width: "220px",
          border: "1px solid #aaa",
          borderRadius: "5px",
          outline: "none",
        }}
      />
      <button
        onClick={handleCalculate}
        style={{
          marginLeft: "10px",
          padding: "10px 15px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#4caf50",
          color: "white",
          cursor: "pointer",
        }}
      >
        Calculate
      </button>

      {finalPrice !== null && (
        <div style={{ marginTop: "30px" }}>
          <h3>
            Final Price after 5% Discount:{" "}
            <span style={{ color: "green" }}>
              ₹ {finalPrice.toLocaleString()}
            </span>
          </h3>

          <table
            style={{
              margin: "20px auto",
              borderCollapse: "collapse",
              width: "70%",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    textAlign: "left",
                  }}
                >
                  Stage
                </th>
                <th
                  style={{
                    border: "1px solid #ccc",
                    padding: "10px",
                    textAlign: "right",
                  }}
                >
                  Amount (₹)
                </th>
              </tr>
            </thead>
            <tbody>
              {installments.map((item, index) => (
                <tr key={index}>
                  <td
                    style={{
                      border: "1px solid #ccc",
                      padding: "10px",
                      textAlign: "left",
                    }}
                  >
                    {item.label}
                  </td>
                  <td
                    style={{
                      border: "1px solid #ccc",
                      padding: "10px",
                      textAlign: "right",
                    }}
                  >
                    ₹ {item.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
