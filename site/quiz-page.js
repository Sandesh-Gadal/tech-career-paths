import { renderQuiz } from "./quiz.js";

const data = JSON.parse(document.getElementById("graph-data").textContent);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
renderQuiz(document.getElementById("quiz"), { paths: data.paths, esc });
