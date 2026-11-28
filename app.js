const output = document.getElementById("output");
const form = document.getElementById("cmd-form");
const input = document.getElementById("cmd-input");

const COMMANDS = {
  help: () =>
    "Available commands: <code>whoami</code>, <code>skills</code>, <code>projects</code>, <code>github</code>, <code>clear</code>",
  whoami: () =>
    "<strong>memomml</strong> — Full-Stack, Python, Java & AI/ML Developer based in Thailand.",
  skills: () =>
    "Languages: Python, Java, JavaScript/TypeScript, SQL | Stack: FastAPI, React, Next.js, Spring, PyTorch, Docker, Git",
  projects: () =>
    "1. py-devtools-cli (Python CLI)<br>2. neural-vision-lab (AI/ML Toolkit)<br>3. java-algo-engine (Java Algorithms)<br>4. cyber-dev-dashboard (Web UI)",
};

function appendLine(html, className = "") {
  const p = document.createElement("p");
  if (className) p.className = className;
  p.innerHTML = html;
  output.appendChild(p);
  output.scrollTop = output.scrollHeight;
}

async function fetchGitHubStats() {
  appendLine("Fetching live GitHub profile for <code>memomml</code>...", "muted");
  try {
    const res = await fetch("https://api.github.com/users/memomml");
    const data = await res.json();
    appendLine(
      `GitHub: <strong>${data.login}</strong> | Public Repos: <code>${data.public_repos}</code> | Followers: <code>${data.followers}</code>`
    );
  } catch (err) {
    appendLine(`Failed to fetch GitHub stats: ${err.message}`, "accent");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const cmd = input.value.trim().toLowerCase();
  if (!cmd) return;
  appendLine(`<span class="prompt">memomml@dev:~$</span> ${cmd}`);
  input.value = "";

  if (cmd === "clear") {
    output.innerHTML = "";
    return;
  }
  if (cmd === "github") {
    await fetchGitHubStats();
    return;
  }
  if (COMMANDS[cmd]) {
    appendLine(COMMANDS[cmd]());
  } else {
    appendLine(`Command not found: <code>${cmd}</code>. Try <code>help</code>.`, "accent");
  }
});
