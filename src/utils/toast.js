let toastContainer = null;
let toastId = 0;

function getContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toast-container";
    toastContainer.style.cssText = `
      position: fixed; top: 1.5rem; right: 1.5rem; z-index: 9999;
      display: flex; flex-direction: column; gap: 0.5rem; pointer-events: none;
    `;
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

function show(message, type = "success") {
  const container = getContainer();
  const id = ++toastId;

  const el = document.createElement("div");
  const colors = {
    success: "background:#10b981;",
    error: "background:#ef4444;",
    info: "background:#3b82f6;",
  };
  el.style.cssText = `
    ${colors[type] || colors.success}
    color:white; padding:0.75rem 1.25rem; border-radius:0.5rem;
    font-family:'Outfit',sans-serif; font-size:0.875rem; font-weight:500;
    box-shadow:0 4px 12px rgba(0,0,0,0.15); pointer-events:auto;
    transform:translateX(120%); transition:transform 0.3s ease;
    max-width:320px;
  `;
  el.textContent = message;
  container.appendChild(el);

  requestAnimationFrame(() => { el.style.transform = "translateX(0)"; });

  setTimeout(() => {
    el.style.transform = "translateX(120%)";
    setTimeout(() => el.remove(), 300);
  }, 3000);

  return id;
}

export const toast = {
  success: (msg) => show(msg, "success"),
  error: (msg) => show(msg, "error"),
  info: (msg) => show(msg, "info"),
};
