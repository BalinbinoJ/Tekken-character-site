import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {
  getCurrentUserController,
  loginController,
  logoutController,
  signupController
} from '../controllers/auth.js';

const router = (
  <Routes>
    <Route path="/signup" element={<signupController />} />
    <Route path="/login" element={<loginController />} />
    <Route path="/logout" element={<logoutController />} />
    <Route path="/me" element={<getCurrentUserController />} />
  </Routes>
);

export default router;