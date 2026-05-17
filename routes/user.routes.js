const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  getProfile,
  updateProfile
} = require("../controllers/user.controller");


/**
 * @swagger
 * /api/user/profile:
 *   get:
 *     summary: Get User Profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 */
router.get("/profile", protect, getProfile);



/**
 * @swagger
 * /api/user/profile:
 *   put:
 *     summary: Update User Profile
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               qualification:
 *                 type: string
 *               yoe:
 *                 type: number
 *               employment:
 *                 type: string
 *               subjects:
 *                 type: array
 *                 items:
 *                   type: string
 *               password:
 *                 type: string
 *               dob:
 *                 type: string
 *               mobNumber:
 *                 type: number
 *               gender:
 *                 type: string
 *               city:
 *                 type: string
 *               pincode:
 *                 type: number
 *               bio:
 *                 type: string
 *
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.put("/profile", protect, updateProfile);

module.exports = router;