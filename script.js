document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        const label = mobileMenuBtn.querySelector('.menu-label');
        const icon = mobileMenuBtn.querySelector('i');
        const setOpen = (open) => {
            navLinks.classList.toggle('is-open', open);
            mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            mobileMenuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            if (label) label.textContent = open ? 'Close' : 'Menu';
            if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        };
        mobileMenuBtn.addEventListener('click', () => setOpen(!navLinks.classList.contains('is-open')));
        navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    }

    // --- Instant Quote Engine ---
    const bedroomsSelect = document.getElementById('bedrooms');
    const bathroomsSelect = document.getElementById('bathrooms');
    const sqftInput = document.getElementById('sqft');
    const militaryDiscountCheckbox = document.getElementById('military-discount');
    const serviceTypeSelect = document.getElementById('service-type');
    const priceTarget = document.getElementById('price-target');

    // Base market pricing based on square footage
    const pricingMatrix = {
        routine: { base: 70, perSqft: 0.10 },
        deep: { base: 100, perSqft: 0.18 },
        airbnb: { base: 90, perSqft: 0.15 }
    };

    function calculateEstimate() {
        const sqftVal = parseInt(sqftInput.value);
        const typeVal = serviceTypeSelect.value;
        const bedsVal = bedroomsSelect.value;
        const bathsVal = bathroomsSelect.value;

        // Handle Hourly Service
        if (typeVal === 'hourly') {
            let estimate = 165; // $55 * 3 hr minimum
            if (militaryDiscountCheckbox.checked) estimate *= 0.9;

            priceTarget.textContent = `$${estimate.toFixed(0)}+ (3hr min)`;
            priceTarget.style.color = 'var(--clr-taupe-dark)';

            priceTarget.style.transform = 'scale(1.1)';
            setTimeout(() => {
                priceTarget.style.transform = 'scale(1)';
                priceTarget.style.transition = 'transform 0.3s ease';
            }, 150);
            return;
        }

        // Require SqFt, Beds, Baths, and Service Type to calculate standard services
        if (bedsVal && bathsVal && sqftVal && !isNaN(sqftVal) && typeVal && pricingMatrix[typeVal]) {
            const pricing = pricingMatrix[typeVal];

            // Base + (SqFt * MarketRatePerSqft)
            let estimate = pricing.base + (sqftVal * pricing.perSqft);

            // Add a small surcharge per extra bedroom and bathroom just to be thorough
            // (even though market is usually strictly sqft, mixing the two is a good balance for cleaners)
            estimate += (parseInt(bedsVal) * 8);
            estimate += (parseFloat(bathsVal) * 12);

            // Apply military/first responder discount if checked
            if (militaryDiscountCheckbox.checked) {
                estimate = estimate * 0.9;
            }

            // Format to currency
            priceTarget.textContent = `$${estimate.toFixed(0)}+`;
            priceTarget.style.color = 'var(--clr-taupe-dark)';

            // Add a small animation effect
            priceTarget.style.transform = 'scale(1.1)';
            setTimeout(() => {
                priceTarget.style.transform = 'scale(1)';
                priceTarget.style.transition = 'transform 0.3s ease';
            }, 150);

        } else {
            priceTarget.textContent = '--';
            priceTarget.style.color = 'var(--clr-text-dark)';
        }
    }

    if (bedroomsSelect) {
        bedroomsSelect.addEventListener('change', calculateEstimate);
        bathroomsSelect.addEventListener('change', calculateEstimate);
        sqftInput.addEventListener('input', calculateEstimate);
        militaryDiscountCheckbox.addEventListener('change', calculateEstimate);
        serviceTypeSelect.addEventListener('change', calculateEstimate);
    }

    // --- Google Places API Reviews (New API) ---
    const PLACE_ID = 'ChIJre8aefqmBQkRqqyjDvc9KWk';
    const API_KEY = 'AIzaSyCv4UzrBIHRCKAf48iw_LphRkUegIya__4';
    const reviewsShowcase = document.getElementById('reviews-showcase');
    const avgRatingDisplay = document.querySelector('.average-rating');

    async function fetchAndRenderGoogleReviews() {
        if (!reviewsShowcase) return;

        try {
            const response = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?fields=reviews,rating,userRatingCount`, {
                method: 'GET',
                headers: {
                    'X-Goog-Api-Key': API_KEY,
                    'X-Goog-FieldMask': 'reviews,rating,userRatingCount'
                }
            });
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const place = await response.json();

            if (place.reviews && place.reviews.length > 0) {
                // Show the live Google rating only when Google returns one. Never invent a count.
                if (avgRatingDisplay && place.rating) {
                    avgRatingDisplay.hidden = false;
                    avgRatingDisplay.textContent = Number(place.rating).toFixed(1);
                    var stars = document.getElementById('rating-stars');
                    if (stars) stars.hidden = false;
                    var caption = document.getElementById('rating-caption');
                    if (caption && place.userRatingCount) {
                        caption.textContent = 'From ' + place.userRatingCount + ' Google reviews';
                    } else if (caption) {
                        caption.textContent = 'Live Google rating';
                    }
                }

                // Render only 5-star review cards. Overall rating and count stay live from Google.
                const fiveStarReviews = place.reviews.filter(review => review.rating === 5);

                if (fiveStarReviews.length > 0) {
                    let html = '';
                    fiveStarReviews.forEach(review => {
                        const date = review.relativePublishTimeDescription;
                        const name = review.authorAttribution?.displayName || 'Unknown';
                        const rating = review.rating || 5;
                        const reviewText = review.text?.text || '';
                        const photoUrl = review.authorAttribution?.photoUri;
                        
                        const initial = name.charAt(0).toUpperCase();
                        const avatarHtml = photoUrl 
                            ? `<img src="${photoUrl}" alt="${name}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">` 
                            : initial;

                        let starsHtml = '';
                        for (let j = 0; j < 5; j++) {
                            if (j < rating) {
                                starsHtml += '<i class="fa-solid fa-star"></i>';
                            } else {
                                starsHtml += '<i class="fa-regular fa-star"></i>';
                            }
                        }

                        html += `
                            <div class="review-card">
                                <div class="review-header">
                                    <div class="reviewer-avatar" style="overflow:hidden;">${avatarHtml}</div>
                                    <div class="reviewer-info">
                                        <strong>${name}</strong>
                                        <span>Google Reviewer</span>
                                    </div>
                                    <div class="review-date">${date}</div>
                                </div>
                                <div class="review-stars">
                                    ${starsHtml}
                                </div>
                                <p>"${reviewText}"</p>
                            </div>
                        `;
                    });

                    reviewsShowcase.innerHTML = html;
                } else {
                    reviewsShowcase.innerHTML = '<div style="text-align: center; color: var(--clr-text-muted); padding: 2rem;"><p>No reviews yet. Be the first!</p></div>';
                }

            } else {
                reviewsShowcase.innerHTML = '<div style="text-align: center; color: var(--clr-text-muted); padding: 2rem;"><p>No reviews yet. Be the first!</p></div>';
            }

        } catch (error) {
            console.error("Failed to fetch Google Reviews:", error);
            reviewsShowcase.innerHTML = '<div style="text-align: center; color: var(--clr-text-muted); padding: 2rem;"><p>Unable to load reviews at this time.</p></div>';
        }
    }

    // Call on load
    fetchAndRenderGoogleReviews();

});

// Keep footer copyright year current
document.querySelectorAll('.sg-year').forEach(function (el) { el.textContent = new Date().getFullYear(); });

// Last-minute short-clean openings banner. Slots drop off at their start time (Eastern).
(function () {
    var slots = [
        { label: 'Mon Jan 4 (2:20 to 3:45 PM)', until: Date.parse('2027-01-04T19:20:00Z') },
        { label: 'Tue Jan 5 (1:20 to 3:45 PM)', until: Date.parse('2027-01-05T18:20:00Z') },
        { label: 'Thu Jan 7 (2:20 to 3:45 PM)', until: Date.parse('2027-01-07T19:20:00Z') },
        { label: 'Fri Jan 8 (1:20 to 3:45 PM)', until: Date.parse('2027-01-08T18:20:00Z') }
    ];

    function remainingLabels(now) {
        return slots.filter(function (slot) { return now < slot.until; }).map(function (slot) { return slot.label; });
    }

    function formatMessage(labels) {
        if (labels.length === 0) return '';
        if (labels.length === 1) {
            return 'Limited short-clean opening: ' + labels[0] + '.';
        }
        var list = labels.length === 2
            ? labels[0] + ' and ' + labels[1]
            : labels.slice(0, -1).join(', ') + ', and ' + labels[labels.length - 1];
        return 'Limited short-clean openings: ' + list + '.';
    }

    function injectStyles() {
        if (document.getElementById('sg-openings-style')) return;
        var style = document.createElement('style');
        style.id = 'sg-openings-style';
        style.textContent =
            '#sg-openings-banner{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;' +
            'gap:8px 14px;width:100%;box-sizing:border-box;margin:0;padding:8px 16px;' +
            'background:linear-gradient(90deg,#b8955a 0%,#c9a76a 50%,#b8955a 100%);' +
            'color:#1c2b3a;text-align:center;border-bottom:1px solid rgba(28,43,58,0.18);' +
            'font-weight:600;font-size:.92rem;letter-spacing:.2px;line-height:1.35}' +
            '#sg-openings-banner p{margin:0;color:#1c2b3a;font-weight:600}' +
            'html body #sg-openings-banner a[href*="saltandglow.app/quote"]{' +
            'display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;' +
            'background:#1c2b3a;border:0;color:#faf6ee;text-decoration:none;font-weight:600;' +
            'font-size:.82rem;line-height:1.2;padding:6px 14px;border-radius:999px;white-space:nowrap}' +
            'html body #sg-openings-banner a[href*="saltandglow.app/quote"]:hover,' +
            'html body #sg-openings-banner a[href*="saltandglow.app/quote"]:focus-visible{' +
            'background:#26384b;border-color:#26384b;color:#faf6ee}' +
            '@media (max-width:700px){#sg-openings-banner{flex-direction:column;padding:10px 16px 12px;gap:8px;font-size:.88rem}' +
            '#sg-openings-banner p{max-width:22.5rem}}';
        document.head.appendChild(style);
    }

    function placementAnchor() {
        return document.getElementById('sg-newyear-banner') ||
            document.getElementById('sg-holiday-banner') ||
            document.querySelector('.top-banner');
    }

    function placeBanner(banner) {
        var anchor = placementAnchor();
        if (!anchor || !banner) return;
        if (banner.previousElementSibling !== anchor) {
            anchor.insertAdjacentElement('afterend', banner);
        }
    }

    function render() {
        var labels = remainingLabels(Date.now());
        var existing = document.getElementById('sg-openings-banner');
        if (!labels.length) {
            if (existing) existing.remove();
            return;
        }
        if (!document.querySelector('.top-banner') && !document.getElementById('sg-newyear-banner')) return;

        injectStyles();
        var banner = existing;
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'sg-openings-banner';
            var copy = document.createElement('p');
            copy.textContent = formatMessage(labels);
            var cta = document.createElement('a');
            cta.href = 'https://saltandglow.app/quote';
            cta.target = '_blank';
            cta.rel = 'noopener noreferrer';
            cta.textContent = 'Request Quote';
            banner.appendChild(copy);
            banner.appendChild(cta);
        } else {
            var existingCopy = banner.querySelector('p');
            if (existingCopy) existingCopy.textContent = formatMessage(labels);
        }
        placeBanner(banner);
    }

    function start() {
        render();
        if (!document.body) return;
        var observer = new MutationObserver(function () {
            var banner = document.getElementById('sg-openings-banner');
            if (banner) placeBanner(banner);
            else render();
        });
        observer.observe(document.body, { childList: true });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
