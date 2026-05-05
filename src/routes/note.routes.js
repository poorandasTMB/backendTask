const express = require("express");
const router = express.Router();
const noteController = require("../controllers/note.controller");

/**
 * @swagger
 * tags:
 *   name: Notes
 *   description: Notes API
 */

/**
 * @swagger
 * /notes:
 *   post:
 *     summary: Create note
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: My Note
 *               content:
 *                 type: string
 *                 example: This is a note
 *     responses:
 *       201:
 *         description: Note created
 */
router.post("/", noteController.createNote);

/**
 * @swagger
 * /notes:
 *   get:
 *     summary: Get all notes
 *     tags: [Notes]
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", noteController.getNotes);

/**
 * @swagger
 * /notes/{id}:
 *   delete:
 *     summary: Delete a note
 *     tags: [Notes]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID of the note to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *       404:
 *         description: Note not found
 */
router.delete("/:id", noteController.deleteNote);

module.exports = router;