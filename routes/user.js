import express from 'express';
import { verifyAdmin, verifyUser } from '../middlewares/verifyToken.js';
import { getUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';

// create a new router instance
const router = express.Router();

router.get('/', verifyAdmin, getUsers);
router.get('/:id', verifyUser, getUserById);
router.put('/:id', verifyUser, updateUser);
router.delete('/:id', verifyAdmin, deleteUser);


export default router;