const Visitor = require("../models/Visitor");
const express = require("express");
const { OAuth2Client } = require("google-auth-library");

const router = express.Router();

const client = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

// Google Login API
router.post("/google", async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                message: "Google credential is missing"
            });
        }

        // Verify Google's ID token
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload.email_verified) {
            return res.status(401).json({
                message: "Google email is not verified"
            });
        }

       // Find existing visitor or register a new visitor
const visitor = await Visitor.findOneAndUpdate(
    { googleId: payload.sub },
    {
        $set: {
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
            lastLogin: new Date()
        },
        $setOnInsert: {
            registeredAt: new Date()
        }
    },
    {
        new: true,
        upsert: true,
        runValidators: true
    }
);

// Store authenticated user in session
req.session.user = {
    googleId: visitor.googleId,
    name: visitor.name,
    email: visitor.email,
    picture: visitor.picture
};

        res.json({
            message: "Google authentication successful",
            user: req.session.user
        });

    } catch (error) {
        console.error("Google authentication error:", error.message);

        res.status(401).json({
            message: "Google authentication failed"
        });
    }
});

// Check authentication status
router.get("/me", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            authenticated: false,
            message: "Please sign in"
        });
    }

    res.json({
        authenticated: true,
        user: req.session.user
    });
});


// Logout visitor
router.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({
            message: "Logged out successfully"
        });
    });
});

module.exports = router;