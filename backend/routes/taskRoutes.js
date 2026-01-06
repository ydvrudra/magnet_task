//routes//taskRoutes.js
import express from 'express';
import { createTask, getAllTasks, getTaskById, updateTask, deleteTask, updateTaskStatus,
updateTaskPriority, getUserTasks } from '../controllers/taskController.js';
import verifyUser from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyUser);

router.post('/', createTask); 
router.get('/', getAllTasks); 
router.get('/:id', getTaskById); 
router.put('/:id', updateTask); 
router.delete('/:id', deleteTask); 

router.put('/:id/status', updateTaskStatus);
router.put('/:id/priority', updateTaskPriority); 

// User-specific tasks
router.get('/user/:userId', getUserTasks); 

export default router;