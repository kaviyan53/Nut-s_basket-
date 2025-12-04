import express from 'express';
import fitnessController from '../controllers/fitnessController.js';

const router = express.Router();

// Profile routes
router.post('/profile', fitnessController.createOrUpdateProfile);
router.get('/profile/:userId', fitnessController.getProfile);

// Plan generation routes
router.post('/generate-plan', fitnessController.generateFullPlan);
router.post('/daily-plan', fitnessController.getDailyPlan);

// Dry fruit recommendation routes
router.post('/dry-fruits', fitnessController.getDryFruitRecommendations);
router.post('/custom-mix', fitnessController.createCustomMix);

// Progress tracking routes
router.get('/progress/:userId', fitnessController.getProgress);
router.post('/progress/update', fitnessController.updateProgress);

export default router;

