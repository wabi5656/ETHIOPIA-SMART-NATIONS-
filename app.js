// ETHIOPIA SMART NATIONS X
// Main application script

let installPrompt = null;

const installButton = document.getElementById("installButton");

// Detect app installation availability
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();

  installPrompt = event;

  if (installButton) {
    installButton.hidden = false;
  }
});

// Install application
if (installButton) {
  installButton.addEventListener("click", async () => {
    if (!installPrompt) {
      alert("Use your browser menu and select Add to Home Screen.");
      return;
    }

    installPrompt.prompt();

    const result = await installPrompt.userChoice;

    if (result.outcome === "accepted") {
      console.log("ESNX installation accepted.");
    }

    installPrompt = null;
    installButton.hidden = true;
  });
}

// Detect successful installation
window.addEventListener("appinstalled", () => {
  console.log("ETHIOPIA SMART NATIONS X installed.");
});

// Register service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./service-worker.js");
      console.log("ESNX service worker registered.");
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}

console.log("ETHIOPIA SMART NATIONS X is ready.");
