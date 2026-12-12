const requireAdmin = (req, res, next) => {
    if (!req.session.user) {
        return res.status(401).json({
            message: "Please sign in first."
        });
    }

    if (
        req.session.user.email.toLowerCase() !==
        process.env.ADMIN_EMAIL.toLowerCase()
    ) {
        return res.status(403).json({
            message: "Admin access denied."
        });
    }

    next();
};

module.exports = requireAdmin;