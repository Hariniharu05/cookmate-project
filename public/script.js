// ===============================
// ✅ Display Recipe Function
// ===============================

function displayRecipe(recipe, manualSteps) {
    const recipeDetailsDiv = document.getElementById('recipe-details');
    if (!recipeDetailsDiv) return;

    const ingredientsHTML = recipe.ingredients && recipe.ingredients.length > 0
        ? recipe.ingredients.map(item => <li>${item}</li>).join('')
        : '<li>No ingredients found</li>';

    const timeDisplay = recipe.time ? recipe.time : "30 mins";

    recipeDetailsDiv.innerHTML = `
        <div class="card">
            <img src="${recipe.image}" alt="${recipe.name}" style="width:100%;border-radius:10px;">
            <h2>${recipe.name}</h2>
            <p><strong>Serves:</strong> ${recipe.yield || 1}</p>

            <h3>Ingredients</h3>
            <ul>${ingredientsHTML}</ul>

            <h3>Cooking Steps</h3>
            <p style="white-space: pre-line;">${manualSteps?.steps || "No steps available"}</p>

            <p><strong>Preparation Time:</strong> ${timeDisplay}</p>

            <hr>

            <!-- ⭐ Rating Section -->
            <h3>Rate this Dish</h3>
            <div class="rating" id="rating-section">
                <span onclick="rateDish(1)">★</span>
                <span onclick="rateDish(2)">★</span>
                <span onclick="rateDish(3)">★</span>
                <span onclick="rateDish(4)">★</span>
                <span onclick="rateDish(5)">★</span>
            </div>

            <br>

            <!-- ❤️ Favorite Button -->
            <button onclick="addToFavorite('${recipe.name}')" class="fav-btn">
                ❤️ Add to Favorites
            </button>
        </div>
    `;

    loadSavedRating(recipe.name);
}


// ===============================
// ⭐ Rating Function
// ===============================

function rateDish(stars) {
    const recipeName = document.querySelector(".card h2")?.innerText;
    if (!recipeName) return;

    localStorage.setItem(recipeName + "_rating", stars);
    updateStars(stars);

    showMessage("⭐ You rated this dish " + stars + " star(s)!");
}


// Highlight stars
function updateStars(stars) {
    const starElements = document.querySelectorAll("#rating-section span");
    starElements.forEach((star, index) => {
        if (index < stars) {
            star.style.color = "gold";
        } else {
            star.style.color = "gray";
        }
    });
}


// Load saved rating
function loadSavedRating(recipeName) {
    const savedRating = localStorage.getItem(recipeName + "_rating");
    if (savedRating) {
        updateStars(parseInt(savedRating));
    }
}


// ===============================
// ❤️ Favorite Function
// ===============================

function addToFavorite(dishName) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.includes(dishName)) {
        favorites.push(dishName);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        showMessage("❤️ Your dish has been added to favorites!");
    } else {
        showMessage("Already in favorites ❤️");
    }
}


// ===============================
// ✅ Green Top Success Message
// ===============================

function showMessage(text) {

    let msg = document.createElement("div");
    msg.innerText = text;

    msg.style.position = "fixed";
    msg.style.top = "0";
    msg.style.left = "0";
    msg.style.width = "100%";
    msg.style.background = "#28a745";
    msg.style.color = "white";
    msg.style.padding = "15px";
    msg.style.textAlign = "center";
    msg.style.fontWeight = "bold";
    msg.style.zIndex = "9999";
    msg.style.transform = "translateY(-100%)";
    msg.style.transition = "transform 0.5s ease";

    document.body.appendChild(msg);

    setTimeout(() => {
        msg.style.transform = "translateY(0)";
    }, 100);

    setTimeout(() => {
        msg.style.transform = "translateY(-100%)";
        setTimeout(() => msg.remove(), 500);
    }, 2500);
}