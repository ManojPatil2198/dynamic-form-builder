// src/main.tsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/app"; // ✅ FIXED PATH

import { BrowserRouter } from "react-router-dom";
import { FormBuilderProvider } from "./app/context/FormBuilderContext"; // ✅ FIXED PATH


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FormBuilderProvider>
        <App />
      </FormBuilderProvider>
    </BrowserRouter>
  </React.StrictMode>
);
