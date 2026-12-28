// ETHIOPIA SMART NATIONS X
// Front-end navigation and demonstration workspaces.
// No real student, identity, government or payment data is stored here.

(() => {
  "use strict";

  const modules = {
    education: {
      title: "Education Management",
      description: "A workspace for school administration and academic services.",
      status: "Navigation is active. Student and teacher records, secure login, shared database and live reporting need a protected backend.",
      items: [
        ["Student Registration", "Register and maintain student profiles. A secure database and approval workflow are not connected yet."],
        ["Student Management", "A future roster for searching, updating and transferring student records."],
        ["Teacher Management", "A future directory for teacher profiles, assignments and permissions."],
        ["Attendance", "A future class attendance register with date and section selection."],
        ["Mark List & Grade Book", "A future grade book for semester marks, totals, averages, ranks and remarks."],
        ["Report Cards & Certificates", "A future print-ready report and certificate workspace."],
        ["School Finance", "A future fee and payment-verification workspace. Do not enter real payment details."],
        ["Parent & Student Portal", "A future portal for approved parent and student accounts."]
      ]
    },
    identity: {
      title: "Identity Services",
      description: "Identity-related information and verification concepts.",
      status: "Only the demonstration screen is active. Fayda or any official identity service requires formal authorization and a secure approved integration.",
      items: [
        ["Identity Service Overview", "Overview of proposed identity services."],
        ["Verification Workflow", "A placeholder for an authorized verification process."],
        ["Privacy & Consent", "A place for privacy notices, consent records and access rules."]
      ]
    },
    governance: {
      title: "Governance & Public Services",
      description: "A directory concept for public services and service requests.",
      status: "This is a demonstration only. No government office, case system or public-service database is connected.",
      items: [
        ["Public Service Directory", "A future directory of verified public services."],
        ["Service Requests", "A future workflow for submitting and tracking requests."],
        ["Feedback & Accountability", "A future channel for service feedback and oversight."]
      ]
    },
    innovation: {
      title: "Innovation & Digital Skills",
      description: "A workspace for technology, skills and innovation projects.",
      status: "The navigation is active. Learning content, project submissions and user accounts are not connected yet.",
      items: [
        ["Digital Skills", "A future digital learning and skills resource area."],
        ["Innovation Projects", "A future project directory and submission workflow."],
        ["Technology Resources", "A future collection of guides and learning resources."]
      ]
    }
  };

  const grid = document.getElementById("moduleGrid");
  const home = document.getElementById("homeView");
  const workspace = document.getElementById("moduleWorkspace");
  const title = document.getElementById("workspaceTitle");
  const description = document.getElementById("workspaceDescription");
  const links = document.getElementById("workspaceLinks");
  const status = document.getElementById("workspaceStatus");
  const back = document.getElementById("backHome");

  function openModule(key) {
    const module = modules[key];
    if (!module || !workspace) return;
    title.textContent = module.title;
    description.textContent = module.description;
    status.textContent = module.status;
    links.replaceChildren();

    module.items.forEach(([label, detail]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "workspace-link";
      button.textContent = label + "  →";
      button.addEventListener("click", () => openFeature(label, detail));
      links.appendChild(button);
    });

    home.hidden = true;
    grid.hidden = true;
    workspace.hidden = false;
    workspace.dataset.module = key;
    workspace.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openFeature(label, detail) {
    let panel = document.getElementById("featurePanel");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "featurePanel";
      panel.className = "feature-panel";
      panel.setAttribute("aria-live", "polite");
      workspace.appendChild(panel);
    }
    panel.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = label;
    const paragraph = document.createElement("p");
    paragraph.textContent = detail;
    const notice = document.createElement("p");
    notice.className = "feature-status";
    notice.textContent = "Status: demonstration screen only. No real records are saved or transmitted.";
    panel.append(heading, paragraph, notice);
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function goHome() {
    workspace.hidden = true;
    home.hidden = false;
    grid.hidden = false;
    const panel = document.getElementById("featurePanel");
    if (panel) panel.remove();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (grid) {
    grid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-module]");
      if (card) openModule(card.dataset.module);
    });
  }
  if (back) back.addEventListener("click", goHome);

  let installPrompt = null;
  const installButton = document.getElementById("installButton");
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    if (installButton) installButton.hidden = false;
  });
  if (installButton) {
    installButton.addEventListener("click", async () => {
      if (!installPrompt) {
        alert("Open your browser menu and choose Add to Home screen.");
        return;
      }
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      installButton.hidden = true;
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .catch((error) => console.error("ESNX service worker:", error));
    });
  }
})();
