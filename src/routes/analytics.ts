import { Router } from "express";
import { createAnalytics, deleteAnalytics, getAnalytics, getAnalyticsById, updateAnalyticsById } from "../controllers/analyticsController";

const router = Router();

router.route("/").get(getAnalytics).post(createAnalytics);
router.route("/:id").get(getAnalyticsById).put(updateAnalyticsById).delete(deleteAnalytics);

export default router;
