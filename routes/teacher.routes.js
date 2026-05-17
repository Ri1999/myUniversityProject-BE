const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth.middleware");

const {
  getTeachers
} = require("../controllers/teacher.controller");


/**
 * @swagger
 * /api/teachers:
 *   get:
 *     summary: Get All Teachers
 *     tags: [Teachers]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: yoe
 *         schema:
 *           type: number
 *
 *     responses:
 *       200:
 *         description: Teacher list
 */
router.get("/", protect, getTeachers);

module.exports = router;