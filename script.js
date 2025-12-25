// --- CONFIGURATION ---
// You can edit the letter text here!
const letterContent = `
Hiii Masooma,

Happy Happy Birthday! 🎉

Ma janta hu jitna tum deserve karti hu ma nhi kar sakta, but you are the best thing i ever find my life you are bahi ki jaan ki toti. 
Ma janta hu tum mara sa 11 months bari hu 😅😂🤣but but , but to me, you'll always be mara liya o choti bachi hu jasa mana protect karna ha.

Keep shining, keep smiling, and know that your big brother is always your side.

With love,
Apka bara bahiyaa ❤️😅😂
`;

// --- STATE MANAGEMENT ---
let currentStep = 0;
const music = document.getElementById('bg-music');
const typeWriterElement = document.getElementById('typewriter-text');

// --- FUNCTIONS ---

// 1. Gift Opening
function openGift() {
    // Visual effect
    const giftBox = document.querySelector('.gift-box-container');
    giftBox.style.animation = 'none';
    giftBox.style.transform = 'scale(1.1) rotate(10deg)';
    
    // Confetti explosion
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });

    // Play music automatically (if browser allows)
    toggleMusic(true);

    // Wait 1s then move to Home
    setTimeout(() => {
        nextPage('page-home');
    }, 1500);
}

// 2. Navigation
function nextPage(id) {
    // Find current active page and hide it
    const activePage = document.querySelector('.page.active');
    activePage.classList.remove('active');
    setTimeout(() => activePage.classList.add('hidden'), 800);

    // Show next page
    const newPage = document.getElementById(id);
    newPage.classList.remove('hidden');
    
    // Small delay to allow CSS transition to render
    setTimeout(() => {
        newPage.classList.add('active');
        // Trigger typewriter if it's the letter page
        if(id === 'page-letter') startTypewriter();
    }, 100);
}

// 3. Typewriter Effect
let charIndex = 0;
function startTypewriter() {
    if (charIndex < letterContent.length) {
        typeWriterElement.innerHTML += letterContent.charAt(charIndex);
        charIndex++;
        setTimeout(startTypewriter, 30); // Typing speed
    }
}

// 4. Candle Logic
function blowCandle() {
    const flame = document.getElementById('flame');
    const msg = document.getElementById('final-msg');
    
    flame.style.opacity = '0';
    confetti({ particleCount: 200, spread: 150, origin: { y: 0.6 }, colors: ['#FFC0CB', '#FF69B4', '#FFD700'] });
    
    setTimeout(() => {
        msg.classList.add('show');
    }, 1000);
}

// 5. Music Control
function toggleMusic(forcePlay = false) {
    const btn = document.getElementById('play-icon');
    
    if (forcePlay || music.paused) {
        music.play().catch(e => console.log("Auto-play prevented by browser"));
        btn.classList.remove('fa-play');
        btn.classList.add('fa-pause');
    } else {
        music.pause();
        btn.classList.remove('fa-pause');
        btn.classList.add('fa-play');
    }
}