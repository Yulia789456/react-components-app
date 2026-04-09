// imports
import React from "react"; // alows JSX
// renders the browser
import { createRoot } from "react-dom/client";
// counter component
import "./assets/css/styles.css";
import App from "./App.js";

// rendering to HTML it find <div id="root"></div>
const root = createRoot(document.getElementById("root"));
root.render(<App />);
