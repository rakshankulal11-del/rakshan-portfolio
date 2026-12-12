
// DNS configuration
const dns = require("node:dns");
dns.setServers(["1.1.1.1"]);

// Load environment variables
require("dotenv").config();

// Database connection
const connectDB = require("./config/db");

// Required packages
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;

// Routes
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin");

// Initialize Express
const app = express();

// 1. CORS middleware
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// 2. JSON middleware
app.use(express.json());

// 3. Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        collectionName: "sessions"
    }),

    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// 4. Authentication routes
app.use("/api/auth", authRoutes);

// 5. Admin routes
app.use("/api/admin", adminRoutes);

// 6. Test route
app.get("/", (req, res) => {
    res.send("Rakshan Portfolio Backend is running!");
});

// 7. Start backend
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await connectDB();

        console.log("Starting backend...");

        app.listen(PORT, () => {
            console.log(
                `Backend running on http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
