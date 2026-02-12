import axios from "axios";

// export → за да може други файлове да го import-ват
export const http = axios.create({
  // Vite използва import.meta.env.VITE_...
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3001",
});
