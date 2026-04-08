import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import axios from "axios";

const FASTAPI_BASE_URL = "http://127.0.0.1:8000";
const FASTAPI_WS_URL = "ws://127.0.0.1:8000/ws";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/status", async (req, res) => {
    try {
      const response = await axios.get(`${FASTAPI_BASE_URL}/`, {
        timeout: 5000,
      });
      res.json(response.data);
    } catch (error) {
      console.error("Failed to connect to FastAPI backend:", error);
      res.status(503).json({
        status: "error",
        message: "Unable to connect to FastAPI backend. Please ensure it's running on http://127.0.0.1:8000",
      });
    }
  });

  app.get("/api/logs", async (req, res) => {
    try {
      const response = await axios.get(`${FASTAPI_BASE_URL}/logs`, {
        timeout: 10000,
      });
      res.json(response.data);
    } catch (error) {
      console.error("Failed to fetch logs from FastAPI backend:", error);
      res.status(503).json({
        status: "error",
        message: "Unable to fetch logs from backend",
        data: [],
      });
    }
  });

  const httpServer = createServer(app);

  const wss = new WebSocketServer({ 
    server: httpServer, 
    path: '/ws' 
  });

  wss.on('connection', (clientWs) => {
    console.log('Client connected to WebSocket relay');
    
    let backendWs: WebSocket | null = null;

    try {
      backendWs = new WebSocket(FASTAPI_WS_URL);
      
      backendWs.on('open', () => {
        console.log('Connected to FastAPI WebSocket backend');
      });

      backendWs.on('message', (data) => {
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.send(data);
        }
      });

      backendWs.on('error', (error) => {
        console.error('FastAPI WebSocket error:', error);
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.send(JSON.stringify({
            status: 'error',
            error: 'Backend WebSocket connection failed',
          }));
        }
      });

      backendWs.on('close', () => {
        console.log('FastAPI WebSocket connection closed');
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.close();
        }
      });
    } catch (error) {
      console.error('Failed to connect to FastAPI WebSocket:', error);
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({
          status: 'error',
          error: 'Unable to connect to backend WebSocket',
        }));
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (data) => {
      if (backendWs && backendWs.readyState === WebSocket.OPEN) {
        backendWs.send(data);
      }
    });

    clientWs.on('error', (error) => {
      console.error('Client WebSocket error:', error);
    });

    clientWs.on('close', () => {
      console.log('Client disconnected from WebSocket relay');
      if (backendWs && backendWs.readyState === WebSocket.OPEN) {
        backendWs.close();
      }
    });
  });

  return httpServer;
}
