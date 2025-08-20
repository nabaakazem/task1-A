const adviceContainer = document.getElementById("adviceText");
const btn = document.getElementById("adviceBtn");

const url = "https://api.adviceslip.com/advice";

function getAdvice() {
    fetch(url)
      .then(res => res.json())
      .then(data => {
          adviceContainer.textContent = `"${data.slip.advice}"`;
      })
      .catch(err => {
          adviceContainer.textContent = "Oops! Something went wrong.";
          console.error(err);
      });
}


btn.addEventListener("click", getAdvice);
