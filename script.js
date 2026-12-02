// Dark mode button
const themeButton = document.getElementById("themeButton");

if (themeButton) {
    const savedTheme = localStorage.getItem("portfolioTheme");
    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    themeButton.addEventListener("click", function () {
        let currentTheme = document.documentElement.getAttribute("data-theme");

        if (currentTheme === "dark") {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.setItem("portfolioTheme", "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("portfolioTheme", "dark");
        }
    });
}

// Project information stored in an array
const projects = [
    { id: 1, title: "Personal Website", description: "A simple personal website.", tech: ["HTML", "CSS"], year: 2026, link: "#" },
    { id: 2, title: "Calculator", description: "A basic calculator project.", tech: ["HTML", "CSS", "JavaScript"], year: 2026, link: "#" },
    { id: 3, title: "Student Portal", description: "A student information page.", tech: ["HTML", "CSS"], year: 2025, link: "#" },
    { id: 4, title: "Weather Layout", description: "A weather website design.", tech: ["HTML", "CSS", "JavaScript"], year: 2025, link: "#" },
    { id: 5, title: "Quiz App", description: "A small question and answer app.", tech: ["JavaScript", "CSS"], year: 2026, link: "#" },
    { id: 6, title: "To Do List", description: "A list to manage daily tasks.", tech: ["HTML", "JavaScript"], year: 2026, link: "#" }
];

const projectList = document.getElementById("projectList");

function showProjects() {
    if (!projectList) return;

    const searchInput = document.getElementById("projectSearch").value.toLowerCase();
    const selectedTech = document.getElementById("techFilter").value;

    projectList.textContent = "";
    let total = 0;

    for (let i = 0; i < projects.length; i++) {
        const project = projects[i];
        const titleMatches = project.title.toLowerCase().includes(searchInput);
        const techMatchesSearch = project.tech.join(" ").toLowerCase().includes(searchInput);
        const filterMatches = selectedTech === "all" || project.tech.includes(selectedTech);

        if ((titleMatches || techMatchesSearch) && filterMatches) {
            const card = document.createElement("article");
            card.className = "card";

            const heading = document.createElement("h2");
            heading.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const technologies = document.createElement("p");
            technologies.textContent = "Technologies: " + project.tech.join(", ");

            const year = document.createElement("p");
            year.textContent = "Year: " + project.year;

            const link = document.createElement("a");
            link.href = project.link;
            link.textContent = "View project";

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(technologies);
            card.appendChild(year);
            card.appendChild(link);
            projectList.appendChild(card);
            total++;
        }
    }

    document.getElementById("projectCount").textContent = total + " project(s) found";

    if (total === 0) {
        projectList.textContent = "No projects found";
    }
}

if (projectList) {
    document.getElementById("projectSearch").addEventListener("input", showProjects);
    document.getElementById("techFilter").addEventListener("change", showProjects);
    showProjects();
}

// Contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();
        const consent = document.getElementById("consent").checked;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("subjectError").textContent = "";
        document.getElementById("messageError").textContent = "";
        document.getElementById("consentError").textContent = "";
        document.getElementById("formResult").textContent = "";

        let valid = true;

        if (name.length < 3) {
            document.getElementById("nameError").textContent = "Name must have at least 3 characters.";
            valid = false;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Enter a valid email.";
            valid = false;
        }

        if (subject === "") {
            document.getElementById("subjectError").textContent = "Please choose a subject.";
            valid = false;
        }

        if (message.length < 20) {
            document.getElementById("messageError").textContent = "Message must have at least 20 characters.";
            valid = false;
        }

        if (!consent) {
            document.getElementById("consentError").textContent = "Please give your consent.";
            valid = false;
        }

        if (valid) {
            document.getElementById("formResult").textContent = "Thank you! Your message is ready.";
            document.getElementById("formResult").className = "success";
            contactForm.reset();
        }
    });
}
