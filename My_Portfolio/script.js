// Welcome message
console.log("Welcome to Vaishnavi's Portfolio!");

// Reveal elements when scrolling
const revealElements = document.querySelectorAll(
".section, .project-card, .experience-card, .skill-card"
);

const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("show");
}
});
}, {
threshold: 0.15
});

revealElements.forEach((element) => {
element.classList.add("reveal");
observer.observe(element);
});

// Typing animation
const words = [
"Web Development",
"Cybersecurity",
"Python Programming",
"Problem Solving"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
const typing = document.getElementById("typing");

if (!typing) return;

const currentWord = words[wordIndex];

if (deleting) {
    charIndex--;
} else {
    charIndex++;
}

typing.textContent = currentWord.substring(0, charIndex);

let speed = deleting ? 50 : 100;

if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1200;
} else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
}

setTimeout(typeEffect, speed);

}

typeEffect();

// Activity details
const activityDetails = {
niat: {
title: "NIAT Hackathon 2026",
description: "<p><strong>Team:</strong> NextGen</p> <p><strong>Project:</strong> SENTINEL – Secret Leak Detector</p> <p> Worked on a project focused on detecting potential secret leaks in source code. </p> <p><strong>Technologies:</strong> Flask, React, Tailwind CSS and SQLite.</p> <p><strong>Concepts:</strong> Regular Expressions and Shannon Entropy.</p>"
},

daa: {
    title: "DAA Hackathon",
    description: `
        <p><strong>Team:</strong> Chaos Crew</p>
        <p><strong>Problem:</strong> Longest Common Subsequence (LCS)</p>
        <p>
            Worked on an algorithmic problem involving
            comparison of daily activity-code logs.
        </p>
        <p><strong>Concepts:</strong> Dynamic Programming
        and Algorithm Design.</p>
    `
},

student: {
    title: "Student Result Management System",
    description: `
        <p><strong>Team:</strong> Trio</p>
        <p><strong>Technologies:</strong> Flask, Python,
        SQLite, HTML and CSS.</p>
        <p>
            A collaborative project focused on managing
            student academic records, marks and examination
            results through a web-based dashboard.
        </p>
    `
},

bwt: {
    title: "BWT Hackathon – TaskMaster Pro",
    description: `
        <p><strong>Project:</strong> Employee Task Management System</p>
        <p><strong>Technologies:</strong> MongoDB,
        Express.js, React.js and Node.js.</p>
        <p>
            A collaborative project focused on employee
            task assignment, progress tracking, priorities
            and task status management.
        </p>
        <p><strong>Status:</strong> In Progress</p>
    `
}

};

// Open activity popup
window.showActivity = function(activity) {
const details = activityDetails[activity];

if (!details) {
    console.error("Activity details not found:", activity);
    return;
}

const title = document.getElementById("activityTitle");
const description = document.getElementById("activityDescription");
const modal = document.getElementById("activityModal");

if (!title || !description || !modal) {
    console.error("Activity popup elements are missing.");
    return;
}

title.textContent = details.title;
description.innerHTML = details.description;

modal.style.display = "flex";

};

// Close activity popup
window.closeActivity = function() {
const modal = document.getElementById("activityModal");

if (modal) {
    modal.style.display = "none";
}

};

// Close popup when clicking outside
const modal = document.getElementById("activityModal");

if (modal) {
modal.addEventListener("click", function(event) {
if (event.target === modal) {
window.closeActivity();
}
});
}

// Close popup using Escape key
document.addEventListener("keydown", function(event) {
if (event.key === "Escape") {
window.closeActivity();
}
});
