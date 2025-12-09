document.getElementById("startBtn").addEventListener("click", function() {
  document.getElementById("startBtn").style.display = "none";
  document.getElementById("cont").style.display = "block";
let basket = document.getElementById("basket");
let scoreCounter = document.getElementById("score");
console.log(scoreCounter);

let x = 45;
let score = 0;

document.body.addEventListener("keydown", function (e) {
  if (e.code == "ArrowRight") {
    if (x < 90) {
      x = x + 1.5;
    }
    basket.style.left = `${x}vw`;
  } else if (e.code == "ArrowLeft") {
    if (x > 0) {
      x = x - 1.5;
    }
    basket.style.left = `${x}vw`;
  }
});

function throwEggs(count) {
  let time = 1000;
  let remaining = count; // track eggs that still need to finish
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const root = document.getElementById("eggRoot");

      const b = document.createElement("div");
      b.classList.add("egg");
      b.innerHTML = `<img src="images/Egg.png" width="150px"/>`;

      b.style.left = Math.random() * 90 + "vw";

      b.style.animation = `fall 3s ease-in -3s infinite`;
      root.append(b);

      let caught = false;
      const fallDuration = 3000;
      let canCatch = false;

      setTimeout(() => {
        canCatch = true;
      }, fallDuration - 150);

      const collisionCheck = setInterval(() => {
        if (!canCatch) return;
        const eggLeft = parseFloat(b.style.left);
        const basketLeft = parseFloat(basket.style.left);
        const basketWidth = 10;

        if (eggLeft >= basketLeft - 10 && eggLeft <= basketLeft + basketWidth) {
          caught = true;
          clearInterval(collisionCheck);
          score++;
          scoreCounter.innerText = score;
          b.remove();
          remaining--;
          if (remaining === 0) {
            setTimeout(() => {
              alert(`Game over! You scored ${score} point`);
            }, 2000);
          }
        }
      }, 50);

      setTimeout(() => {
        clearInterval(collisionCheck);
        if (!caught) {
          b.style.animation = "none";
          b.style.top = 70 + "vh";
          b.querySelector("img").src = "images/Broken Egg.png";
          setTimeout(() => {
            b.remove();
            remaining--;
            if (remaining === 0) {
              setTimeout(() => {
                alert(`Game over! You scored ${score} point`);
              }, 2000);
            }
          }, 2000);
        }
      }, fallDuration);
    }, time);
    time += 2000;
  }
}

throwEggs(20);
});