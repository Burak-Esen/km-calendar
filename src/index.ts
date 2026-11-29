import { app } from "./app.ts";
import configs from "./config/config.ts";

app.listen(configs.port, () => console.log("Application is running on http://localhost:3000"));

