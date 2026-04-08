const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.getElementById("card");
const question = document.getElementById("question");
const gif = document.getElementById("gif");
const heartsContainer = document.getElementById("hearts");

/* NO يتحرك غير كي تقرب */
noBtn.addEventListener("mouseenter", () => {

  const moveDistance = 100; // ≈ 3cm

  let currentLeft = noBtn.offsetLeft;
  let currentTop = noBtn.offsetTop;

  // اختيار اتجاه صغير (يمين/يسار/فوق/تحت)
  const directions = [
    {x: moveDistance, y: 0},
    {x: -moveDistance, y: 0},
    {x: 0, y: moveDistance},
    {x: 0, y: -moveDistance}
  ];

  const randomDir = directions[Math.floor(Math.random() * directions.length)];

  let newX = currentLeft + randomDir.x;
  let newY = currentTop + randomDir.y;

  /* نخليه داخل الكادر */
  const maxX = card.clientWidth - noBtn.offsetWidth;
  const maxY = card.clientHeight - noBtn.offsetHeight;

  newX = Math.max(0, Math.min(newX, maxX));
  newY = Math.max(0, Math.min(newY, maxY));

  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
});

/* YES */
yesBtn.addEventListener("click", () => {
  question.innerHTML = "I knew it 😍!";
  gif.src = "Happy-Love-Quotes-13.jpg";

  for (let i = 0; i < 20; i++) createHeart();
});

/* hearts */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * card.clientWidth + "px";
  heart.style.top = Math.random() * card.clientHeight + "px";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 2000);
}