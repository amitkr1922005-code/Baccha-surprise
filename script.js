setInterval(() => {
  let heart = document.createElement("div");
  heart.innerHTML = ["❤️", "💖", "💕", "💗", "✨"][Math.floor(Math.random() * 5)];
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 90 + "vw";
  heart.style.bottom = "0";
  heart.style.fontSize = "30px";
  heart.style.zIndex = "99999";
  heart.style.animation = "floatUp 5s linear";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}, 300);