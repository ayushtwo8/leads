import { Router } from "express";
import { getAllContacts, submitContact } from "../controllers/contactContact.js";
const router = Router();
router.get('/', getAllContacts);
router.post('/', submitContact);
export default router;
//# sourceMappingURL=contacts.js.map