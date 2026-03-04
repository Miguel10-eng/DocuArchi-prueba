// BOOTSTRAP CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// BOOTSTRAP JS
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// ANT DESIGN CSS
import "antd/dist/reset.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";
import "./app/styles/RequiredTooltip.css";
import "./shared/Style/global.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { OperationBlockerProvider } from "./app/Components/UI/OperationBlockerContext.tsx";

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: { retry: false },
    queries: { refetchOnWindowFocus: false, retry: false },
  },
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <OperationBlockerProvider>
        <App />
      </OperationBlockerProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

