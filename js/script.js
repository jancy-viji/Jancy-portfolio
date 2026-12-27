const aboutImage = document.querySelector(".about-image");
const aboutProfile = document.querySelector(".about-profile");

if (aboutImage && aboutProfile) {

    function movePortrait(e) {

        const rect = aboutImage.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const rotateY = Math.max(-15, Math.min(15,
            (e.clientX - centerX) / 30
        ));

        const rotateX = Math.max(-12, Math.min(12,
            (centerY - e.clientY) / 35
        ));

        aboutProfile.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(35px)
            scale(1.04)
        `;
    }

    // Mouse movement anywhere on the website
    document.addEventListener("mousemove", movePortrait);

    // Click interaction anywhere on the website
    document.addEventListener("click", (e) => {
        movePortrait(e);
    });

    // Return to original position
    document.addEventListener("mouseleave", () => {
        aboutProfile.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)";
    });
}

// CINEMATIC TEXT REVEAL

const aboutContent = document.querySelector(".about-content");

if (aboutContent) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                aboutContent.classList.add("show-content");
            }
        });
    }, {
        threshold: 0.2
    });

    aboutObserver.observe(aboutContent);
}


// FLOATING PARTICLES

const aboutSection = document.querySelector(".about");

if (aboutSection) {

    const particleContainer = document.createElement("div");

    particleContainer.className = "about-particles";

    aboutSection.prepend(particleContainer);

    for (let i = 0; i < 30; i++) {

        const particle = document.createElement("span");

        particle.className = "about-particle";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDelay = Math.random() * 9 + "s";

        particle.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        particleContainer.appendChild(particle);
    }
}
// PORTFOLIO PAGE NAVIGATION

const portfolioPages = [
    document.querySelector("#home"),
    document.querySelector("#about"),
    document.querySelector("#skills"),
    document.querySelector("#projects"),
    document.querySelector("#journey"),
    document.querySelector("#contact")
].filter(Boolean);


function openPortfolioPage(pageId) {

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    portfolioPages.forEach(page => {
        page.classList.add("page-hidden");
    });

    selectedPage.classList.remove("page-hidden");
    // UPDATE ACTIVE NAVBAR
document.querySelectorAll(".navbar a").forEach(link => {
    link.classList.remove("active");
});

const activeLink = document.querySelector(
    `.navbar a[href="#${pageId}"]`
);

if (activeLink) {
    activeLink.classList.add("active");
}

    // Reset Projects page
    if (pageId === "projects") {
        resetProjectPage();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    history.replaceState(null, "", "#" + pageId);
}


// NAVBAR AND HOME BUTTON CLICK

document.addEventListener("click", function(e) {

    const link = e.target.closest(
        ".navbar a[href^='#'], .projects-btn"
    );

    if (!link) return;

    e.preventDefault();

    const pageId = link.getAttribute("href").split("#").pop();

    openPortfolioPage(pageId);

});


// START WITH HOME

openPortfolioPage("home");
// Always start from Home when the page is refreshed
history.scrollRestoration = "manual";

window.addEventListener("load", () => {
    history.replaceState(null, "", window.location.pathname);

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
});
// AUTOMATIC SKILLS ROTATION

const rotatingSkills = [
    {
        name: "Java",
        icon: "fa-brands fa-java",
        color: "#E76F00",
        description: "Building powerful applications with object-oriented programming.",
        category: "PROGRAMMING LANGUAGE"
    },
    {
        name: "Python",
        icon: "fa-brands fa-python",
        color: "#3776AB",
        description: "Creating versatile solutions through clean and readable code.",
        category: "PROGRAMMING LANGUAGE"
    },
    {
        name: "Spring Boot",
        icon: "fa-solid fa-leaf",
        color: "#6DB33F",
        description: "Developing robust backend applications and REST APIs.",
        category: "JAVA FRAMEWORK"
    },
    {
        name: "MySQL",
        icon: "fa-solid fa-database",
        color: "#00758F",
        description: "Managing and organizing data with relational databases.",
        category: "DATABASE"
    },
    {
        name: "HTML5",
        icon: "fa-brands fa-html5",
        color: "#E34F26",
        description: "Building structured and meaningful web experiences.",
        category: "WEB TECHNOLOGY"
    },
    {
        name: "CSS3",
        icon: "fa-brands fa-css3-alt",
        color: "#1572B6",
        description: "Designing beautiful and responsive user interfaces.",
        category: "WEB TECHNOLOGY"
    },
    {
    name: "Bootstrap",
    icon: "fa-brands fa-bootstrap",
    color: "#7952B3",
    description: "Building responsive and mobile-friendly web interfaces using Bootstrap.",
    category: "FRONTEND FRAMEWORK"
    },
    {
        name: "JavaScript",
        icon: "fa-brands fa-js",
        color: "#F7DF1E",
        description: "Adding dynamic interactions to modern web applications.",
        category: "PROGRAMMING LANGUAGE"
    },
    {
        name: "Angular",
        icon: "fa-brands fa-angular",
        color: "#DD0031",
        description: "Building dynamic and component-based web applications.",
        category: "FRONTEND FRAMEWORK"
    },
    {
        name: "Git",
        icon: "fa-brands fa-git-alt",
        color: "#F05032",
        description: "Tracking code changes and managing development workflows.",
        category: "VERSION CONTROL"
    },
    {
        name: "Linux",
        icon: "fa-brands fa-linux",
        color: "#FCC624",
        description: "Working with command-line tools and Linux environments.",
        category: "OPERATING SYSTEM"
    },
    {
        name: "Figma",
        icon: "fa-brands fa-figma",
        color: "#A259FF",
        description: "Creating visual designs and interactive prototypes.",
        category: "DESIGN TOOL"
    },
    {
        name: "UI/UX Design",
        icon: "fa-solid fa-pen-ruler",
        color: "#DF8DE8",
        description: "Designing intuitive and user-friendly digital experiences.",
        category: "DESIGN"
    }
];

const skillLogo = document.querySelector(".holo-logo i");
const skillName = document.querySelector("#skill-name");
const skillDetail = document.querySelector("#skill-detail");
const skillType = document.querySelector("#skill-type");
const skillCount = document.querySelector(".skill-count");

const skillsDisplay = document.querySelector(".skills-display");
const skillsSection = document.querySelector(".skills-section");

if (skillLogo && skillName && skillDetail && skillType && skillCount && skillsSection) {

    let currentIndex = 0;
    let rotationTimer = null;

    function showSkill(index) {

        const skill = rotatingSkills[index];

        skillsDisplay.classList.remove("skill-transition");
        void skillsDisplay.offsetWidth;
        skillsDisplay.classList.add("skill-transition");
        skillLogo.style.animation = "none";
        void skillLogo.offsetWidth;
        skillLogo.style.animation = "logoReveal 0.8s ease both";
        skillLogo.className = skill.icon;
        skillLogo.style.color = skill.color;

        skillName.textContent = skill.name;

       skillName.style.animation = "none";
        void skillName.offsetWidth;
        skillName.style.animation = "textReveal 0.8s ease both";
        skillName.style.color = skill.color;
         skillLogo.style.animation =
        "logoReveal 0.8s ease both, logoGlow 2s ease-in-out infinite";
        skillDetail.textContent = skill.description;
        skillType.textContent = skill.category;

        skillCount.textContent =
            String(index + 1).padStart(2, "0") + " / 13";
            const progressBar = document.querySelector(".skills-progress-bar");

if (progressBar) {
    progressBar.style.transition = "none";
    progressBar.style.width = "0%";

    void progressBar.offsetWidth;

    progressBar.style.transition = "width 2.2s linear";
    progressBar.style.width = "100%";
}
    }

   

    showSkill(currentIndex);

    const skillsObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                if (!rotationTimer) {
                    rotationTimer = setInterval(() => {

                        currentIndex =
                            (currentIndex + 1) % rotatingSkills.length;

                        showSkill(currentIndex);

                    }, 2200);
                }

            } else {

                clearInterval(rotationTimer);
                rotationTimer = null;

            }

        });

    }, {
        threshold: 0.3
    });

    skillsObserver.observe(skillsSection);
}
    // showSkill(currentIndex);

    // setInterval(() => {
    //     currentIndex = (currentIndex + 1) % rotatingSkills.length;
    //     showSkill(currentIndex);
    // }, 2200);

    // PROJECT 3D PORTRAIT

const projectProfile = document.querySelector(".projects-profile");

if (projectProfile) {

    projectProfile.addEventListener("mousemove", (e) => {

        const rect = projectProfile.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 15;
        const rotateX = ((centerY - y) / centerY) * 15;

        projectProfile.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    projectProfile.addEventListener("mouseleave", () => {

        projectProfile.style.transform =
            "rotateX(0deg) rotateY(0deg)";

    });

}

// SHOWCASE CARD 3D MOUSE INTERACTION

const showcaseCard = document.querySelector(".project-cards");

if (showcaseCard) {

    showcaseCard.addEventListener("mousemove", (e) => {

        const rect = showcaseCard.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 12;
        const rotateX = ((centerY - y) / centerY) * 12;

        const activeCard = showcaseCard.querySelector(".show-card");

        if (activeCard) {
            activeCard.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        }

    });

    showcaseCard.addEventListener("mouseleave", () => {

        const activeCard = showcaseCard.querySelector(".show-card");

        if (activeCard) {
            activeCard.style.transform = "";
        }

    });

}
// ==================================
// PROJECT SHOWCASE FUNCTIONALITY
// ==================================

const exploreProjectsBtn = document.getElementById("exploreProjectsBtn");
const projectIntro = document.querySelector(".projects-intro");
const projectShowcase = document.getElementById("projectShowcaseView");

const projectHeading = document.querySelector(".projects-container h2");
const projectDescriptionText = document.querySelector(".projects-description");
const projectControls = document.querySelector(".project-controls");

const projectCards = document.querySelectorAll(".project-card");

const previousProjectBtn = document.getElementById("previousProjectBtn");
const nextProjectBtn = document.getElementById("nextProjectBtn");
const projectCounter = document.getElementById("projectCounter");

const projectTitle = document.getElementById("projectTitle");
const projectDescription = document.getElementById("projectDescription");
const projectTechnology = document.getElementById("projectTechnology");

let currentProject = 0;

const projectData = [
    {
        title: "Student Management System",
        description: "A Java-based application designed to manage student information using Object-Oriented Programming.",
        technology: "Java • OOP"
    },
    {
        title: "Job Application Management System",
        description: "A Java application designed to manage job applications using OOP concepts and ArrayList.",
        technology: "Java • OOP • ArrayList"
    },
    {
        title: "Learn to Lead",
        description: "An academic project focused on developing ideas and creating meaningful learning experiences.",
        technology: "Academic Project"
    },
    {
        title: "Crop Monitoring System",
        description: "An academic project focused on monitoring crops and exploring technology-based agricultural solutions.",
        technology: "Academic Project"
    },
    {
        title: "Linux System Health Monitor",
        description: "A Linux-based monitoring project that checks system health using Bash scripting.",
        technology: "Linux • Bash"
    }
];


// SHOW SELECTED PROJECT

function showProject(index) {

    projectCards.forEach(card => {
        card.style.display = "none";
        card.classList.remove("show-card");
    });

    const activeCard = projectCards[index];

    activeCard.style.display = "block";

    void activeCard.offsetWidth;

    activeCard.classList.add("show-card");

    // UPDATE PROJECT DETAILS

    
    projectTechnology.textContent = projectData[index].technology;

    // RIGHT TO LEFT LETTER REVEAL

    const text = projectData[index].description;

    projectDescription.innerHTML = "";

    [...text].forEach((letter, i) => {

        const span = document.createElement("span");

        span.textContent = letter === " " ? "\u00A0" : letter;

        span.style.display = "inline-block";
        span.style.opacity = "0";
        span.style.transform = "translateX(25px)";
        span.style.transition =
            "opacity 0.35s ease, transform 0.35s ease";

        span.style.transitionDelay = `${i * 0.025}s`;

        projectDescription.appendChild(span);

        requestAnimationFrame(() => {
            span.style.opacity = "1";
            span.style.transform = "translateX(0)";
        });

    });

}

// RESET PROJECT PAGE

function resetProjectPage() {

    projectIntro.style.display = "grid";
    projectHeading.style.display = "";
    projectDescriptionText.style.display = "";
    projectControls.style.display = "";

    projectShowcase.style.display = "none";

}

// EXPLORE BUTTON

if (exploreProjectsBtn && projectShowcase) {

    exploreProjectsBtn.addEventListener("click", () => {

        projectIntro.style.display = "none";
        projectHeading.style.display = "none";
        projectDescriptionText.style.display = "none";
        projectControls.style.display = "none";

        projectShowcase.style.display = "grid";

        currentProject = 0;
        showProject(currentProject);

        projectShowcase.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });
}


// NEXT PROJECT

if (nextProjectBtn) {

    nextProjectBtn.addEventListener("click", () => {

        currentProject =
            (currentProject + 1) % projectCards.length;

        showProject(currentProject);

    });

}


// PREVIOUS PROJECT

if (previousProjectBtn) {

    previousProjectBtn.addEventListener("click", () => {

        currentProject =
            (currentProject - 1 + projectCards.length) %
            projectCards.length;

        showProject(currentProject);

    });

}
// JOURNEY CARDS 3D TILT

document.querySelectorAll(".journey-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 25;
        const rotateY = (x - centerX) / 25;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});
// JOURNEY CARDS 3D TILT

const journeyCards = document.querySelectorAll(".journey-card");

journeyCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 25;
        const rotateY = (x - centerX) / 25;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

    });

});
