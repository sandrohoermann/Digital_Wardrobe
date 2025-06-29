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

        try {
            const data = JSON.parse(msg);
            // check if data is an object with expected properties
            if (
                typeof data === "object" &&
                typeof data.scannerID === "string" &&
                typeof data.createClothingItem === "boolean"
            ) {
                if (data.createClothingItem) {
                    console.log("Navigating to Addclothes.")
                    navigate(`/AddClothes/${data.scannerID}`);
                } else if (typeof data.inWardrobe === "boolean") {
                    //global event for wardrobe updates
                    window.dispatchEvent(new CustomEvent("wardrobeUpdate", { detail: data }));
                    console.log(`Update inWardrobe for ${data.scannerID}: ${data.inWardrobe}`);
                }
                return;
            } else {
                console.warn("Received WS message with unexpected format:", data);
            }
        } catch (error) {
            console.error("Error parsing WS message:", error);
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
