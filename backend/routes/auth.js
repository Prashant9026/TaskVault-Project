const express = require('express');
const router = express.Router();

// POST /auth/register
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    res.json({ name, email, password }); // just return data for testing
});

module.exports = router;