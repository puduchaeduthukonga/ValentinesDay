const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const popup = document.getElementById("videoPopup");
const video = document.getElementById("loveVideo");

// For computer (mouse hover)
noBtn.addEventListener("mouseover", moveButton);

// For mobile (finger touch)
noBtn.addEventListener("touchstart", moveButton);

function moveButton() {
    noBtn.style.position = "absolute";

    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 120);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

// YES button opens video
yesBtn.addEventListener("click", () => {
    popup.classList.remove("hidden");
    video.play();
});

