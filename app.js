const inputWord = document.getElementById("input");
const word = document.getElementById("word");
const button = document.querySelector(".button");
const alerts = document.querySelector("#alert");

button.addEventListener("click", (e) => {
  e.preventDefault();
  value();
});
inputWord.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    value();
  }
});

function value() {
  let value = inputWord.value;
  if (value === "") {
    Swal.fire("Sorry, empty not allowed");
    word.innerText = "your word here";
  } else {
    word.innerText = reverse(value);
    inputWord.value = "";
  }
}
function reverse(word) {
  return word.split("").reverse("").join("");
}

