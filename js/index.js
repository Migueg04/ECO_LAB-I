const container = document.getElementById("card-container");
const animeBtn = document.getElementById("anime-btn");
const activitiesBtn = document.getElementById("activities-btn");
const catfactsBtn = document.getElementById("cats-btn")
const foodBtn = document.getElementById("food-btn")
const clearBtn = document.getElementById("clear-btn");

import { fetchActivities } from "./activities.js";
import { fetchAnime} from "./anime.js";
import { fetchCatfacts } from "./cats.js";
import { fetchFood } from "./colombianFood.js";

activitiesBtn.addEventListener("click", () => {
    container.innerHTML = ""; 
    fetchActivities();
});

catfactsBtn.addEventListener("click", () => {
    container.innerHTML = ""; 
    fetchCatfacts();
});

animeBtn.addEventListener("click", () => {
    container.innerHTML = ""; 
    fetchAnime();
});

foodBtn.addEventListener("click", () => {
    container.innerHTML = "";
    fetchFood();
})

clearBtn.addEventListener("click", () => {
    container.innerHTML = "";
    container.innerHTML = '<h3>Aqui verás las APIS</h3>';
});
