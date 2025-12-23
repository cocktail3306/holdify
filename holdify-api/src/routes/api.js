import express from 'express';
import { connectWallet, getTraits } from '../controllers/walletController.js';

const router = express.Router();

router.post('/connect', connectWallet);
router.get('/traits', getTraits);

export default router;