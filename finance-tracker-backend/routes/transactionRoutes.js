const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction'); // Make sure this path exists

// POST - Add a new transaction
router.post('/', async (req, res) => {
  try {
    const { title, amount, type } = req.body;

    if (!title || !amount || !type) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTransaction = new Transaction({ title, amount, type });
    await newTransaction.save();

    res.status(201).json(newTransaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - Fetch all transactions
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find();
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
