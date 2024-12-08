const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectDB = require('./config/db');

require('dotenv').config(); // Load environment variables

const app = express();

app.use(cors());
app.use(bodyParser.json());

let dbConnection;
const initializeDB = async () => {
    try {
        dbConnection = await connectDB();
        console.log('Database connection initialized');
    } catch (error) {
        console.error('Failed to connect to the database:', error.message);
        process.exit(1);
    }
};

app.get('/api/test', async (req, res) => {
    try {
        const [rows] = await dbConnection.execute('SELECT NOW() AS current_time');
        res.json({ success: true, currentTime: rows[0].current_time });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

const PORT = process.env.PORT;
initializeDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
