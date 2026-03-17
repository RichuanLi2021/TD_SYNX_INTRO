const milestones = [
    {
        date: "2021 - 2025",
        title: "Dalhousie University",
        desc: "Pursued my Bachelor's degree in Computer Science, immersing myself in the world of software engineering, algorithms, and computing systems.",
        image: "assets/1_dalhousie.png"
    },
    {
        date: "Summer 2023",
        title: "Data Analyst Co-op",
        desc: "Started my first co-op internship at the Nova Scotia Health Authority. Explored data pipelines and analytical modeling in a healthcare setting.",
        image: "assets/2_nsha.png"
    },
    {
        date: "Winter 2024",
        title: "Business Analytics Developer",
        desc: "Joined Halifax Regional Municipality for my second co-op. Delivered impactful business analytics solutions and interactive data visualizations.",
        image: "assets/3_hrm.png"
    },
    {
        date: "Winter 2025",
        title: "Software Developer Intern",
        desc: "Kicked off my last internship at Genesys Cloud Solution, Inc. Worked on cloud infrastructure, backend services, and scalable architecture.",
        image: "assets/4_genesys.png"
    },
    {
        date: "December 2025",
        title: "Degree Completed",
        desc: "Successfully finished all required courses for my Computer Science degree, marking the end of my academic journey and the start of a new chapter.",
        image: "assets/5_grad.png"
    },
    {
        date: "March 2026",
        title: "Business System Engineer",
        desc: "Hired at TD SYNNEX! Thrilled to embark on this new journey as a System Engineer to build robust technical solutions.",
        image: "assets/6_td_synnex.png"
    }
];

let currentIndex = 0;
let startX = 0;
let currentX = 0;
let isDragging = false;

const container = document.getElementById('timeline-container');
const progressFill = document.getElementById('progress-fill');
const indicatorsContainer = document.getElementById('indicators');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const closeModal = document.querySelector('.close-modal');

function init() {
    renderSlides();
    renderIndicators();
    updateUI();
    setupEventListeners();
}

function renderSlides() {
    container.innerHTML = milestones.map((item, index) => `
        <div class="slide" id="slide-${index}">
            <div class="slide-content">
                <div class="slide-date">${item.date}</div>
                <h2 class="slide-title">${item.title}</h2>
                <p class="slide-desc">${item.desc}</p>
            </div>
            <div class="slide-image-wrapper" onclick="toggleReveal(${index}, event)">
                <img src="${item.image}" alt="${item.title}" class="slide-image">
                <div class="reveal-overlay">
                    <span class="reveal-text">Click to Reveal</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderIndicators() {
    indicatorsContainer.innerHTML = milestones.map((_, index) => `
        <div class="indicator" id="indicator-${index}"></div>
    `).join('');
}

function updateUI() {
    // Update Slides
    document.querySelectorAll('.slide').forEach((slide, index) => {
        slide.classList.remove('active', 'prev');
        if (index === currentIndex) {
            slide.classList.add('active');
        } else if (index < currentIndex) {
            slide.classList.add('prev');
        }
    });

    // Update Progress Bar
    const progress = (currentIndex / (milestones.length - 1)) * 100;
    progressFill.style.width = `${progress}%`;

    // Update Indicators
    document.querySelectorAll('.indicator').forEach((ind, index) => {
        ind.classList.toggle('active', index === currentIndex);
    });

    // Update Buttons
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === milestones.length - 1;
}

window.toggleReveal = function (index, event) {
    if (isDragging) return; // Prevent reveal during drag

    const wrapper = event.currentTarget;
    const isRevealed = wrapper.classList.contains('revealed');

    if (!isRevealed) {
        wrapper.classList.add('revealed');
    } else {
        // If already revealed, open modal
        const img = wrapper.querySelector('img');
        openModal(img.src);
    }
}

function openModal(src) {
    modal.style.display = "block";
    // Trigger reflow
    void modal.offsetWidth;
    modal.classList.add('show');
    modalImg.src = src;
}

function closeImageModal() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = "none";
    }, 300); // Wait for transition
}

function goToNext() {
    if (currentIndex < milestones.length - 1) {
        currentIndex++;
        updateUI();
    }
}

function goToPrev() {
    if (currentIndex > 0) {
        currentIndex--;
        updateUI();
    }
}

// Drag & Swipe Logic
function handleDragStart(e) {
    isDragging = true;
    startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function handleDragMove(e) {
    if (!isDragging) return;
    e.preventDefault(); // Prevent scrolling on touch
    currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function handleDragEnd() {
    if (!isDragging) return;

    const diff = startX - currentX;
    const threshold = 50;

    if (Math.abs(diff) > threshold && currentX !== 0) {
        if (diff > 0) {
            goToNext();
        } else {
            goToPrev();
        }
    }

    isDragging = false;
    currentX = 0;
}


function setupEventListeners() {
    // Buttons
    prevBtn.addEventListener('click', goToPrev);
    nextBtn.addEventListener('click', goToNext);

    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') goToNext();
        if (e.key === 'ArrowLeft') goToPrev();
        if (e.key === 'Escape') closeImageModal();
    });

    // Modal
    closeModal.addEventListener('click', closeImageModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeImageModal();
    });

    // Mouse / Touch Dragging
    container.addEventListener('mousedown', handleDragStart);
    container.addEventListener('mousemove', handleDragMove);
    container.addEventListener('mouseup', handleDragEnd);
    container.addEventListener('mouseleave', () => { if (isDragging) handleDragEnd(); });

    container.addEventListener('touchstart', handleDragStart);
    container.addEventListener('touchmove', handleDragMove);
    container.addEventListener('touchend', handleDragEnd);
}

// Start app
init();
