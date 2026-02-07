const express = require("express");
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const cors = require('cors'); 

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: [
        'https://chimerical-bombolone-63392b.netlify.app/'
    ],
    credentials: true
}));


const PORT = process.env.PORT || 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'shhhhhh'; 

// --- Routes ---

app.get('/profile', (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Token is not available" });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return res.status(200).json({ data: decoded });
    } catch (err) {
        return res.status(403).json({ message: "Token is incorrect or expired" });
    }
});

app.post('/login', (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({ message: "Username is required" });
    }

    const token = jwt.sign({ user: username }, SECRET_KEY, { expiresIn: '256h' });

    res.cookie('token', token);

    res.status(201).json({ message: "Logged in successfully" });
});

app.post('/logout', (req, res) => {
    res.clearCookie('token');
    res.status(200).json({ message: "Successfully logged out" });
});

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});