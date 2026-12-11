// Labels that can appear at the top of a project, like "Role: Tech Lead".
const DETAIL_LABELS = ["Team size", "Dates", "Role", "Tech", "Link", "Video", "Poster"];

async function loadContent() {
	const response = await fetch("content.md");
	const text = await response.text();

	const content = parseContent(text);

	// index.html has a project list; project.html has a single write-up.
	if (document.getElementById("project-list")) {
		renderAbout(content.about);
		renderProjects(content.projects);
	} else if (document.getElementById("writeup")) {
		renderWriteup(content.projects);
	}
}

// Turns a project title into the short name used in its write-up link.
// "C.O.F.F.E.E. (Arcade, Simulation)" becomes "coffee".
function slugify(title) {
	return title
		.replace(/\(.*?\)/g, "")
		.toLowerCase()
		.replace(/[.'’]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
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
			section = { heading: line.slice(4), blocks: [] };
			project.sections.push(section);
		} else if (section !== null) {
			// Inside a "### " group, "- " lines are bullets and anything else is a paragraph.
			if (line.startsWith("- ")) {
				section.blocks.push({ type: "item", text: line.slice(2) });
			} else {
				section.blocks.push({ type: "paragraph", text: line });
			}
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

		const videoHtml = renderVideo(details["Video"], details["Poster"], project.title);

		const writeupHtml = project.sections.length > 0
			? `<a class="writeup-button" href="project.html?p=${slugify(project.title)}">Read the write-up →</a>`
			: "";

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
			${writeupHtml}
		`;
		container.appendChild(card);
	}
}

// Builds the player for a project's "Video:" line. The video can be either:
// - a path to a file in the site folder, like trailers/game.mp4
//   (a poster is an optional image shown before it plays), or
// - a YouTube link, like https://www.youtube.com/watch?v=ID or https://youtu.be/ID
function renderVideo(video, poster, title) {
	if (!video) {
		return "";
	}

	const youtubeId = getYouTubeId(video);
	if (youtubeId) {
		// youtube-nocookie.com doesn't set tracking cookies until the visitor presses play.
		return `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${youtubeId}" title="${title} trailer" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
	}

	const posterAttribute = poster ? ` poster="${encodeURI(poster)}"` : "";
	return `<video src="${encodeURI(video)}"${posterAttribute} controls preload="metadata" playsinline></video>`;
}

// Returns the video ID from a YouTube link, or null if it isn't one.
function getYouTubeId(link) {
	const match = link.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
	return match ? match[1] : null;
}

// Builds the HTML for a project's "### " groups: headings, paragraphs and bullet lists.
function renderSections(sections) {
	return sections.map(section => {
		let html = `<h3>${section.heading}</h3>`;
		let listOpen = false;

		for (const block of section.blocks) {
			if (block.type === "item" && !listOpen) {
				html += "<ul>";
				listOpen = true;
			} else if (block.type !== "item" && listOpen) {
				html += "</ul>";
				listOpen = false;
			}
			html += block.type === "item" ? `<li>${block.text}</li>` : `<p>${block.text}</p>`;
		}

		if (listOpen) {
			html += "</ul>";
		}
		return html;
	}).join("");
}

// Fills project.html with the write-up for the project named in the link, like project.html?p=coffee
function renderWriteup(projects) {
	const container = document.getElementById("writeup");
	const slug = new URLSearchParams(window.location.search).get("p");
	const project = projects.find(p => slugify(p.title) === slug);

	if (!project) {
		container.innerHTML = `<h2>Project not found</h2><p><a href="index.html#projects">Back to projects</a></p>`;
		return;
	}

	const details = project.details;
	const teamText = details["Team size"] === "1" ? "Solo" : `Team of ${details["Team size"]}`;
	const techHtml = details["Tech"]
		? `<p class="tech">${details["Tech"].split(",").map(t => t.trim()).join(" · ")}</p>`
		: "";

	document.title = `${project.title} | Mason McCann`;
	container.innerHTML = `
		<div class="card-header">
			<h2>${project.title}</h2>
			<span class="dates">${details["Dates"]}</span>
		</div>
		<p class="meta">${teamText} · ${details["Role"]}</p>
		${techHtml}
		${renderSections(project.sections)}
	`;
}

loadContent();
