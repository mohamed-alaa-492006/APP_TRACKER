import "dotenv/config";
import { init } from "./src/modules/index.routes.js";
import express from "express";
import { DBconnection } from "./database/DBconnection.js";
const app = express();

app.use(express.json());

const port = process.env.PORT || 3001;

// run database
DBconnection();

// run routes
init(app);

app.listen(port, () => console.log(`APP_Tracker_API RUN on port ${port}!`));
