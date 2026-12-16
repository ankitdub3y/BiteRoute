import express from "express";

import {
    createMenuItem,
    getAllMenuItems,
    getMenuItemById,
    updateMenuItem,
    deleteMenuItem
} from "../controllers/menuController.js";

const router = express.Router();

// CREATE
router.post("/", createMenuItem);

// READ ALL
router.get("/", getAllMenuItems);

// READ SINGLE
router.get("/:id", getMenuItemById);

// UPDATE
router.put("/:id", updateMenuItem);

// DELETE
router.delete("/:id", deleteMenuItem);

export default router;