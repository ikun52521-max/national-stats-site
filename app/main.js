// Boot for the Aldoria statistics site: wire up the navigation, render
// the route from the URL hash, and set the footer year.
import { initNav } from "./views.js";
import { META } from "./data.js";

document.getElementById("year").textContent = String(new Date().getFullYear());
document.getElementById("updated").textContent = META.updated;
initNav();
