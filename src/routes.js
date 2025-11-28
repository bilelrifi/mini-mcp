const express = require("express");
const router = express.Router();

const askLLM = require("./ai");
const buildPrompt = require("./promptBuilder");
const { getInventory, getOrders } = require("./dataService");

router.get("/inventory", (req, res) => {
    res.json(getInventory());
});

router.get("/orders", (req, res) => {
    res.json(getOrders());
});

router.post("/ask-ai", async (req, res) => {
    const { question } = req.body;

    if (!question) return res.status(400).json({ error: "Missing question" });

    const inventory = getInventory();
    const orders = getOrders();

    const prompt = buildPrompt(question, inventory, orders);

    try {
        const answer = await askLLM(prompt);
        res.json({ answer });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
