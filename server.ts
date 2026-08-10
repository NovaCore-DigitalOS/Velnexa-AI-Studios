import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory array to store contact submissions for development
  const contactSubmissions: Array<{
    id: string;
    timestamp: string;
    name: string;
    email: string;
    company?: string;
    service: string;
    description: string;
    timeline?: string;
    budget?: string;
  }> = [];

  // API Health Endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", studio: "Velnxa AI Studios", timestamp: new Date().toISOString() });
  });

  // API Contact Brief Endpoint
  app.post("/api/contact", (req, res) => {
    try {
      const { name, email, company, service, description, timeline, budget } = req.body;

      if (!name || !email || !service || !description) {
        return res.status(400).json({
          error: "Missing required fields. Please provide name, email, service, and project description.",
        });
      }

      // Basic email syntax check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          error: "Please enter a valid email address.",
        });
      }

      const newSubmission = {
        id: `brief_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        timestamp: new Date().toISOString(),
        name,
        email,
        company: company || "N/A",
        service,
        description,
        timeline: timeline || "Flexible",
        budget: budget || "Not specified",
      };

      contactSubmissions.push(newSubmission);
      console.log("New Project Brief Received:", newSubmission);

      return res.status(200).json({
        success: true,
        message: "Thank you! Your project brief has been received. The Velnxa team will reach out within 24 hours.",
        submissionId: newSubmission.id,
      });
    } catch (err) {
      console.error("Error processing contact brief:", err);
      return res.status(500).json({
        error: "An unexpected error occurred while submitting your brief. Please try emailing directly.",
      });
    }
  });

  // Get contact submission stats or list (protected/dev)
  app.get("/api/contact/submissions", (req, res) => {
    res.json({
      count: contactSubmissions.length,
      submissions: contactSubmissions.map(s => ({
        id: s.id,
        timestamp: s.timestamp,
        name: s.name,
        service: s.service,
        budget: s.budget
      }))
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Velnxa AI Studios server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
