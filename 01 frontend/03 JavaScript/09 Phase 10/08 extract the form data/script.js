// const form = document.querySelector("form");

// form.addEventListener("submit", function (event) {
//   // Prevent the page from refreshing when the form is submitted
//   event.preventDefault();

//   // Create a FormData object from the form
//   const formData = new FormData(form);

//   // Convert FormData into a regular JavaScript object for easy viewing
//   const data = Object.fromEntries(formData.entries());

//   console.log("--- Form Submitted Data ---");
//   console.log(data);

//   // Optional: If you prefer to see it in a neat table in the console:
//   // console.table(data);
// });

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page refresh

  // Grab the values from the inputs
  const nameValue = document.getElementById("name").value;
  const emailValue = document.getElementById("email").value;
  const passwordValue = document.getElementById("password").value;
  const phoneValue = document.getElementById("phone").value;
  const messageValue = document.getElementById("message").value;

  console.log("--- Form Submitted Data ---");
  console.log("Name:", nameValue);
  console.log("Email:", emailValue);
  console.log("Password:", passwordValue);
  console.log("Phone:", phoneValue);
  console.log("Message:", messageValue);
});
