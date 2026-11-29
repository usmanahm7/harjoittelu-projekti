"use strict";

const jokeForm = document.querySelector("#joke-form");
const results = document.querySelector("#results");

jokeForm.addEventListener("submit", async function (evt) {
  evt.preventDefault();
  const valueFromInput = document.querySelector("#query").value;

  try {
    const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${valueFromInput}`);
    const jsonData = await response.json();

    results.innerHTML = "";

    for (let i = 0; i < jsonData.result.length; i++) {
      const article = document.createElement("article");
      const p = document.createElement("p");
      p.innerText = jsonData.result[i].value;

      article.appendChild(p);
      results.appendChild(article);
    }
  } catch (error) {
    console.log(error.message);
  }
});