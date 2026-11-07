import express from "express";
import { getCategories } from "../controllers/getCategory";
import { searchCategory } from "./searchCategory";

const categoryRoute = express.Router();

// Get all categories
categoryRoute.get("/", getCategories);

// Search categories by name
categoryRoute.get("/search", async (req, res) => {

    try {

        const key = req.query.name;

        if (typeof key !== "string" || !key.trim()) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const categories = await searchCategory(key);

        return res.status(200).json(categories);

    } catch (error) {

        console.error("Category search error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });

    }

});

export default categoryRoute;