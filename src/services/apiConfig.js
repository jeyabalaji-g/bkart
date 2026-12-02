// Central API configuration for EHR Frontend
// Easily toggled between live backend and development mock adapters
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

// Helper to simulate asynchronous network latency for realistic loading states
export const simulateDelay = (ms = 180) => new Promise((resolve) => setTimeout(resolve, ms));
