// Main JS for Malik Tailoring

document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.8rem 0';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.padding = '1.5rem 0';
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });

    // Star Rating Logic
    const starContainer = document.getElementById('starRating');
    const stars = starContainer.querySelectorAll('i');
    const ratingInput = document.getElementById('selectedRating');

    stars.forEach(star => {
        star.addEventListener('mouseover', () => {
            const rating = star.getAttribute('data-rating');
            highlightStars(rating);
        });

        star.addEventListener('mouseout', () => {
            highlightStars(ratingInput.value);
        });

        star.addEventListener('click', () => {
            const rating = star.getAttribute('data-rating');
            ratingInput.value = rating;
            highlightStars(rating);
            // Change icons to solid for selected
            updateStarIcons(rating);
        });
    });

    function highlightStars(rating) {
        stars.forEach(s => {
            const sRating = s.getAttribute('data-rating');
            if (sRating <= rating) {
                s.style.color = '#FFD700';
            } else {
                s.style.color = '#ccc';
            }
        });
    }

    function updateStarIcons(rating) {
        stars.forEach(s => {
            const sRating = s.getAttribute('data-rating');
            if (sRating <= rating) {
                s.classList.remove('far');
                s.classList.add('fas');
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
    }

    // Review Form Submission
    const reviewForm = document.getElementById('reviewForm');
    const reviewsContainer = document.getElementById('reviewsContainer');

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('reviewerName').value;
        const comment = document.getElementById('reviewComment').value;
        const rating = ratingInput.value;

        if (rating === "0") {
            alert("Please select a star rating!");
            return;
        }

        // Create new review element
        const reviewCard = document.createElement('div');
        reviewCard.className = 'review-card';

        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHtml += '<i class="fas fa-star"></i>';
            } else {
                starsHtml += '<i class="far fa-star"></i>';
            }
        }

        reviewCard.innerHTML = `
            <div class="stars">${starsHtml}</div>
            <p class="review-text">"${comment}"</p>
            <h4 class="customer-name">- ${name}</h4>
        `;

        // Add to container
        reviewsContainer.prepend(reviewCard);

        // Reset form
        reviewForm.reset();
        ratingInput.value = "0";
        updateStarIcons(0);
        highlightStars(0);

        alert("Thank you for your review!");
    });
});
