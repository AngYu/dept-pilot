import "dotenv/config";
import { app } from "./app.js";

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`[dept-pilot] Server running on http://localhost:${PORT}`);
});
