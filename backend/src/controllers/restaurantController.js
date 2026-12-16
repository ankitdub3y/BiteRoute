import Restaurant from "../models/Restaurant.js";

// Helper: Escape special regex characters
const escapeRegex = (value) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Helper: Check duplicate restaurant
const findDuplicateRestaurant = async (name, address, excludeId = null) => {
    const query = {
        name: {
            $regex: `^${escapeRegex(name.trim())}$`,
            $options: "i"
        },
        address: {
            $regex: `^${escapeRegex(address.trim())}$`,
            $options: "i"
        }
    };

    if (excludeId) {
        query._id = { $ne: excludeId };
    }

    return await Restaurant.findOne(query);
};

// CREATE RESTAURANT
export const createRestaurant = async (req, res) => {
    try {
        const { name, address } = req.body;

        if (!name?.trim() || !address?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Restaurant name and address are required."
            });
        }

        const duplicate = await findDuplicateRestaurant(name, address);

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Restaurant already exists at this address."
            });
        }

        const restaurant = await Restaurant.create(req.body);

        res.status(201).json({
            success: true,
            message: "Restaurant created successfully",
            data: restaurant
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL RESTAURANTS
export const getAllRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find();

        res.status(200).json({
            success: true,
            count: restaurants.length,
            data: restaurants
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE RESTAURANT
export const getRestaurantById = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found"
            });
        }

        res.status(200).json({
            success: true,
            data: restaurant
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE RESTAURANT
export const updateRestaurant = async (req, res) => {
    try {
        const existingRestaurant = await Restaurant.findById(req.params.id);

        if (!existingRestaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found"
            });
        }

        const updatedName = req.body.name ?? existingRestaurant.name;
        const updatedAddress = req.body.address ?? existingRestaurant.address;

        const duplicate = await findDuplicateRestaurant(
            updatedName,
            updatedAddress,
            req.params.id
        );

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Another restaurant already exists at this address."
            });
        }

        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Restaurant updated successfully",
            data: restaurant
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE RESTAURANT
export const deleteRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                success: false,
                message: "Restaurant not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Restaurant deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};