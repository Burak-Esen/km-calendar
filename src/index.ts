import { app } from "./app.ts";
import configs from "./config/config.ts";
import { connectDatabase } from "./config/database.ts";

connectDatabase().catch(error => console.log(error));

app.listen(configs.port, () => console.log("Application is running on " + configs.corsOrigin + ":" + configs.port));

