import { useState, useCallback } from "react";
import WebcamFeed from "../components/WebcamFeed";
import { useWebSocket } from "../hooks/useWebSocket";

const WS_URL = "ws://127.0.0.1:8000/ws";

export default function LiveDetection() {
  const [active, setActive] = useState(false);
  const { ready, message, send } = useWebSocket(WS_URL);

  const handleFrame = useCallback(
    (blob: Blob) => {
      if (ready) {
        send(blob);
      }
    },
    [ready, send]
  );

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-semibold mb-4">Live Detection</h1>

      <button
        onClick={() => setActive(!active)}
        className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500"
      >
        {active ? "Stop" : "Start"} Detection
      </button>

      <div className="mt-6">
        <WebcamFeed isActive={active} onFrame={handleFrame} />
      </div>

      <div className="mt-6 bg-gray-800 p-4 rounded-xl">
        <p>WebSocket Status: {ready ? "🟢 Connected" : "🔴 Disconnected"}</p>

        {message?.status === "pending" && <p>Processing...</p>}

        {message?.status === "ok" && (
          <div className="mt-2">
            <p className="text-xl font-bold">Prediction: {message.label}</p>
            <p className="opacity-70">Confidence: {message.confidence}</p>
          </div>
        )}
      </div>
    </div>
  );
}
