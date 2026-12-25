"use strict";
const { checkTitle } = require("./src/title-check.js");
const samples = [
  "AI Teddy Bears Are Learning Your Child's Name Now",
  "OpenAI Skydive Replaced Lacy's Team In Two Weeks"
];
for (const title of samples) console.log(title, checkTitle(title));
