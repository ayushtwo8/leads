import { Router } from "express";
import { addSubscriber, getAllSubscribers } from "../controllers/subscriberController.js";
const router = Router();
router.get('/', getAllSubscribers);
router.post('/', addSubscriber);
export default router;
//# sourceMappingURL=subscribers.js.map