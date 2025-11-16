// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
let current = 0;

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.remove('active');
        if (i === index) t.classList.add('active');
    });
}

setInterval(() => {
    current = (current + 1) % testimonials.length;
    showTestimonial(current);
}, 5000);

// Form Submission with Success Message
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('successMessage');

form.addEventListener('submit', function(e) {
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        successMsg.style.display = 'block';
        form.reset();
        submitBtn.textContent = 'Send Message – We\'ll Call in 5 Mins';
        submitBtn.disabled = false;
    }, 800);
});


// Get the button
const backToTopBtn = document.getElementById("backToTopBtn");

// Show button when scrolled down 100px
window.onscroll = function() {
if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTopBtn.style.display = "flex";
} else {
    backToTopBtn.style.display = "none";
}
};

// When clicked, scroll smoothly to the top
backToTopBtn.addEventListener("click", () => {
window.scrollTo({ top: 0, behavior: "smooth" });
});
