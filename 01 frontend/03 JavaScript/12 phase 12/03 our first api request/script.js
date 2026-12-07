let url = "https:/catfact.ninja/fact";
//  that is some thing we call the api call
fetch(url)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log("data1 = ", data.fact);
    return fetch(url);
  })
  .then((response) => {
    return response.json();
  })
  .then((data2) => {
    console.log("data2 =", data2.fact);
  })
  .catch((err) => {
    console.log("Error - ", err);
  });
console.log(" Well now this is the time for some random cat facts guy's   : ");
