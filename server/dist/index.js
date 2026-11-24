"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = require("./app.js");
const auth_js_1 = require("./auth.js");
const env_js_1 = require("./config/env.js");
const app = (0, app_js_1.createApp)();
(0, auth_js_1.setupAuth)(app);
app.listen(env_js_1.env.port, () => {
    console.log(`HTTP server listening on http://localhost:${env_js_1.env.port}`);
    console.log(`API base: http://localhost:${env_js_1.env.port}/api`);
});
//# sourceMappingURL=index.js.map