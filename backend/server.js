const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

// Start Server
const PORT = 5000;
app.post("/parse", (req, res) => {

    const text = req.body.text.toLowerCase();

    let amount = 0;
    const amountMatch = text.match(/\d+/);

    if (amountMatch) {
        amount = parseInt(amountMatch[0]);
    }

    let type = "Expense";

    if (
        text.includes("received") ||
        text.includes("credited") ||
        text.includes("salary")
    ) {
        type = "Income";
    }

    let category = "Miscellaneous";

    if (text.includes("zomato") || text.includes("swiggy")) {
        category = "Food";
    }

    if (text.includes("uber") || text.includes("ola")) {
        category = "Travel";
    }

    if (text.includes("salary")) {
        category = "Salary";
    }

    if (text.includes("amazon") || text.includes("flipkart")) {
        category = "Shopping";
    }

    res.json({
        description: req.body.text,
        amount,
        type,
        category
    });

});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});