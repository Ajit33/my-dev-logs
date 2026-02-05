import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Apply dark mode to html element
document.documentElement.classList.add("dark");

createRoot(document.getElementById("root")!).render(<App />);
