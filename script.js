// ==========================
// SECRET STARS POPUP
// ==========================
const stars = document.querySelectorAll(".star");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

stars.forEach(star => {
  star.addEventListener("click", () => {
    popupText.textContent = star.dataset.msg;
    popup.classList.remove("hidden");
  });
});

function closePopup() {
  popup.classList.add("hidden");
}


// ==========================
// YES / NO BUTTONS
// ==========================
function goYes() {
  // Redirect to the next page
  window.location.href = "why-you.html";
}

function goNo() {
  // Show kitty chaos popup
  document.getElementById("kitty-popup").classList.remove("hidden");
}

function closeKitty() {
  document.getElementById("kitty-popup").classList.add("hidden");
}


// ==========================
// OPTIONAL: Floating stars animation
// ==========================
const floatingStars = document.querySelectorAll(".floating-star");

floatingStars.forEach(star => {
  let x = Math.random() * window.innerWidth;
  let y = Math.random() * window.innerHeight;
  star.style.left = x + "px";
  star.style.top = y + "px";

  const moveStar = () => {
    y -= 0.2; // speed
    if (y < -10) y = window.innerHeight + 10;
    star.style.top = y + "px";
    requestAnimationFrame(moveStar);
  };
  moveStar();
});