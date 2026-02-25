require('dotenv').config();

const transactionService = require('./TransactionService');
const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

// ==========================
// HEALTH CHECK
// ==========================
app.get('/health', (req, res) => {
    res.status(200).json({ message: "Health check OK" });
});

// ==========================
// ADD TRANSACTION
// ==========================
app.post('/transaction', async (req, res) => {
    try {
        const { amount, desc } = req.body;

        if (!amount || !desc) {
            return res.status(400).json({ message: "Amount and description required" });
        }

        const insertId = await transactionService.addTransaction(amount, desc);

        res.status(201).json({
            message: "Transaction added successfully",
            id: insertId
        });

    } catch (err) {
        res.status(500).json({ message: "Error adding transaction", error: err.message });
    }
});

// ==========================
// GET ALL TRANSACTIONS
// ==========================
app.get('/transaction', async (req, res) => {
    try {
        const transactions = await transactionService.getAllTransactions();
        res.status(200).json({ result: transactions });
    } catch (err) {
        res.status(500).json({ message: "Error retrieving transactions", error: err.message });
    }
});

// ==========================
// GET BY ID
// ==========================
app.get('/transaction/:id', async (req, res) => {
    try {
        const result = await transactionService.findTransactionById(req.params.id);

        if (result.length === 0) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.status(200).json(result[0]);
    } catch (err) {
        res.status(500).json({ message: "Error retrieving transaction", error: err.message });
    }
});

// ==========================
// DELETE ALL
// ==========================
app.delete('/transaction', async (req, res) => {
    try {
        const deleted = await transactionService.deleteAllTransactions();
        res.status(200).json({ message: `${deleted} transactions deleted` });
    } catch (err) {
        res.status(500).json({ message: "Error deleting transactions", error: err.message });
    }
});

// ==========================
// DELETE BY ID
// ==========================
app.delete('/transaction/:id', async (req, res) => {
    try {
        const deleted = await transactionService.deleteTransactionById(req.params.id);

        if (deleted === 0) {
            return res.status(404).json({ message: "Transaction not found" });
        }

        res.status(200).json({ message: "Transaction deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting transaction", error: err.message });
    }
});

app.listen(port, () => {
    console.log(`🚀 Backend running on port ${port}`);
});
