// Customer Review Slider

const reviews = document.querySelectorAll(".review");
let currentReview = 0;

function showReview(index) {
    reviews.forEach(review => {
        review.classList.remove("active");
    });

    reviews[index].classList.add("active");
}

setInterval(() => {
    currentReview++;

    if (currentReview >= reviews.length) {
        currentReview = 0;
    }

    showReview(currentReview);

}, 3000);


// Smooth Scroll for Customize Button

const customizeBtn = document.querySelector(".btn");

if (customizeBtn) {
    customizeBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const shopSection = document.querySelector("#shop");

        if (shopSection) {
            shopSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}


// Scroll Animation

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });
});const reviews = document.querySelectorAll(".review");
let current = 0;

if(reviews.length > 0){

    setInterval(() => {

        reviews[current].classList.remove("active");

        current++;

        if(current >= reviews.length){
            current = 0;
        }

        reviews[current].classList.add("active");

    }, 3000);
}