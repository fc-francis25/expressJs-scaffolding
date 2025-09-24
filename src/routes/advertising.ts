import { Router } from "express";
import { createAdvertising, deleteAdvertising, getAdvertising, getAdvertisingId, updateAdvertisingId } from "../controllers/advertisingController";

const router = Router();

router.route("/").get(createAdvertising).post(getAdvertising);

router.route("/:id").get(getAdvertisingId).put(updateAdvertisingId).delete(deleteAdvertising);

export default router;
