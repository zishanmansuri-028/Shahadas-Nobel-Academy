// ======================
// MOBILE MENU TOGGLE
// ======================

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener("click", () => {
        mobileMenuToggle.classList.toggle("active");
        mobileMenu.classList.toggle("active");
    });
}

// Close menu on link click
document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        if (mobileMenu && mobileMenuToggle) {
            mobileMenu.classList.remove("active");
            mobileMenuToggle.classList.remove("active");
        }
    });
});

// ======================
// HOME IMAGE SLIDER JS
// ======================

const slider = document.querySelector(".home-img-slider");
const slides = document.querySelectorAll(".home-img-slider img");
const dotsContainer = document.querySelector(".home-slider-dots");

let index = 0;
let interval;

// Create Dots
if (dotsContainer) {
    slides.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.addEventListener("click", () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });
}

// Activate first dot
if (dotsContainer && dotsContainer.children.length > 0) {
    dotsContainer.children[0].classList.add("active");
}

// Change Slide
function goToSlide(i) {
    index = i;
    updateSlider();
    resetAutoSlide();
}

// Update slider UI
function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;

    Array.from(dotsContainer.children).forEach(dot => dot.classList.remove("active"));
    dotsContainer.children[index].classList.add("active");
}

// Auto Slide
function autoSlide() {
    interval = setInterval(() => {
        index = (index + 1) % slides.length;
        updateSlider();
    }, 5000);  // slide every 5 seconds
}

function resetAutoSlide() {
    clearInterval(interval);
    if (slides.length > 0) autoSlide();
}

autoSlide();


// ======================
// MOBILE TOUCH SWIPE
// ======================

let startX = 0;
let endX = 0;

if (slider) {
    slider.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
    });

    slider.addEventListener("touchend", e => {
        endX = e.changedTouches[0].clientX;

        if (startX > endX + 50) {
            index = (index + 1) % slides.length;
            updateSlider();
        }
        if (endX > startX + 50) {
            index = (index - 1 + slides.length) % slides.length;
            updateSlider();
        }
        resetAutoSlide();
    });
}



// ======================
// COURSE MODAL LOGIC
// ======================

const courseData = {
    "School Tuition – Std. 1st to 9th": {
        desc: [
            "Shahada's Nobel Academy provides structured and concept-based school tuition for students from Std. 1st to 9th across all boards.",
            "Our teaching approach focuses on developing strong academic foundations, improving subject understanding and helping students achieve consistent academic progress."
        ],
        sections: [
            {
                heading: "Classes Covered",
                items: [
                    "Std. 1st",
                    "Std. 2nd",
                    "Std. 3rd",
                    "Std. 4th",
                    "Std. 5th",
                    "Std. 6th",
                    "Std. 7th",
                    "Std. 8th",
                    "Std. 9th"
                ]
            },
            {
                heading: "Subjects Covered",
                items: [
                    "Mathematics",
                    "Science",
                    "Social Science (SST)",
                    "English",
                    "Hindi",
                    "Marathi"
                ]
            },
            {
                heading: "Key Features",
                items: [
                    "All Boards Curriculum",
                    "Concept-Based Teaching",
                    "Experienced Faculty",
                    "Personal Attention",
                    "Regular Tests and Assessments",
                    "Doubt-Solving Sessions",
                    "Structured Study Materials",
                    "Strong Foundation Building",
                    "Academic Progress Monitoring"
                ]
            }
        ]
    },
    "Std. 10th Board Preparation": {
        desc: [
            "A focused academic programme designed to help students prepare confidently for their Class 10th Board Examinations through systematic teaching, regular practice, comprehensive revision and continuous performance monitoring."
        ],
        sections: [
            {
                heading: "Key Features",
                items: [
                    "Complete Board Syllabus Coverage",
                    "Subject-Wise Preparation",
                    "Chapter-Wise Teaching",
                    "Important Questions and Expected Board Patterns",
                    "Regular Chapter Tests",
                    "Full Syllabus Mock Tests",
                    "Answer-Writing Practice",
                    "Doubt-Solving Sessions",
                    "Revision and Practice Sessions",
                    "Exam-Oriented Preparation Strategy",
                    "Individual Performance Analysis"
                ]
            }
        ]
    },
    "Std. 11th & 12th NEET Preparation (PCB)": {
        desc: [
            "A structured medical entrance preparation programme designed for students aspiring to pursue careers in medicine.",
            "The programme focuses on strengthening fundamental concepts, developing subject knowledge and preparing students for the NEET examination through systematic teaching and regular practice."
        ],
        sections: [
            {
                heading: "Classes Covered",
                items: [
                    "Std. 11th Science – NEET",
                    "Std. 12th Science – NEET",
                    "NEET Repeater Batch, where offered"
                ]
            },
            {
                heading: "Subjects Covered",
                items: [
                    "Physics",
                    "Chemistry",
                    "Biology (Botany and Zoology)"
                ]
            },
            {
                heading: "Key Features",
                items: [
                    "NCERT-Oriented Learning",
                    "Strong Conceptual Foundation",
                    "Chapter-Wise Preparation",
                    "Important NEET Questions",
                    "MCQ-Based Practice",
                    "Regular Tests and Assessments",
                    "Doubt-Solving Sessions",
                    "Previous Year Question Practice",
                    "Revision and Mock Tests",
                    "Performance Analysis",
                    "Competitive Examination Guidance"
                ]
            }
        ]
    },
    "Std. 11th & 12th JEE Preparation (PCM)": {
        desc: [
            "A structured engineering entrance preparation programme designed to develop strong analytical, mathematical and problem-solving abilities for students aspiring to enter engineering institutions."
        ],
        sections: [
            {
                heading: "Classes Covered",
                items: [
                    "Std. 11th Science – JEE",
                    "Std. 12th Science – JEE"
                ]
            },
            {
                heading: "Subjects Covered",
                items: [
                    "Physics",
                    "Chemistry",
                    "Mathematics"
                ]
            },
            {
                heading: "Key Features",
                items: [
                    "Concept-Based Learning",
                    "Strong Mathematical Foundations",
                    "Problem-Solving Techniques",
                    "Numerical Practice",
                    "Chapter-Wise Preparation",
                    "JEE Main-Oriented Practice",
                    "Advanced-Level Problem Solving",
                    "Regular Tests and Assessments",
                    "Previous Year Questions",
                    "Doubt-Solving Sessions",
                    "Mock Tests and Performance Analysis"
                ]
            }
        ]
    },
    "MHT-CET Preparation": {
        desc: [
            "A focused preparation programme designed to help students strengthen their concepts, improve problem-solving speed and prepare effectively for the Maharashtra Common Entrance Test."
        ],
        sections: [
            {
                heading: "Subjects Covered",
                items: [
                    "Physics",
                    "Chemistry",
                    "Mathematics (PCM)",
                    "Biology (PCB), where offered"
                ]
            },
            {
                heading: "Key Features",
                items: [
                    "Complete Exam-Oriented Preparation",
                    "Concept Clarity",
                    "Subject-Wise Learning",
                    "MCQ-Based Practice",
                    "Time Management Techniques",
                    "Important Questions",
                    "Previous Year Question Practice",
                    "Regular Mock Tests",
                    "Performance Analysis",
                    "Doubt-Solving Sessions",
                    "Revision and Practice Sessions"
                ]
            }
        ]
    },
    "Abacus Classes": {
        desc: [
            "A structured learning programme that introduces students to the Abacus method of calculation and helps develop essential mathematical and cognitive skills through regular practice."
        ],
        sections: [
            {
                heading: "Key Learning Benefits",
                items: [
                    "Mental Arithmetic Development",
                    "Faster Calculations",
                    "Improved Concentration",
                    "Memory Development",
                    "Better Numerical Skills",
                    "Logical Thinking",
                    "Accuracy and Confidence",
                    "Regular Practice and Assessments",
                    "Step-by-Step Learning"
                ]
            }
        ]
    }
};

function openCourseModal(title) {
    const modal = document.getElementById("courseModal");
    const modalCard = modal.querySelector(".course-modal-card");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDescription");
    const modalDetails = document.getElementById("modalDetails");
    const modalList = document.getElementById("modalList");
    const course = courseData[title];

    modalTitle.innerText = title;
    modalDesc.innerHTML = "";
    if (modalDetails) modalDetails.innerHTML = "";
    modalList.innerHTML = "";

    if (course) {
        const paragraphs = Array.isArray(course.desc) ? course.desc : [course.desc];
        paragraphs.forEach(text => {
            const p = document.createElement("p");
            p.textContent = text;
            modalDesc.appendChild(p);
        });

        if (modalDetails && Array.isArray(course.sections)) {
            course.sections.forEach(section => {
                const heading = document.createElement("h4");
                heading.className = "modal-section-heading";
                heading.textContent = section.heading + ":";
                modalDetails.appendChild(heading);

                const ul = document.createElement("ul");
                section.items.forEach(item => {
                    const li = document.createElement("li");
                    li.textContent = item;
                    ul.appendChild(li);
                });
                modalDetails.appendChild(ul);
            });
            modalList.style.display = "none";
        } else {
            modalList.style.display = "";
            (course.points || []).forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                modalList.appendChild(li);
            });
        }
    } else {
        const p = document.createElement("p");
        p.textContent = "Detailed course information.";
        modalDesc.appendChild(p);
    }

    if (modalCard) modalCard.scrollTop = 0;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCourseModal() {
    const modal = document.getElementById("courseModal");
    if (modal) modal.classList.remove("active");
    document.body.style.overflow = "";
}

// Close when clicking outside card
const courseModal = document.getElementById("courseModal");
if (courseModal) {
    courseModal.addEventListener("click", e => {
        if (e.target.id === "courseModal") closeCourseModal();
    });
}

// Close on Escape key
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && courseModal && courseModal.classList.contains("active")) {
        closeCourseModal();
    }
});


// Present year on Footer
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}