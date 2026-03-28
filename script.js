let totalCalories = 0;
let totalProtein = 0;
let eatenMeals = {}; // track clicked meals

const targetCalories = 2800;
const targetProtein = 80;

const mealsData = {
  morning: {
    calories: 150,
    protein: 4,
    items: [
      "Warm water",
      "2–3 biscuits OR handful peanuts"
    ]
  },

  breakfast: {
    calories: 480,
    protein: 20,
    items: [
      "3 bread slices",
      "Peanut butter (2 tbsp)",
      "1 egg",
      "👉 Veg: Peanut butter sandwich + milk"
    ]
  },

  midmorning: {
    calories: 180,
    protein: 9,
    items: [
      "Sprouts chaat OR curd",
      "OR roasted chana"
    ]
  },

  lunch: {
    calories: 750,
    protein: 20,
    items: [
      "Rice",
      "2–3 rotis",
      "Dal",
      "Sabzi",
      "1 spoon ghee"
    ]
  },

  preworkout: {
    calories: 180,
    protein: 3,
    items: [
      "Banana OR biscuits",
      "OR boiled potato",
      "⚠️ Never go empty"
    ]
  },

  postworkout: {
    calories: 400,
    protein: 14,
    items: [
      "Milk",
      "Oats",
      "Honey",
      "Optional: Banana"
    ]
  },

  dinner: {
    calories: 550,
    protein: 22,
    items: [
      "2–3 rotis OR rice",
      "Dal / eggs / paneer",
      "Sabzi"
    ]
  },

  sleep: {
    calories: 150,
    protein: 8,
    items: [
      "Warm turmeric milk"
    ]
  }
};

function saveData() {
  const data = {
    calories: totalCalories,
    protein: totalProtein,
    meals: eatenMeals,
    date: new Date().toDateString()
  };

  localStorage.setItem("mealTracker", JSON.stringify(data));
}

function loadSavedData() {
  const saved = JSON.parse(localStorage.getItem("mealTracker"));

  if (!saved) return;

  const today = new Date().toDateString();

  // 🔄 DAILY RESET CHECK
  if (saved.date !== today) {
    localStorage.removeItem("mealTracker");
    return;
  }

  // ✅ RESTORE DATA
  totalCalories = saved.calories;
  totalProtein = saved.protein;
  eatenMeals = saved.meals || {};

  document.getElementById("calories").innerText = totalCalories;
  document.getElementById("protein").innerText = totalProtein;

  updateBars();

  // ✅ RESTORE COMPLETED MEALS UI
  for (let meal in eatenMeals) {
    if (eatenMeals[meal]) {
      const button = document.querySelector(`button[onclick*="${meal}"]`);
      if (button) {
        button.innerText = "✅ Done";
        button.style.background = "gray";
        button.parentElement.classList.add("completed");
      }
    }
  }
}

function addMeal(meal, button) {

  if (eatenMeals[meal]) {
    alert("Already added!");
    return;
  }

  eatenMeals[meal] = true;

  totalCalories += mealsData[meal].calories;
  totalProtein += mealsData[meal].protein;

  document.getElementById("calories").innerText = totalCalories;
  document.getElementById("protein").innerText = totalProtein;

  // UI updates
  button.innerText = "✅ Done";
  button.style.background = "gray";
  button.parentElement.classList.add("completed");

  updateBars();
  checkProtein();

  // 💾 SAVE DATA
  saveData();
}

function updateBars() {
  let caloriePercent = (totalCalories / targetCalories) * 100;
  let proteinPercent = (totalProtein / targetProtein) * 100;

  document.getElementById("calorie-bar").style.width = caloriePercent + "%";
  document.getElementById("protein-bar").style.width = proteinPercent + "%";
}

function checkProtein() {
  if (totalProtein < 70) {
    console.log("⚠️ Eat more protein! Try eggs, paneer, or milk.");
  }
}

function loadMeals() {
  for (let meal in mealsData) {
    let list = document.getElementById("list-" + meal);

    mealsData[meal].items.forEach(item => {
      let li = document.createElement("li");
      li.innerText = item;
      list.appendChild(li);
    });
  }
}

loadMeals();       // show food items
loadSavedData();   // restore progress;