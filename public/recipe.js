window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    console.log("Recipe ID missing");
    return;
  }

  fetch("http://localhost:5000/api/recipes/" + id)
    .then(function (res) {
      return res.json();
    })
    .then(function (recipe) {
      // title
      document.getElementById("title").innerText = recipe.name;

      // image
      document.getElementById("image").setAttribute("src", recipe.image);

      // youtube
      document.getElementById("video").setAttribute("src", recipe.youtube);

      // steps
      const stepsUl = document.getElementById("steps");
      stepsUl.innerHTML = "";

      for (let i = 0; i < recipe.steps.length; i++) {
        const li = document.createElement("li");
        li.innerText = recipe.steps[i];
        stepsUl.appendChild(li);
      }
    })
    .catch(function (err) {
      console.error("Error fetching recipe:", err);
    });
};