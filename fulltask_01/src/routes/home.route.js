import express from 'express';
import homeController from '../controllers/home.controller.js';

const router = express.Router();

/**
 * Routes cho Web UI (Views)
 */

// GET / - Homepage
router.get('/', homeController.getHomePage);

// GET /about - About page
router.get('/about', homeController.getAboutPage);

// GET /crud - Form tạo user
router.get('/crud', homeController.getCRUD);

// POST /post-crud - Submit form tạo user
router.post('/post-crud', homeController.postCRUD);

// GET /get-crud - Xem tất cả users
router.get('/get-crud', homeController.getFindAllCrud);

// GET /edit-crud?id=xxx - Form edit user
router.get('/edit-crud', homeController.getEditCRUD);

// POST /put-crud - Submit form edit user
router.post('/put-crud', homeController.putCRUD);

// GET /delete-crud?id=xxx - Xóa user
router.get('/delete-crud', homeController.deleteCRUD);

export default router;
