// ⚠️ REPLACE THIS WITH YOUR GOOGLE WEB APP URL
const SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('is-active');
        });
    }

    // 2. Typing Effect for Home Page
    const textElement = document.getElementById("typing-text");
    if (textElement) {
        const phrases = [
            "Building Ethiopia's Digital Future.",
            "Dynamic Google Sheets Integration.",
            "Mobile-First Web Design.",
            "Clinics, Schools & Businesses."
        ];
        let phraseIndex = 0, charIndex = 0, isDeleting = false;
        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];
            textElement.textContent = isDeleting 
                ? currentPhrase.substring(0, charIndex - 1) 
                : currentPhrase.substring(0, charIndex + 1);
            charIndex += isDeleting ? -1 : 1;
            let typeSpeed = isDeleting ? 50 : 100;
            if (!isDeleting && charIndex === currentPhrase.length) { typeSpeed = 2000; isDeleting = true; }
            else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; typeSpeed = 500; }
            setTimeout(typeEffect, typeSpeed);
        }
        setTimeout(typeEffect, 1000);
    }

    // 3. FETCH ANNOUNCEMENTS FROM GOOGLE SHEET
    const announcementsGrid = document.getElementById("announcements-grid");
    if (announcementsGrid) {
        fetch(SCRIPT_URL)
            .then(response => response.json())
            .then(data => {
                if (data.length === 0) {
                    announcementsGrid.innerHTML = "<p style='color: var(--text-light);'>No announcements yet.</p>";
                    return;
                }
                announcementsGrid.innerHTML = data.map(item => `
                    <div class="announcement-card">
                        ${item.imageUrl ? `<img src="${item.imageUrl}" alt="${item.title}" class="announcement-img" onerror="this.style.display='none'">` : ''}
                        <div class="announcement-body">
                            <span class="announcement-date">${new Date(item.date).toLocaleDateString()}</span>
                            <h3>${item.title}</h3>
                            <p>${item.content}</p>
                        </div>
                    </div>
                `).join('');
            })
            .catch(err => {
                console.error("Error fetching announcements:", err);
                announcementsGrid.innerHTML = "<p style='color: red;'>Could not load announcements right now.</p>";
            });
    }

    // 4. ADMIN PAGE SUBMIT HANDLER
    const adminForm = document.getElementById("admin-form");
    if (adminForm) {
        adminForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const date = new Date().toISOString();
            const title = document.getElementById("admin-title").value;
            const content = document.getElementById("admin-content").value;
            const imageUrl = document.getElementById("admin-image").value;

            fetch(SCRIPT_URL, {
                method: "POST",
                body: JSON.stringify({ date, title, content, imageUrl }),
                headers: { "Content-Type": "text/plain;charset=utf-8" }
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    alert("✅ Announcement published successfully!");
                    adminForm.reset();
                } else {
                    alert("❌ Something went wrong.");
                }
            })
            .catch(err => {
                console.error("Error submitting:", err);
                alert("❌ Network error. Check your script URL.");
            });
        });
    }
});
// =========================================
// RAMADAN 2027 COUNTDOWN TIMER
// =========================================
const ramadanDate = new Date("February 8, 2027 00:00:00").getTime();

function updateRamadanCountdown() {
    const now = new Date().getTime();
    const distance = ramadanDate - now;

    if (distance < 0) {
        // If Ramadan has started or passed
        const countdownEl = document.getElementById("ramadan-countdown");
        if (countdownEl) {
            countdownEl.innerHTML = "<h2 style='color: var(--secondary);'>🌙 Ramadan Mubarak! 🌙</h2>";
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-mins");
    const secsEl = document.getElementById("cd-secs");

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
    if (minsEl) minsEl.textContent = minutes.toString().padStart(2, '0');
    if (secsEl) secsEl.textContent = seconds.toString().padStart(2, '0');
}

// Only run if countdown exists on the page
if (document.getElementById("ramadan-countdown")) {
    setInterval(updateRamadanCountdown, 1000);
    updateRamadanCountdown();
}
