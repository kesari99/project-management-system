import { createApp } from "./app.js";
import { setupAuth } from "./auth.js";
import { env } from "./config/env.js";

const app = createApp();

setupAuth(app);

app.listen(env.port, () => {
  console.log(`HTTP server listening on http://localhost:${env.port}`);
  console.log(`API base: http://localhost:${env.port}/api`);
});
