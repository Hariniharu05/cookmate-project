document.addEventListener("DOMContentLoaded", () => {
  fetch("http://localhost:5000/recipes")   // ✅ correct route
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((recipes) => {
      console.log(recipes);
      const container = document.getElementById("recipe-list");

      if (!container) {

        console.error("recipe-list div not found");
        return;
      }

      container.innerHTML = "";

      recipes.forEach((recipe) => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
          <h3>${recipe.title}</h3>
          <button>View Recipe</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
          showRecipe(recipe);
        });

        container.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("Error loading recipes:", error);
    });
});


function showRecipe(recipe) {
  document.getElementById("recipeTitle").innerText = recipe.title;

  let stepHTML = "";

  if (Array.isArray(recipe.instructions)) {
    recipe.instructions.forEach(step => {
      stepHTML += <li>${step}</li>;
    });
  } else {
    stepHTML += <li>${recipe.instructions}</li>;
  }

  document.getElementById("recipeSteps").innerHTML = stepHTML;
  document.getElementById("recipeBox").style.display = "block";
}