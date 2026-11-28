(() => {
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const sendButton = document.getElementById("sendButton");

  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.textContent = "";
    const apiBase = (window.AI_SMART_HUB_API || "").replace(/\/+$/, "");
    if (!apiBase || apiBase.includes("YOUR-RENDER-SERVICE")) {
      status.textContent = "The backend URL has not been configured yet. Please try again after deployment.";
      return;
    }
    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "The message could not be sent.");
      status.textContent = result.message || "Thank you! Your message was received by the demo API.";
      form.reset();
    } catch (error) {
      status.textContent = error.message || "Could not connect to the backend. Please try again.";
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send Message";
    }
  });
})();
