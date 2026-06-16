document.addEventListener("DOMContentLoaded", () => {
    const journalBook = document.getElementById("journal-book");
    const openBtn = document.getElementById("open-btn");
    const navArrows = document.getElementById("nav-arrows");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const pageNumDisplay = document.getElementById("page-number-display");
    
    // 🔒 1. PASSWORD SYSTEM SETUP
    const lockScreen = document.getElementById("lock-screen");
    const passwordInput = document.getElementById("diary-password");
    const unlockBtn = document.getElementById("unlock-btn");
    const lockError = document.getElementById("lock-error");
    const CORRECT_PASSWORD = "saja2006"; 

    unlockBtn.addEventListener("click", () => {
        if (passwordInput.value === CORRECT_PASSWORD) {
            lockScreen.classList.add("hidden");
        } else {
            lockError.innerText = "Wrong password! Try again ❌";
            passwordInput.value = "";
        }
    });
    passwordInput.addEventListener("keypress", (e) => { if (e.key === "Enter") unlockBtn.click(); });

    // 📖 2. SPREADS & BOOK NAVIGATION
    const spreads = Array.from(document.querySelectorAll(".page-spread"));
    let currentSpreadIndex = 0;

    openBtn.addEventListener("click", () => {
        journalBook.classList.add("open");
        setTimeout(() => {
            navArrows.style.display = "flex";
            updatePageDisplay();
        }, 500);
    });

    function updatePageDisplay() {
        spreads.forEach((spread, index) => {
            spread.classList.toggle("active", index === currentSpreadIndex);
        });
        pageNumDisplay.innerText = `Section ${currentSpreadIndex + 1} / ${spreads.length}`;
    }

    nextBtn.addEventListener("click", () => {
        if (currentSpreadIndex < spreads.length - 1) {
            currentSpreadIndex++;
            updatePageDisplay();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentSpreadIndex > 0) {
            currentSpreadIndex--;
            updatePageDisplay();
        }
    });

    // 📝 3. GLOBAL AUTO-SAVE SYSTEM FOR ALL WRITABLE AREAS
    const allWritableAreas = document.querySelectorAll("[contenteditable='true']");
    
    allWritableAreas.forEach((element) => {
        const uniqueId = element.id || "sticky-note-basics"; // fallback for un-id'd items
        
        // Load whatever text was written here before
        const storedText = localStorage.getItem(`save_v2_${uniqueId}`);
        if (storedText) {
            element.innerHTML = storedText;
        }

        // Save instantly on typing
        element.addEventListener("input", () => {
            localStorage.setItem(`save_v2_${uniqueId}`, element.innerHTML);
        });
    });

    // Load pre-existing saved images on the diary pages (1 through 10)
    for (let i = 1; i <= 10; i++) {
        const cachedImg = localStorage.getItem(`save_img_view-${i}`);
        if (cachedImg) {
            const frame = document.getElementById(`img-view-${i}`);
            if (frame) frame.innerHTML = `<img src="${cachedImg}">`;
        }
    }

    // 🌼 4. LEAVE A FLOWER PLANTING ENGINE
    const plantBtn = document.getElementById("plant-btn");
    const visitorNameInput = document.getElementById("visitor-name");
    const garden = document.getElementById("garden");
    const flowersPool = ["🌸", "🌼", "🌷", "🌹", "🌻"];

    plantBtn.addEventListener("click", () => {
        const name = visitorNameInput.value.trim();
        if (name === "") return alert("Please type your name! ✨");
        
        const randomFlower = flowersPool[Math.floor(Math.random() * flowersPool.length)];
        const flowerElement = document.createElement("span");
        flowerElement.className = "flower-sprout";
        flowerElement.innerHTML = randomFlower;
        flowerElement.title = `Planted by ${name}!`;
        flowerElement.addEventListener("click", () => alert(`Planted by ${name}! 🎀`));

        garden.appendChild(flowerElement);
        visitorNameInput.value = "";
    });

    // 🌸 5. AMBIENT PETALS LOOP
    const ambientContainer = document.getElementById("ambient-container");
    function createPetal() {
        const petal = document.createElement("div");
        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = Math.random() * 3 + 4 + "s";
        petal.style.opacity = Math.random() * 0.5 + 0.3;
        petal.style.position = "absolute"; petal.style.top = "-20px";
        petal.style.width = "12px"; petal.style.height = "12px";
        petal.style.backgroundColor = "#ffccd5"; petal.style.borderRadius = "12px 0 12px 12px";
        petal.style.pointerEvents = "none"; petal.style.zIndex = "1";
        petal.style.animationName = "fall"; petal.style.animationTimingFunction = "linear";
        ambientContainer.appendChild(petal);
        setTimeout(() => petal.remove(), 7000);
    }
    setInterval(createPetal, 450);
});

// 🖼️ 6. IMAGE CONVERSION & LOCAL STORAGE WRITER
function uploadImage(event, frameId) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
        const dataUrl = e.target.result;
        document.getElementById(frameId).innerHTML = `<img src="${dataUrl}">`;
        localStorage.setItem(`save_${frameId}`, dataUrl);
    };
    if (file) reader.readAsDataURL(file);
}

function runProject(statusText) {
    document.getElementById("laptop-text").innerText = `> Running: ${statusText}\n> Status: Build Successful! ✅`;
}

const style = document.createElement('style');
style.innerHTML = `@keyframes fall { 0% { transform: translateY(0) rotate(0deg); } 100% { transform: translateY(105vh) rotate(360deg); } }`;
document.head.appendChild(style);