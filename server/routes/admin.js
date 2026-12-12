const express = require("express");
const Visitor = require("../models/Visitor");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

// Get all registered visitors
router.get("/visitors", requireAdmin, async (req, res) => {
    try {
        const visitors = await Visitor.find()
            .select("name email picture registeredAt lastLogin")
            .sort({ registeredAt: -1 });

        res.json({
            totalVisitors: visitors.length,
            visitors
        });

    } catch (error) {
        console.error("Error fetching visitors:", error.message);

        res.status(500).json({
            message: "Unable to retrieve visitors"
        });
    }
});

module.exports = router;