import express from "express";
import path from "path";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { createServer as createViteServer } from "vite";
import "dotenv/config";
import tradingRouter from "./src/routes/api";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Add trust proxy for Cloud Run / express-rate-limit
  app.set('trust proxy', 1);

  // Security Middlewares
  app.use(helmet({
    contentSecurityPolicy: false, // Vite needs inline scripts in dev
  }));
  app.use(cors());
  app.use(express.json());

  // Rate Limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000, // Increased limit for trading dashboard
    message: {
      status: "error",
      error: "Too many requests",
      message: "Too many requests from this IP, please try again after 15 minutes"
    },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      return (req.headers["x-forwarded-for"] as string) || req.ip || "anonymous";
    },
    validate: { xForwardedForHeader: false }, // Handled by trust proxy setting
  });
  app.use("/api/", limiter);

  // Mount Trading API Routes
  app.use("/api", tradingRouter);

  // API Proxy for Market Data (Robust multi-provider fetching)
  app.get("/api/market-data", async (req, res) => {
    const { symbol, interval } = req.query;
    
    if (!symbol || !interval) {
      return res.status(400).json({ status: "error", error: "Missing symbol or interval" });
    }

    try {
      const { fetchMarketData } = await import("./src/services/marketData");
      const marketResponse = await fetchMarketData(symbol as string, interval as string);
      
      const values = marketResponse.values.map(c => ({
        datetime: c.datetime,
        open: c.open.toString(),
        high: c.high.toString(),
        low: c.low.toString(),
        close: c.close.toString()
      })).reverse();

      return res.json({ 
        status: "success",
        values, 
        source: marketResponse.source, 
        isRealTime: marketResponse.isRealTime,
        quote: marketResponse.quote
      });
    } catch (error) {
      console.error(`Market data error:`, (error as Error).message);
      return res.status(500).json({ 
        status: "error", 
        error: "Failed to fetch market data", 
        message: (error as Error).message 
      });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();