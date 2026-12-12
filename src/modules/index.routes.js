import { globalErrorMiddleware } from "../middleware/GloableError.js";
import { AuthRouter } from "./Auth/Auth.router.js";
import { AppError } from "../utils/AppError.js";
import { CompanyRouter } from "./Company/Company.router.js";
import { JobRouter } from "./Job/Job.router.js";
import { ApplicationRouter } from "./Application/Application.router.js";
import { DashboardRouter } from "./Dashboard/Dashboard.router.js";

export function init(app) {
  app.get("/", (req, res) => {
    res.status(200).json({
      message: "APP_Tracker API is running successfully",
    });
  });

  // routes
  app.use("/api/v1/auths", AuthRouter);
  app.use("/api/v1/company", CompanyRouter);
  app.use("/api/v1/job", JobRouter);
  app.use("/api/v1/application", ApplicationRouter);
  app.use("/api/v1/application/", ApplicationRouter);

  app.use("/api/v1/dashboard", DashboardRouter);

  // handle routes
  app.use((req, res, next) => {
    next(
      new AppError(
        "invalid url can't access this endPoint " + req.originalUrl,
        404,
      ),
    );
  });
  // global error handler
  app.use(globalErrorMiddleware);
}
