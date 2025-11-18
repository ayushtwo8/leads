import express, { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { getAllClients, addClient } from '../controllers/clientController.js';
const router = express.Router();
router.get('/', getAllClients);
router.post('/', upload.single('image'), addClient);
export default router;
//# sourceMappingURL=clients.js.map