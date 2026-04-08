import { useEffect, useRef, useState } from "react";

export interface PredictionMessage {
  status: string;
  label?: string;
  confidence?: number;
}

export function useWebSocket(url: string) {
  const wsRef = useRef<WebSocket | null>(null);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState<PredictionMessage | null>(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.binaryType = "arraybuffer";

    ws.onopen = () => {
      console.log("WebSocket connected");
      setReady(true);
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
      setReady(false);
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
      setReady(false);
    };

    ws.onmessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        setMessage(data);
      } catch (error) {
        console.warn("Non-JSON message from backend:", event.data);
      }
    };

    return () => ws.close();
  }, [url]);

  const send = (data: Blob | ArrayBuffer) => {
    if (wsRef.current && ready) {
      wsRef.current.send(data);
    }
  };

  return { ready, message, send };
}
