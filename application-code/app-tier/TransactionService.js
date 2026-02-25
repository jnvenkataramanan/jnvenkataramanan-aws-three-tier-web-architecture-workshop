const dbcreds = require('./DbConfig');
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: dbcreds.DB_HOST,
    user: dbcreds.DB_USER,
    password: dbcreds.DB_PWD,
    database: dbcreds.DB_DATABASE,
    port: dbcreds.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection on startup
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Connected to MySQL RDS");
        connection.release();
    } catch (err) {
        console.error("❌ DB Connection Failed:", err.message);
    }
})();

// ==========================
// ADD TRANSACTION
// ==========================
async function addTransaction(amount, desc) {
    const sql = "INSERT INTO transactions (amount, description) VALUES (?, ?)";
    const [result] = await pool.execute(sql, [amount, desc]);
    return result.insertId;
}

// ==========================
// GET ALL TRANSACTIONS
// ==========================
async function getAllTransactions() {
    const sql = "SELECT * FROM transactions";
    const [rows] = await pool.execute(sql);
    return rows;
}

// ==========================
// GET BY ID
// ==========================
async function findTransactionById(id) {
    const sql = "SELECT * FROM transactions WHERE id = ?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
}

// ==========================
// DELETE ALL
// ==========================
async function deleteAllTransactions() {
    const sql = "DELETE FROM transactions";
    const [result] = await pool.execute(sql);
    return result.affectedRows;
}

// ==========================
// DELETE BY ID
// ==========================
async function deleteTransactionById(id) {
    const sql = "DELETE FROM transactions WHERE id = ?";
    const [result] = await pool.execute(sql, [id]);
    return result.affectedRows;
}

module.exports = {
    addTransaction,
    getAllTransactions,
    deleteAllTransactions,
    findTransactionById,
    deleteTransactionById
};
