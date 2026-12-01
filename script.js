async function loadProjects() {
    const response = await fetch("projects.json");
    const projects = await response.json();
    
    const container = document.getElementById("project-list");

    for (const project of projects) {
        const card = document.createElement("article");
        card.className = "project";
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p class="tech">${project.tech.join(" · ")} · ${project.team}</p>
            <a href="${project.link}">${project.linkText}</a>
        `;
        container.appendChild(card); 
    }
}

loadProjects();