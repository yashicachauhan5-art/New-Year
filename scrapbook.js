const pages = document.querySelectorAll('.photo-page, .text-page, .end-page');
let currentPage = 0;

// Page turn sound
const pageSound = new Audio('page-flip.mp3');

// Show the first page initially
pages[currentPage].classList.add('active');

// Next page function
function nextPage() {
    if(currentPage < pages.length - 1){
        pages[currentPage].classList.remove('active');
        currentPage++;
        pages[currentPage].classList.add('active');
        pageSound.play(); // Play sound
    }
}

// Previous page function
function prevPage() {
    if(currentPage > 0){
        pages[currentPage].classList.remove('active');
        currentPage--;
        pages[currentPage].classList.add('active');
        pageSound.play(); // Play sound
    }
}

// Swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

function handleGesture() {
    if(touchEndX < touchStartX - 50) nextPage();
    if(touchEndX > touchStartX + 50) prevPage();
}

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleGesture();
});

// Optional: Keyboard support
document.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') nextPage();
    if(e.key === 'ArrowLeft') prevPage();
});