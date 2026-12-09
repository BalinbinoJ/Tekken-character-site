import { Router } from 'express';
import {
  createFighterController,
  getAllFightersController,
  getFighterByIdController,
  getFightersByFightingStyleController,
  getFightersByCountryController,
  getFightersByFightingStyleAndCountryController,
  updateFighterController,
  deleteFighterController
} from '../controllers/fighter.js';
import requireAuth from '../middleware/requireAuth.js';

const router = Router();

router.post('/', requireAuth, createFighterController);
router.get('/', getAllFightersController);
router.get('/:id', getFighterByIdController);
router.get('/fighting-style/:fightingStyle', getFightersByFightingStyleController);
router.get('/country/:country', getFightersByCountryController);
router.get('/country/:country/fighting-style/:fightingStyle', getFightersByFightingStyleAndCountryController);
router.put('/:id', requireAuth, updateFighterController);
router.delete('/:id', requireAuth, deleteFighterController);

export default router;