h2 = document.querySelector("h2");

function changecolor(color, delay, nextColorchange) {
  setTimeout(() => {
    h2.style.color = color;
    if (nextColorchange) nextColorchange();
    nextColorchange();
  }, delay);
}

changecolor("red", 1000, () => {
  changecolor("pink", 1000, () => {
    changecolor("green", 1000, () => {
      changecolor("blue", 1000);
    });
  });
});

// callback nesting
// this is really hard to understand so take your time and revise and practice it by yourself !
