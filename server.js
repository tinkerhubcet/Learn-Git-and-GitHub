const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/calculate-bill", (req, res) => {

    const { previous, current, connectionType } = req.body;

    if (current < previous) {
        return res.status(400).json({ error: "Invalid meter readings" });
    }

    let units = current - previous;
    let amount = 0;
    let fixedCharge = 0;

    if (connectionType === "domestic") {
        fixedCharge = 50;

        if (units <= 100) amount = units * 3;
        else if (units <= 200) amount = (100 * 3) + (units - 100) * 5;
        else amount = (100 * 3) + (100 * 5) + (units - 200) * 7;

    } else {
        fixedCharge = 100;

        if (units <= 100) amount = units * 5;
        else if (units <= 200) amount = (100 * 5) + (units - 100) * 8;
        else amount = (100 * 5) + (100 * 8) + (units - 200) * 10;
    }

    let total = amount + fixedCharge;

    res.json({
        units,
        energyCharge: amount,
        fixedCharge,
        total
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});