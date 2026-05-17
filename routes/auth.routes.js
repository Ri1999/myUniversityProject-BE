const express = require("express");

const router = express.Router();

const {
  signup,
  login,
  logout
} = require("../controllers/auth.controller");


/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: User Signup
 *     tags: [Auth]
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
 *               email:
 *                 type: string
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
 *               userType:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created
 */
router.post("/signup", signup);



/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User Login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post("/login", login);



/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: User Logout
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Logout successful
 */
router.post("/logout", logout);

module.exports = router;