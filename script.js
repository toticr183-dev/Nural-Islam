// =========================================
// 🔒 ADMIN PASSWORD PROTECTION
// =========================================
const ADMIN_PASSWORD = "jama2027"; // <-- CHANGE THIS TO A SECRET PASSWORD

// Check password before showing admin page
if (window.location.pathname.includes("admin.html")) {
    const userPassword = prompt("🔒 Enter Admin Password:");
    if (userPassword !== ADMIN_PASSWORD) {
        document.body.innerHTML = `
            <div style="display:flex; justify-content:center; align-items:center; height:100vh; text-align:center; color:#fff;">
                <div>
                    <h1 style="color:#d4af37;">⛔ Access Denied</h1>
                    <p style="color:#aaa; margin-top:10px;">Incorrect password. Refresh to try again.</p>
                </div>
            </div>
        `;
        throw new Error("Unauthorized access");
    }
}


// =========================================
// ⚠️ KEEP YOUR GOOGLE WEB APP URL HERE ⚠️
// =========================================
const API_URL = 'https://script.google.com/macros/s/AKfycbyLD7TuVPgZ8mmNuexEstAgeVEAcJXgZuwJPUhbl4AEnBJpizLcRDGOcwUqB_E86iTO/exec';

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE MENU
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('is-active');
        });
    }

    // 2. RAMADAN 2027 COUNTDOWN
    const ramadanDate = new Date("February 8, 2027 00:00:00").getTime();
    function updateRamadanCountdown() {
        const el = document.getElementById("ramadan-countdown");
        if (!el) return;
        const now = new Date().getTime();
        const distance = ramadanDate - now;
        if (distance < 0) {
            el.innerHTML = "<h2>🌙 Ramadan Mubarak 🌙</h2>";
            return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById("cd-days").textContent = days;
        document.getElementById("cd-hours").textContent = hours.toString().padStart(2, '0');
        document.getElementById("cd-mins").textContent = mins.toString().padStart(2, '0');
        document.getElementById("cd-secs").textContent = secs.toString().padStart(2, '0');
    }
    if (document.getElementById("ramadan-countdown")) {
        setInterval(updateRamadanCountdown, 1000);
        updateRamadanCountdown();
    }

    // 3. LOAD ANNOUNCEMENTS FROM GOOGLE SHEET
    const newsGrid = document.getElementById('news-grid');
    if (newsGrid) {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => {
                if (!data.length) {
                    newsGrid.innerHTML = '<p style="text-align:center; color:#888;">No announcements yet.</p>';
                    return;
                }
                newsGrid.innerHTML = '';
                data.forEach(item => {
                    const dateObj = new Date(item.date);
                    const dateStr = isNaN(dateObj) ? item.date : dateObj.toDateString();
                    const card = document.createElement('div');
                    card.className = 'news-card';
                    card.innerHTML = `
                        ${item.imageUrl ? `<img src="${item.imageUrl}" alt="${item.title}" class="news-img">` : ''}
                        <div class="news-body">
                            <span class="news-date">${dateStr}</span>
                            <h3>${item.title}</h3>
                            <p>${item.content}</p>
                        </div>
                    `;
                    newsGrid.appendChild(card);
                });
            })
            .catch(err => {
                console.error(err);
                newsGrid.innerHTML = '<p style="text-align:center; color:#888;">Could not load announcements.</p>';
            });
    }

    // 4. ADMIN FORM SUBMISSION
    const adminForm = document.getElementById('admin-form');
    if (adminForm) {
        adminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const statusDiv = document.getElementById('status-msg');
            statusDiv.textContent = 'Publishing...';
            const payload = {
                date: new Date().toISOString().split('T')[0],
                title: document.getElementById('title').value,
                content: document.getElementById('content').value,
                imageUrl: document.getElementById('imageUrl').value
            };
            fetch(API_URL, {
                method: 'POST',
                body: JSON.stringify(payload)
            })
            .then(res => res.json())
            .then(() => {
                statusDiv.textContent = '✅ Published! It will now appear on the Home page.';
                adminForm.reset();
            })
            .catch(err => {
                statusDiv.textContent = '❌ Error publishing.';
                console.error(err);
            });
        });
    }

});
// =========================================
// DAILY AYAH / HADITH ROTATOR
// =========================================
const ayahs = [
    {
        arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "Indeed, with hardship comes ease.",
        source: "Quran 94:6"
    },
    {
        arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ",
        translation: "And cooperate in righteousness and piety.",
        source: "Quran 5:2"
    },
    {
        arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
        translation: "The best of you are those who learn the Quran and teach it.",
        source: "Sahih al-Bukhari"
    },
    {
        arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        translation: "Indeed, Allah is with the patient.",
        source: "Quran 2:153"
    },
    {
        arabic: "الدِّينُ النَّصِيحَةُ",
        translation: "Religion is sincerity and sincere advice.",
        source: "Sahih Muslim"
    }
];

const ayahBox = document.getElementById("daily-ayah");
if (ayahBox) {
    // Pick an ayah based on the day of the year so it changes daily
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const todayAyah = ayahs[dayOfYear % ayahs.length];
    ayahBox.innerHTML = `
        <div class="arabic">${todayAyah.arabic}</div>
        <div class="translation">"${todayAyah.translation}"</div>
        <div class="source">— ${todayAyah.source}</div>
    `;
}
    // =========================================
    // ADMIN: LOAD EXISTING ANNOUNCEMENTS + DELETE
    // =========================================
    const adminList = document.getElementById('admin-list');
    if (adminList) {
        function loadAdminList() {
            fetch(API_URL)
                .then(res => res.json())
                .then(data => {
                    if (!data.length) {
                        adminList.innerHTML = '<p style="color:#888;">No announcements posted yet.</p>';
                        return;
                    }
                    adminList.innerHTML = '';
                    data.forEach(item => {
                        const row = document.createElement('div');
                        row.style.cssText = 'border:1px solid var(--border); border-radius:10px; padding:15px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;';
                        row.innerHTML = `
                            <div style="flex:1; min-width:200px;">
                                <strong style="color:var(--gold);">${item.title}</strong>
                                <p style="color:var(--text-light); font-size:14px; margin-top:4px;">${item.content.substring(0, 80)}...</p>
                            </div>
                            <button onclick="deleteAnnouncement(${item.rowIndex})" style="background:#dc2626; color:#fff; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:600;">🗑️ Delete</button>
                        `;
                        adminList.appendChild(row);
                    });
                })
                .catch(err => {
                    adminList.innerHTML = '<p style="color:#888;">Could not load list.</p>';
                });
        }

        window.deleteAnnouncement = function(rowIndex) {
            if (!confirm("Are you sure you want to delete this announcement?")) return;
            fetch(API_URL + '?row=' + rowIndex)
                .then(res => res.json())
                .then(data => {
                    if (data.status === 'deleted') {
                        loadAdminList(); // Refresh the list
                    } else {
                        alert('Delete failed.');
                    }
                })
                .catch(err => {
                    console.error(err);
                    alert('Error deleting.');
                });
        };

        loadAdminList();
    }
