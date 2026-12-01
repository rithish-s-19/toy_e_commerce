const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware: Helmet headers
app.use(helmet());

// CORS configuration with whitelisted frontend origins
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  "http://localhost:4173"
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, postman, curl or same-origin)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(
        new Error(`[CORS Security] Origin '${origin}' is not permitted by domain policy.`)
      );
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
    credentials: true
  })
);

// JSON body parser
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Initial In-Memory Toy Data Store
let toys = [
  { id: "toy-car", name: "Toy Car", sold: "1,250 sold", emoji: "🚗" },
  { id: "teddy-bear", name: "Teddy Bear", sold: "980 sold", emoji: "🧸" },
  { id: "building-blocks", name: "Building Blocks", sold: "750 sold", emoji: "🧩" },
  { id: "toy-robot", name: "Toy Robot", sold: "950 sold", emoji: "🤖" }
];

// --- API Endpoints ---

// 1. Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ToyJoy Express Backend",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    whitelistedOrigins: allowedOrigins
  });
});

// 2. Get all toys
app.get("/api/toys", (req, res) => {
  res.json({
    success: true,
    count: toys.length,
    data: toys
  });
});

// 3. Add a new toy
app.post("/api/toys", (req, res) => {
  const { name, emoji } = req.body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Toy name must be at least 2 characters."
    });
  }

  const newToy = {
    id: `toy-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: name.trim(),
    emoji: (emoji && emoji.trim()) || "🧸",
    sold: "0 sold"
  };

  toys.push(newToy);

  res.status(201).json({
    success: true,
    message: "Toy created successfully.",
    data: newToy
  });
});

// 4. Update an existing toy
app.put("/api/toys/:id", (req, res) => {
  const { id } = req.params;
  const { name, emoji } = req.body;

  const index = toys.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Toy with ID '${id}' not found.`
    });
  }

  if (name && (typeof name !== "string" || name.trim().length < 2)) {
    return res.status(400).json({
      success: false,
      message: "Toy name must be at least 2 characters."
    });
  }

  toys[index] = {
    ...toys[index],
    name: name !== undefined ? name.trim() : toys[index].name,
    emoji: emoji !== undefined ? emoji.trim() : toys[index].emoji
  };

  res.json({
    success: true,
    message: "Toy updated successfully.",
    data: toys[index]
  });
});

// 5. Delete a toy
app.delete("/api/toys/:id", (req, res) => {
  const { id } = req.params;
  const initialLength = toys.length;
  toys = toys.filter((t) => t.id !== id);

  if (toys.length === initialLength) {
    return res.status(404).json({
      success: false,
      message: `Toy with ID '${id}' not found.`
    });
  }

  res.json({
    success: true,
    message: `Toy '${id}' deleted successfully.`
  });
});

// 6. Auth Login endpoint
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required."
    });
  }

  if (password.length < 6) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials: Password must be at least 6 characters."
    });
  }

  const name = email.split("@")[0] || "Admin";

  res.json({
    success: true,
    message: "Login successful.",
    user: {
      email,
      name,
      role: "Store Manager"
    }
  });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint '${req.method} ${req.url}' was not found on this server.`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Express Error:", err.message);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// Start listening if run directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 ToyJoy Express Backend running on http://localhost:${PORT}`);
    console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
    console.log(`🧸 Toys API: http://localhost:${PORT}/api/toys`);
  });
}

module.exports = app;
