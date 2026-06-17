// Zodiac SVG path configurations (Beautiful clean modern line-art symbols)
const ZODIAC_SVGS = {
    aries: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M12 20V9c0-2.5-1.5-4.5-4-4.5S4 6.5 4 9c0 2 1.5 3.5 3 3.5M12 9c0-2.5 1.5-4.5 4-4.5s4 2 4 4.5c0 2-1.5 3.5-3 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    taurus: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <circle cx="12" cy="14" r="5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 6c1.5 3.5 4.5 4 8 4s6.5-.5 8-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    gemini: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 20h16M4 4h16M8 4v16M16 4v16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 4v16" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>
        </svg>
    `,
    cancer: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="2"/>
            <circle cx="16" cy="16" r="3" stroke="currentColor" stroke-width="2"/>
            <path d="M8 11c5 0 8-2 8-5M16 13c-5 0-8 2-8 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    leo: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <circle cx="7" cy="16" r="3" stroke="currentColor" stroke-width="2"/>
            <path d="M9.5 14.5c1.5-2 3.5-3.5 6-3.5s4.5 2 4.5 4.5c0 3-2.5 4.5-5 4.5M12 11C11.5 7.5 13 4 17 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
    `,
    virgo: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 8v8c0 1.5 1 2 2 2s2-.5 2-2V8c0-1.5 1-2 2-2s2 .5 2 2v8c0 1.5 1 2 2 2s2-.5 2-2V8c0-1.5 1-2 2-2s2 .5 2 2c0 3-1.5 6-4.5 6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    libra: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 20h16M4 16h6c0-2.2 1.8-4 4-4s4 1.8 4 4h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 8c0-1.1-.9-2-2-2s-2 .9-2 2h4z" stroke="currentColor" stroke-width="1.5"/>
        </svg>
    `,
    scorpio: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 6v8c0 1.5 1 2 2 2s2-.5 2-2V6c0-1.5 1-2 2-2s2 .5 2 2v8c0 1.5 1 2 2 2s2-.5 2-2V6c0-1.5 1-2 2-2s2 .5 2 2v7l2.5-2.5M18 13.5l2 2.5v-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    sagittarius: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M20 4l-9 9M20 4v6M20 4h-6M6 18l6-6M9.5 11.5l3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    capricorn: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 6l4 8M8 14c1 1.5 3 2.5 4.5 1.5s2.5-3 .5-4.5-5.5-.5-5.5 2.5v2c0 2 2 3.5 4 3.5s4-1.5 4-3c0-3 3.5-3.5 4.5-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    aquarius: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M4 8l3-3 3 3 3-3 3 3 3-3 1 1M4 14l3-3 3 3 3-3 3 3 3-3 1 1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `,
    pisces: `
        <svg viewBox="0 0 24 24" class="zodiac-icon">
            <path d="M5 4c3 3 3 13 0 16M19 4c-3 3-3 13 0 16M4 12h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `
};

// Global variables
let canvas, ctx;
let stars = [];
let shootingStars = [];

// Initialize Starry Sky Canvas
function initStarsCanvas() {
    canvas = document.getElementById("stars-canvas");
    ctx = canvas.getContext("2d");
    
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    
    // Create stars
    const starCount = Math.floor((canvas.width * canvas.height) / 8000);
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            twinkleDirection: Math.random() > 0.5 ? 1 : -1
        });
    }
    
    // Start animation loop
    animateStars();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Space Gradient Background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#090b1e');
    gradient.addColorStop(0.5, '#151130');
    gradient.addColorStop(1, '#03040b');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw and update stars
    ctx.fillStyle = "#ffffff";
    stars.forEach(star => {
        // Twinkle effect
        star.opacity += star.twinkleSpeed * star.twinkleDirection;
        if (star.opacity >= 1) {
            star.opacity = 1;
            star.twinkleDirection = -1;
        } else if (star.opacity <= 0.1) {
            star.opacity = 0.1;
            star.twinkleDirection = 1;
        }
        
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Occasional shooting stars
    if (Math.random() < 0.0005 && shootingStars.length < 2) {
        shootingStars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * (canvas.height / 2),
            length: Math.random() * 80 + 40,
            speed: Math.random() * 10 + 5,
            angle: Math.PI / 6 + Math.random() * (Math.PI / 12),
            opacity: 1
        });
    }
    
    // Draw and update shooting stars
    shootingStars.forEach((sStar, idx) => {
        ctx.globalAlpha = sStar.opacity;
        const endX = sStar.x - Math.cos(sStar.angle) * sStar.length;
        const endY = sStar.y - Math.sin(sStar.angle) * sStar.length;
        
        const starGradient = ctx.createLinearGradient(sStar.x, sStar.y, endX, endY);
        starGradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        starGradient.addColorStop(0.5, 'rgba(168, 146, 238, 0.5)');
        starGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.strokeStyle = starGradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sStar.x, sStar.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        
        // Update position
        sStar.x += Math.cos(sStar.angle) * sStar.speed;
        sStar.y += Math.sin(sStar.angle) * sStar.speed;
        sStar.opacity -= 0.015;
        
        // Remove offscreen or faded shooting stars
        if (sStar.opacity <= 0 || sStar.x > canvas.width || sStar.y > canvas.height) {
            shootingStars.splice(idx, 1);
        }
    });
    
    ctx.globalAlpha = 1.0;
    requestAnimationFrame(animateStars);
}

// Generate stars html string based on rating (out of 5)
function createStarsHtml(starsCount) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= starsCount) {
            html += '<span class="star">★</span>';
        } else {
            html += '<span class="star empty">★</span>';
        }
    }
    return html;
}

// Format date to Japanese style
function formatJapaneseDate(dateStr) {
    const d = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
    return d.toLocaleDateString('ja-JP', options);
}

// Fetch and render Zodiac Grid
async function loadZodiacGrid() {
    const gridContainer = document.getElementById("zodiac-grid");
    
    try {
        const response = await fetch("/api/zodiacs");
        const zodiacs = await response.json();
        
        gridContainer.innerHTML = "";
        
        zodiacs.forEach(zodiac => {
            const card = document.createElement("div");
            card.className = "zodiac-card";
            card.setAttribute("data-id", zodiac.id);
            card.setAttribute("data-element", getEnglishElement(zodiac.element));
            
            // Render SVG dynamic path
            const svgContent = ZODIAC_SVGS[zodiac.id] || "";
            
            card.innerHTML = `
                <div class="zodiac-icon-wrapper">
                    ${svgContent}
                </div>
                <h3 class="zodiac-name">${zodiac.name}</h3>
                <div class="zodiac-english">${zodiac.english}</div>
                <div class="zodiac-period">${zodiac.period}</div>
            `;
            
            card.addEventListener("click", () => showFortuneResult(zodiac.id));
            gridContainer.appendChild(card);
        });
    } catch (error) {
        console.error("Error loading zodiacs:", error);
        gridContainer.innerHTML = '<div class="loading-spinner">星座データの読み込みに失敗しました。</div>';
    }
}

// Element translator helper
function getEnglishElement(elementJp) {
    const map = { "火": "fire", "水": "water", "風": "air", "地": "earth" };
    return map[elementJp] || "";
}

// Fetch and render Rankings
async function loadRankings() {
    const rankingList = document.getElementById("ranking-list");
    
    try {
        const response = await fetch("/api/ranking");
        const rankings = await response.json();
        
        rankingList.innerHTML = "";
        
        // Show top 3 in a special way, or display all 12
        rankings.forEach(item => {
            const row = document.createElement("div");
            row.className = "ranking-item";
            
            // Overall rating stars count
            const starsText = "★".repeat(item.overall_stars) + "☆".repeat(5 - item.overall_stars);
            
            row.innerHTML = `
                <div class="rank-badge">${item.rank}</div>
                <div class="ranking-sign-info">
                    <span class="ranking-name">${item.name}</span>
                    <span class="ranking-english">${item.english}</span>
                </div>
                <div class="ranking-stars">
                    <span class="ranking-stars-title">総合運:</span>
                    <span class="ranking-stars-val">${starsText}</span>
                </div>
            `;
            
            row.addEventListener("click", () => showFortuneResult(item.id));
            row.style.cursor = "pointer";
            rankingList.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading rankings:", error);
        rankingList.innerHTML = '<div class="loading-spinner">ランキングの読み込みに失敗しました。</div>';
    }
}

// Fetch individual fortune and animate transition
async function showFortuneResult(signId) {
    const selectionSection = document.getElementById("zodiac-selection-section");
    const resultSection = document.getElementById("fortune-result-section");
    
    try {
        const response = await fetch(`/api/fortune/${signId}`);
        const fortune = await response.json();
        
        // Populate result fields
        document.getElementById("result-name").innerText = fortune.zodiac.name;
        document.getElementById("result-english").innerText = `${fortune.zodiac.english} • ${fortune.zodiac.period}`;
        
        // Element classification
        const elementClass = getEnglishElement(fortune.zodiac.element);
        const elementJpName = fortune.zodiac.element + "のエレメント";
        
        const elementBadge = document.getElementById("result-element");
        elementBadge.innerText = elementJpName;
        
        // Dynamic main card styling
        const mainCard = document.getElementById("fortune-card");
        // Remove previous classes
        mainCard.classList.remove("el-fire", "el-water", "el-air", "el-earth");
        mainCard.classList.add(`el-${elementClass}`);
        
        // Icon rendering
        const iconContainer = document.getElementById("result-icon-container");
        iconContainer.innerHTML = ZODIAC_SVGS[signId] || "";
        
        // Overall Fortune
        document.getElementById("result-overall-stars").innerHTML = createStarsHtml(fortune.overall_stars);
        document.getElementById("result-overall-desc").innerText = fortune.overall_desc;
        
        // Sub Fortune metrics
        document.getElementById("result-love-stars").innerHTML = createStarsHtml(fortune.love_stars);
        document.getElementById("result-love-desc").innerText = fortune.love_desc;
        
        document.getElementById("result-work-stars").innerHTML = createStarsHtml(fortune.work_stars);
        document.getElementById("result-work-desc").innerText = fortune.work_desc;
        
        document.getElementById("result-money-stars").innerHTML = createStarsHtml(fortune.money_stars);
        document.getElementById("result-money-desc").innerText = fortune.money_desc;
        
        // Lucky factors
        const colorBox = document.getElementById("color-box-preview");
        colorBox.style.backgroundColor = fortune.lucky_color.hex;
        colorBox.style.boxShadow = `0 0 15px ${fortune.lucky_color.hex}`;
        
        document.getElementById("result-lucky-color-name").innerText = fortune.lucky_color.name;
        document.getElementById("result-lucky-color-desc").innerText = fortune.lucky_color.desc;
        
        document.getElementById("result-lucky-item-name").innerText = fortune.lucky_item.name;
        document.getElementById("result-lucky-item-desc").innerText = fortune.lucky_item.desc;
        
        document.getElementById("result-lucky-number").innerText = fortune.lucky_number;
        
        // Swap sections with fade animations
        selectionSection.classList.remove("active");
        
        setTimeout(() => {
            selectionSection.style.display = "none";
            resultSection.style.display = "block";
            
            // Trigger browser repaint to enable transition
            resultSection.offsetHeight; 
            resultSection.classList.add("active");
            
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 400);
        
    } catch (error) {
        alert("運勢データの取得に失敗しました。時間をおいて再度お試しください。");
        console.error("Error fetching fortune details:", error);
    }
}

// Back to grid functionality
function backToGrid() {
    const selectionSection = document.getElementById("zodiac-selection-section");
    const resultSection = document.getElementById("fortune-result-section");
    
    resultSection.classList.remove("active");
    
    setTimeout(() => {
        resultSection.style.display = "none";
        selectionSection.style.display = "block";
        
        // Trigger browser repaint
        selectionSection.offsetHeight;
        selectionSection.classList.add("active");
        
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 400);
}

// On document load
document.addEventListener("DOMContentLoaded", () => {
    // Show current date
    const dateDisplay = document.getElementById("display-date");
    if (dateDisplay) {
        const today = new Date();
        dateDisplay.innerText = formatJapaneseDate(today);
    }
    
    // Set up starry background
    initStarsCanvas();
    
    // Load lists
    loadZodiacGrid();
    loadRankings();
    
    // Back button setup
    document.getElementById("btn-back-to-grid").addEventListener("click", backToGrid);
});
