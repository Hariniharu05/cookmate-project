require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve static files from 'public' directorys

// 🔑 EDAMAM API KEYS
const EDAMAM_APP_ID = "5a0ce1e6";
const EDAMAM_APP_KEY = "d5bf65fec953b1e85bf295791d5b7cc1";


// ===================================
// 🍳 GENERATE COOKING STEPS
// ===================================
app.post("/api/generateSteps", async (req, res) => {

    const { name, ingredients, category } = req.body;

    if (!name || !ingredients || !Array.isArray(ingredients)) {
        return res.status(400).json({
            error: "Dish name and ingredients are required!"
        });
    }

    let steps = "";

    if (category === "breakfast") {
        steps = `
1. Gather all ingredients: ${ingredients.join(", ")}.
2. Wash and cut the ingredients properly.
3. Heat a pan and add a little oil or butter.
4. Add ingredients and cook lightly.
5. Add salt and spices as needed.
6. Cook until soft and aromatic.
7. Serve the ${name} hot as a healthy breakfast.
        `;
    }

    else if (category === "lunch") {
        steps = `
1. Collect all ingredients: ${ingredients.join(", ")}.
2. Prepare and clean ingredients properly.
3. Heat oil in a kadai or cooker.
4. Add spices and sauté well.
5. Add main ingredients and mix thoroughly.
6. Cook until fully done and flavorful.
7. Serve the ${name} hot with rice or chapati.
        `;
    }

    else if (category === "dinner") {
        steps = `
1. Take all ingredients: ${ingredients.join(", ")}.
2. Wash and prepare ingredients.
3. Heat a pan and add minimal oil.
4. Cook ingredients on medium flame.
5. Add seasoning and stir well.
6. Cook until soft and tasty.
7. Serve the ${name} warm for dinner.
        `;
    }

    else if (category === "snacks") {
        steps = `
1. Gather ingredients: ${ingredients.join(", ")}.
2. Prepare or mix ingredients properly.
3. Heat oil for frying or preheat oven.
4. Shape the snack mixture.
5. Fry or bake until golden brown.
6. Remove and drain excess oil.
7. Serve the ${name} hot with chutney or sauce.
        `;
    }

    else {
        steps = `
1. Gather ingredients: ${ingredients.join(", ")}.
2. Prepare ingredients properly.
3. Cook using a suitable method.
4. Add spices and seasoning.
5. Cook until done.
6. Serve the ${name} hot and enjoy.
        `;
    }

    // 🔥 CLEAN FORMAT FIX (removes unwanted spaces + trims)
    steps = steps
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .join("\n");

    res.json({ steps });
});


// =============================
// 🔍 SEARCH RECIPES (EDAMAM)
// =============================
app.get('/api/recipes', async (req, res) => {

    const food = req.query.q;
    if (!food) return res.status(400).json({ error: "Search term required!" });

    try {
        const url = `https://api.edamam.com/api/recipes/v2?type=public&q=${food}&app_id=${EDAMAM_APP_ID}&app_key=${EDAMAM_APP_KEY}`;

        const response = await axios.get(url, {
            headers: { "Edamam-Account-User": "Harini05" }
        });

        const recipes = response.data.hits.map(item => ({
            name: item.recipe.label,
            image: item.recipe.image,
            ingredients: item.recipe.ingredients.map(ing => ({
                text: ing.text,
                food: ing.food
            })),
            yield: item.recipe.yield || 1,
            time: item.recipe.totalTime || 30
        }));

        res.json(recipes);

    } catch (error) {
        console.error("Edamam Error:", error.message);
        res.status(500).json({ error: "API connection error" });
    }
});


// =============================
// 🚀 SERVER START
// =============================
app.listen(5000, () => {
    console.log("✅ Smart Server running on http://localhost:5000");
});