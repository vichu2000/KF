import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/tailwind.css";
import "./styles/index.css";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(<App />);

// Load third-party analytics only in production to avoid dev fetch errors
if (import.meta.env && import.meta.env.PROD) {
  const addScript = (src) => {
    const s = document.createElement('script');
    s.type = 'module';
    s.src = src;
    s.defer = true;
    s.crossOrigin = 'anonymous';
    s.onerror = () => {
      // Swallow network errors silently in production if unavailable
      // Avoid polluting console and breaking UX
    };
    document.head.appendChild(s);
  };
  addScript('https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fkhalifafu1950back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.9');
  addScript('https://static.rocket.new/rocket-shot.js?v=0.0.1');
}
