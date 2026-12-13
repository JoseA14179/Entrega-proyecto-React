import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SudokuBoard from "./script.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
    <SudokuBoard />
    </StrictMode>
);