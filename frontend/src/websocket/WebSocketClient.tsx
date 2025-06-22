import React, { createContext, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const WebSocketContext = createContext<WebSocket | null>(null);

export const useWebSocket = () => useContext(WebSocketContext);

export const WebSocketClient = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);

  const connectWebSocket = () => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) return;

    const ws = new WebSocket("ws://localhost:3000/?client=frontend");
    wsRef.current = ws;

    ws.onopen = () => console.log("WS connected");

    ws.onmessage = (event) => {
        const msg = event.data;
        console.log("WS message received:", msg);

        // Check if the message is a 12-digit number
        if (/^\d{12}$/.test(msg)) {
            navigate(`/AddClothes/${msg}`);
        }
    };

    ws.onclose = () => {
      console.warn("WS closed, reconnecting in 3s");
      if (!reconnectTimeout.current) {
        reconnectTimeout.current = setTimeout(() => {
          reconnectTimeout.current = null;
          connectWebSocket();
        }, 3000);
      }
    };

    ws.onerror = (e) => {
      console.error("WS error", e);
      ws.close();
    };
  };

  useEffect(() => {
    connectWebSocket();
    return () => {
      wsRef.current?.close();
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
    };
  }, []);

  return <WebSocketContext.Provider value={wsRef.current}>{children}</WebSocketContext.Provider>;
};
