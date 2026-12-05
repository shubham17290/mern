let form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("you form is submitted");
  console.log("form submitted");
});
