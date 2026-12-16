import express from "express";

import {
    createRestaurant,
    getAllRestaurants,
    getRestaurantById,
    updateRestaurant,
    deleteRestaurant
} from "../controllers/restaurantController.js";

const router = express.Router();

// CREATE
router.post("/", createRestaurant);

// READ ALL
router.get("/", getAllRestaurants);

// READ SINGLE
router.get("/:id", getRestaurantById);

// UPDATE
router.put("/:id", updateRestaurant);

// DELETE
router.delete("/:id", deleteRestaurant);

export default router;