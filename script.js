const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const popup = document.getElementById("videoPopup");
const video = document.getElementById("loveVideo");

noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * 80 + "%";
    noBtn.style.top = Math.random() * 70 + "%";
});

yesBtn.addEventListener("click", () => {
    popup.classList.remove("hidden");
    video.play();   // plays without controls
});
