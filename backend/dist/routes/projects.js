import express, { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { getAllProjects, addProject } from '../controllers/projectController.js';
const router = express.Router();
router.get('/', getAllProjects);
router.post('/', upload.single('image'), addProject);
export default router;
//# sourceMappingURL=projects.js.map