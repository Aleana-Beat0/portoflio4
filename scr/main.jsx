import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HomePage from "./HomePage";

document.body.style.margin = "0";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HomePage />
  </StrictMode>
);