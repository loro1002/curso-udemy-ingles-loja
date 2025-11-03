import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import cookieParser from "cookie-parser";
import routes from "./routes.js";
import errorHandler from "./middlewares/errorHandler.js";
import { connectDatabase } from "./config/database.js";

import "dotenv/config";

class App {
  constructor() {
    this.server = express();
    this.middlewares();
    this.routes();
    this.exceptionHandler();
    connectDatabase();
  }

  middlewares() {
    this.server.use(express.json());
    this.server.use(cookieParser());
    this.server.use(express.urlencoded({ extended: true }));
    this.server.use(
      cors({
        origin: "http://localhost:3000",
        credentials: true,
      })
    );
    this.server.use(bodyParser.json());
  }

  routes() {
    this.server.use(routes);
  }

  exceptionHandler() {
    this.server.use(errorHandler);
  }
}

export default new App().server;
