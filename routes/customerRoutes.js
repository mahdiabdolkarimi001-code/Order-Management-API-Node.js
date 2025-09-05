const express = require("express");
const Customer = require("../models/Customer");
const router = express.Router();

// افزودن مشتری
router.post("/", async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const newCustomer = new Customer({ name, email, phone });
        await newCustomer.save();
        res.status(201).json(newCustomer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// لیست مشتری‌ها
router.get("/", async (req, res) => {
    const customers = await Customer.find();
    res.json(customers);
});

// گرفتن مشتری خاص
router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) return res.status(404).json({ error: "Customer not found" });
        res.json(customer);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
