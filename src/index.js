import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const globalStyle = document.createElement("style");
globalStyle.innerHTML = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

  :root {
    --primary:       #f97316;
    --secondary:     #ec4899;
    --gradient:      linear-gradient(135deg, #f97316, #ec4899);
    --bg-dark:       #111827;
    --bg-card:       #1f2937;
    --bg-card-hover: #263141;
    --border:        rgba(255, 255, 255, 0.08);
    --border-primary: rgba(249, 115, 22, 0.3);
    --text-white:    #f9fafb;
    --text-light:    #e5e7eb;
    --text-gray:     #9ca3af;
    --text-dark:     #6b7280;
    --text-accent:   #fdba74;
    --shadow-btn:    0 5px 25px rgba(249, 115, 22, 0.4);
    --shadow-card:   0 10px 40px rgba(249, 115, 22, 0.15);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Poppins', sans-serif;
    background: #111827;
    color: #f9fafb;
  }

  .gradient-text {
    background: linear-gradient(135deg, #f97316, #ec4899);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  @keyframes float {
    0%, 100% { transform: translate(0, 0); }
    50%       { transform: translate(30px, -30px); }
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #111827; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(135deg, #f97316, #ec4899);
    border-radius: 3px;
  }
`;
document.head.appendChild(globalStyle);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);