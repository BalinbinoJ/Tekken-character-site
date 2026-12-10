import { BrowserRouter as Router } from 'react-router-dom';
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

const router = (
  <Routes>
    <Route path="/" element={<getAllFightersController />} />
    <Route path="/:id" element={<getFighterByIdController />} />
    <Route path="/fighting-style/:fightingStyle" element={<getFightersByFightingStyleController />} />
    <Route path="/country/:country" element={<getFightersByCountryController />} />
    <Route path="/country/:country/fighting-style/:fightingStyle" element={<getFightersByFightingStyleAndCountryController />} />
    <Route path="/:id" element={<updateFighterController />} />
    <Route path="/:id" element={<deleteFighterController />} />
  </Routes>
);

export default router;