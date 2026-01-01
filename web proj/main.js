
// const recipes = [
//     {
//         title: "Creamy Spaghetti Carbonara",
//         img: "",
//         rating: "⭐ 4.8 (234 reviews)",
//         prep: "15 min",
//         cook: "20 min",
//         servings: 4,
//         ingredients: ["400g spaghetti pasta", "4 eggs", "100g pancetta", "Parmesan cheese"]
//     },
//     {
//         title: "Mediterranean Chicken Salad",
//         img: "https://via.placeholder.com/400x250?text=Chicken+Salad",
//         rating: "⭐ 4.7 (195 reviews)",
//         prep: "10 min",
//         cook: "0 min",
//         servings: 2,
//         ingredients: ["2 chicken breasts", "Lettuce", "Tomatoes", "Olives", "Feta cheese"]
//     },
//     {
//         title: "Veggie Stir Fry",
//         img: "https://via.placeholder.com/400x250?text=Veggie+Stir+Fry",
//         rating: "⭐ 4.9 (310 reviews)",
//         prep: "12 min",
//         cook: "15 min",
//         servings: 3,
//         ingredients: ["Broccoli", "Carrots", "Bell peppers", "Soy sauce", "Rice"]
//     }
// ];

// function tryAnother() {
//     const random = recipes[Math.floor(Math.random() * recipes.length)];
//     document.getElementById("recipeImg").src = random.img;
//     document.getElementById("recipeTitle").innerText = random.title;
//     document.querySelector(".rating").innerText = random.rating;
//     document.getElementById("prepTime").innerText = random.prep;
//     document.getElementById("cookTime").innerText = random.cook;
//     document.getElementById("servings").innerText = random.servings;

//     const ingredientList = document.getElementById("ingredientList");
//     ingredientList.innerHTML = "";
//     random.ingredients.forEach(item => {
//         const li = document.createElement("li");
//         li.innerText = item;
//         ingredientList.appendChild(li);
//     });
// }
// const recipes = [
//     {
//         title: "Creamy Spaghetti Carbonara",
//         img: "carbo.jpg",
//         rating: "⭐ 4.8",
//         prep: "15 min",
//         cook: "20 min",
//         servings: 4,
//         ingredients: [
//             "400g spaghetti",
//             "4 eggs",
//             "Pancetta",
//             "Parmesan cheese"
//         ]
//     },
//     {
//         title: "Mediterranean Chicken Salad",
//         img: "salad.webp",
//         rating: "⭐ 4.7",
//         prep: "10 min",
//         cook: "0 min",
//         servings: 2,
//         ingredients: [
//             "Chicken breast",
//             "Lettuce",
//             "Tomatoes",
//             "Olives",
//             "Feta cheese"
//         ]
//     },
//     {
//         title: "Veggie Stir Fry",
//         img: "vegg.webp",
//         rating: "⭐ 4.9",
//         prep: "12 min",
//         cook: "15 min",
//         servings: 3,
//         ingredients: [
//             "Broccoli",
//             "Carrots",
//             "Bell peppers",
//             "Soy sauce",
//             "Rice"
//         ]
//     }
// ];

// function tryAnother() {
//     const recipe = recipes[Math.floor(Math.random() * recipes.length)];

//     document.getElementById("recipeImg").src = recipe.img;
//     document.getElementById("recipeTitle").innerText = recipe.title;
//     document.getElementById("rating").innerText = recipe.rating;
//     document.getElementById("prepTime").innerText = recipe.prep;
//     document.getElementById("cookTime").innerText = recipe.cook;
//     document.getElementById("servings").innerText = recipe.servings;

//     const list = document.getElementById("ingredientList");
//     list.innerHTML = "";

//     recipe.ingredients.forEach(item => {
//         const li = document.createElement("li");
//         li.innerText = item;
//         list.appendChild(li);
//     });
// }
const recipes = [
  {
    title: "Creamy Spaghetti Carbonara",
    img: "carbo.jpg",
    rating: "⭐ 4.8",
    prep: "15 min",
    cook: "20 min",
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "4 eggs",
      "Pancetta",
      "Parmesan cheese"
    ]
  },
  {
    title: "Mediterranean Chicken Salad",
    img: "salad.webp",
    rating: "⭐ 4.7",
    prep: "10 min",
    cook: "0 min",
    servings: 2,
    ingredients: [
      "Chicken breast",
      "Lettuce",
      "Tomatoes",
      "Olives",
      "Feta cheese"
    ]
  },
  {
    title: "Veggie Stir Fry",
    img: "vegg.webp",
    rating: "⭐ 4.9",
    prep: "12 min",
    cook: "15 min",
    servings: 3,
    ingredients: [
      "Broccoli",
      "Carrots",
      "Bell peppers",
      "Soy sauce",
      "Rice"
    ]
  } ,
   {
    title: "Garlic & Herb Roasted Shrimp ",
    img: "th77.jpg",
    rating: "⭐ 5",
    prep: "25 min",
    cook: "40 min",
    servings: 2,
    ingredients: [
      "1/4 pound (1 stick) unsalted butter",
      "2 tablespoons good olive oil",
      "2 tablespoons minced garlic (6 cloves)",
      "2 large lemons",
      "2 pounds of shrimp"
    ]
  },
   {
    title: "tuna pasta bake recipe",
    img: "OIP887.jpg",
    rating: "⭐ 3.5",
    prep: "15 min",
    cook: "32 min",
    servings: 5,
    ingredients: [
      "pasta",
      "2 tuna cans",
      "cheese sause",
      "sweet corn",
      "sundried tomatos"
    ]
  }
];

function tryAnother() {
  const recipe = recipes[Math.floor(Math.random() * recipes.length)];

  document.getElementById("recipeImg").src = recipe.img;
//   document.getElementsByClassName("recipe-01").style = recipe.img;
  document.getElementById("recipeTitle").innerText = recipe.title;
  document.getElementById("rating").innerText = recipe.rating;
  document.getElementById("prepTime").innerText = recipe.prep;
  document.getElementById("cookTime").innerText = recipe.cook;
  document.getElementById("servings").innerText = recipe.servings;

  const list = document.getElementById("ingredientList");
  list.innerHTML = "";

 recipe.ingredients.forEach(function(item) {
  const li = document.createElement("li");
  li.innerText = item;
  list.appendChild(li);
});
}