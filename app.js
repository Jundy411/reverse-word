const inputWord = document.getElementById("input");
const word = document.getElementById("word");
const button = document.querySelector(".button");
const alerts = document.querySelector("#alert");

//button handle
button.addEventListener("click", (e) => {
  e.preventDefault();
  value();
});

//enter handle
inputWord.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    value();
  }
});

function value() {
  let value = inputWord.value;
  if (value === "") {
    Swal.fire("Sorry, Empty form not allowed");
    word.innerText = "your word here";
  } else {
    word.innerText = reverse(value);
    inputWord.value = "";
  }
}

//reverse method
function reverse(word) {
  return word.split("").reverse("").join("");
}

