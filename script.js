// ==========================
// Card Reveal on Scroll
// ==========================
// FIX: was observing ".ace" (the flip-card faces), which conflicted
// with the flip transform on ".flip-card-inner". Reveal now targets
// ".flip-card" (the outer wrapper) instead.

const flipCards = document.querySelectorAll(".flip-card");

const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

flipCards.forEach(card => io.observe(card));


// ==========================
// Flip Card
// ==========================

const cards = document.querySelectorAll(".flip-card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        // Ek hi card open rahe
        cards.forEach(other => {
            if (other !== card) {
                other.classList.remove("active");
            }
        });

        // Current card flip
        card.classList.toggle("active");

    });

});