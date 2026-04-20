import { Router } from 'express';
import Joi from 'joi';
import { handleCreateRoom, handleJoinRoom } from '../controllers/roomController.js';
import { authenticate } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';

const router = Router();

// All room routes require authentication
router.use(authenticate);

// POST /rooms/create
router.post('/create', handleCreateRoom);

// POST /rooms/join
const joinSchema = Joi.object({
  code: Joi.string().length(6).uppercase().required().messages({
    'string.length': 'Room code must be exactly 6 characters',
    'any.required': 'Room code is required',
  }),
});

router.post('/join', validate(joinSchema), handleJoinRoom);

export default router;
