const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const router = express.Router();

// ایجاد سفارش جدید
router.post("/", async (req, res) => {
    try {
        const { customer, products } = req.body;

        // محاسبه جمع قیمت
        let totalPrice = 0;
        for (let item of products) {
            const product = await Product.findById(item.product);
            if (!product) return res.status(404).json({ error: "Product not found" });
            totalPrice += product.price * item.quantity;
        }

        const newOrder = new Order({
            customer,
            products,
            totalPrice
        });

        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// مشاهده سفارش‌ها
router.get("/", async (req, res) => {
    const orders = await Order.find().populate("customer").populate("products.product");
    res.json(orders);
});

// مشاهده سفارش خاص
router.get("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("customer")
            .populate("products.product");

        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
