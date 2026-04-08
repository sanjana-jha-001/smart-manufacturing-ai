import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import uploadRouter from "./upload";
import batchRouter from "./batch";
import reportRouter from "./report";
import chatRouter from "./chat";
import alertsRouter from "./alerts";

const router: IRouter = Router();

router.use(healthRouter);
router.use(dashboardRouter);
router.use(uploadRouter);
router.use(batchRouter);
router.use(reportRouter);
router.use(chatRouter);
router.use(alertsRouter);

export default router;
