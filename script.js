// Labels that can appear at the top of a project, like "Role: Tech Lead".
const DETAIL_LABELS = ["Team size", "Dates", "Role", "Tech", "Link", "Video", "Poster"];

async function loadContent() {
	const response = await fetch("content.md");
	const text = await response.text();

	const content = parseContent(text);
	renderAbout(content.about);
	renderProjects(content.projects);
}

// Turns the text of content.md into an object the render functions can use.
// It reads one line at a time and decides what each line is by how it starts.
function parseContent(text) {
	const about = [];
	const projects = [];

	let part = null;    // which "# " heading we are under: "about" or "projects"
	let project = null; // the project currently being filled in
	let section = null; // the "### " group currently being filled in

	for (const rawLine of text.split("\n")) {
		const line = rawLine.trim();

		if (line === "") {
			continue;
		}

		if (line.startsWith("# ")) {
			part = line.slice(2).toLowerCase();
		} else if (part === "about") {
			about.push(line);
		} else if (line.startsWith("## ")) {
			project = {
				title: line.slice(3),
				details: {},
				description: [],
				sections: []
			};
			section = null;
			projects.push(project);
		} else if (project === null) {
			continue;
		} else if (line.startsWith("### ")) {
			section = { heading: line.slice(4), items: [] };
			project.sections.push(section);
		} else if (line.startsWith("- ") && section !== null) {
			section.items.push(line.slice(2));
		} else if (isDetailLine(line)) {
			const colon = line.indexOf(":");
			const label = line.slice(0, colon);
			project.details[label] = line.slice(colon + 1).trim();
		} else {
			project.description.push(line);
		}
	}

	return { about, projects };
}

// True for lines like "Role: Tech Lead", where the part before the colon is a known label.
function isDetailLine(line) {
	const colon = line.indexOf(":");
	if (colon === -1) {
		return false;
	}
	return DETAIL_LABELS.includes(line.slice(0, colon));
}

function renderAbout(paragraphs) {
	const container = document.getElementById("about-text");
	container.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join("");
}

function renderProjects(projects) {
	const container = document.getElementById("project-list");

	for (const project of projects) {
		const details = project.details;

		const teamText = details["Team size"] === "1"
			? "Solo"
			: `Team of ${details["Team size"]}`;

		const descriptionHtml = project.description.map(p => `<p>${p}</p>`).join("");

		const techHtml = details["Tech"]
			? `<p class="tech">${details["Tech"].split(",").map(t => t.trim()).join(" · ")}</p>`
			: "";

		// A link is written in Markdown style: [Play on itch.io](https://...)
		const linkMatch = details["Link"] ? details["Link"].match(/^\[(.+)\]\((.+)\)$/) : null;
		const linkHtml = linkMatch
			? `<a href="${linkMatch[2]}">${linkMatch[1]}</a>`
			: "";

		// A video is a path to a file in the site folder, like trailers/game.mp4
		// A poster is an optional image shown before the video plays.
		const posterAttribute = details["Poster"]
			? ` poster="${encodeURI(details["Poster"])}"`
			: "";

		const videoHtml = details["Video"]
			? `<video src="${encodeURI(details["Video"])}"${posterAttribute} controls preload="metadata" playsinline></video>`
			: "";

		const sectionsHtml = project.sections.map(section => `
			<h4>${section.heading}</h4>
			<ul>${section.items.map(item => `<li>${item}</li>`).join("")}</ul>
		`).join("");

		const card = document.createElement("article");
		card.className = "project";
		card.innerHTML = `
			<div class="card-header">
				<h3>${project.title}</h3>
				<span class="dates">${details["Dates"]}</span>
			</div>
			<p class="meta">${teamText} · ${details["Role"]}</p>
			${videoHtml}
			${descriptionHtml}
			${techHtml}
			${linkHtml}
			<details>
				<summary>What I did</summary>
				${sectionsHtml}
			</details>
		`;
		container.appendChild(card);
	}
}

loadContent();
