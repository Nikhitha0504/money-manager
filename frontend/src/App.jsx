import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [transactions, setTransactions] = useState([]);

  const parseTransaction = async () => {
    try {
      const res = await axios.post("http://localhost:5000/parse", {
        text: text,
      });

      setTransactions((prev) => [...prev, res.data]);
    } catch (err) {
      console.log(err);
    }
  };
const totalIncome = transactions
  .filter((t) => t.type === "Income")
  .reduce((sum, t) => sum + t.amount, 0);

const totalExpense = transactions
  .filter((t) => t.type === "Expense")
  .reduce((sum, t) => sum + t.amount, 0);

const foodExpense = transactions
  .filter((t) => t.category === "Food")
  .reduce((sum, t) => sum + t.amount, 0);

const travelExpense = transactions
  .filter((t) => t.category === "Travel")
  .reduce((sum, t) => sum + t.amount, 0);
  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>💳 Bank Transaction Dashboard</h1>
<div
  style={{
    display: "flex",
    gap: "20px",
    margin: "20px 0",
    flexWrap: "wrap",
  }}
>
  <div
    style={{
      background: "#1e293b",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "180px",
      textAlign: "center",
    }}
  >
    <h3>💰 Income</h3>
    <h2>₹{totalIncome}</h2>
  </div>

  <div
    style={{
      background: "#7f1d1d",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "180px",
      textAlign: "center",
    }}
  >
    <h3>💸 Expense</h3>
    <h2>₹{totalExpense}</h2>
  </div>

  <div
    style={{
      background: "#14532d",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "180px",
      textAlign: "center",
    }}
  >
    <h3>🍔 Food</h3>
    <h2>₹{foodExpense}</h2>
  </div>

  <div
    style={{
      background: "#1d4ed8",
      color: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "180px",
      textAlign: "center",
    }}
  >
    <h3>🚕 Travel</h3>
    <h2>₹{travelExpense}</h2>
  </div>
</div>
      <input
        type="text"
        placeholder="Enter transaction..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "400px",
          padding: "10px",
          fontSize: "16px",
        }}
      />

      <br />
      <br />

      <button onClick={parseTransaction}>
        Parse Transaction
      </button>

      {transactions.map((item, index) => (
  <div
    key={index}
    style={{
      marginTop: "20px",
      border: "1px solid gray",
      padding: "15px",
      width: "400px",
      borderRadius: "8px",
    }}
  >
    <h3>Transaction {index + 1}</h3>

    <p><b>Description:</b> {item.description}</p>

    <p><b>Amount:</b> ₹{item.amount}</p>

    <p><b>Type:</b> {item.type}</p>

    <p><b>Category:</b> {item.category}</p>
  </div>
))}
    </div>
  );
}

export default App;