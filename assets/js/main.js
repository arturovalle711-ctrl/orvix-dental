(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.ORVIX_CONFIG || {};
  const loadScriptOnce = (id, src, attrs = {}) => {
    if (document.getElementById(id)) return;
    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    Object.entries(attrs).forEach(([key, value]) => script.setAttribute(key, value));
    document.head.appendChild(script);
  };

  // Chat LeadConnector: el script de instalación se declara directamente
  // dentro de #chat-widget-host en index.html para que el proveedor lo
  // inicialice en su ubicación inline desde la carga inicial de la página.
  const chatModal = $("#chat-modal");
  const chatWidgetHost = $("#chat-widget-host");
  let chatLastFocus = null;

  const closeChat = () => {
    if (!chatModal || chatModal.hidden) return;
    document.body.classList.remove("chat-open", "modal-open");
    chatModal.hidden = true;
    chatModal.setAttribute("aria-hidden", "true");
    chatLastFocus?.focus?.();
  };

  const openChat = button => {
    if (!chatModal || !chatWidgetHost) return;
    if (modal && !modal.hidden) closeModal();
    chatLastFocus = button || document.activeElement;
    chatModal.hidden = false;
    chatModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("chat-open", "modal-open");
  };

  $$('[data-open-chat]').forEach(button => button.addEventListener('click', () => openChat(button)));
  $$('[data-close-chat]').forEach(button => button.addEventListener('click', closeChat));
  chatModal?.addEventListener('click', event => {
    if (event.target === chatModal) closeChat();
  });

  // El embed helper se carga una sola vez; el iframe real permanece en el modal.
  loadScriptOnce("digitalowner-form-embed",
    "https://link.digitalownersystem.com/js/form_embed.js");

  // El seguimiento se activa solo tras consentimiento explícito de analítica.
  /* const consentKey = "orvix-analytics-consent";
  const trackingId = config.trackingId || "tk_594acd9ea93d4fae8b400f0cfb126860";
  const banner = $("#cookie-banner");
  const loadTracking = () => loadScriptOnce("digitalowner-external-tracking",
    "https://link.digitalownersystem.com/js/external-tracking.js", {
      "data-tracking-id": trackingId
    });
  let consent = null;
  try { consent = localStorage.getItem(consentKey); } catch (_) { // almacenamiento restringido }
  if (consent === "accepted") loadTracking();
  if (!consent && banner) banner.hidden = false;
  $("#accept-cookies")?.addEventListener("click", () => {
    try { localStorage.setItem(consentKey, "accepted"); } catch (_) {}
    banner.hidden = true; loadTracking();
  });
  $("#reject-cookies")?.addEventListener("click", () => {
    try { localStorage.setItem(consentKey, "rejected"); } catch (_) {}
    banner.hidden = true;
  });
  */

  // Modal de citas: abre/cierra, Escape y retorno del foco.
  const modal = $("#calendar-modal");
  const openButtons = $$("[data-open-calendar]");
  const closeButtons = $$("[data-close-calendar]");
  let lastFocus = null;
  const openModal = () => {
    if (!modal) return;
    closeChat();
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("[data-close-calendar]", modal)?.focus();
  };
  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    lastFocus?.focus?.();
  };
  openButtons.forEach(button => button.addEventListener("click", openModal));
  closeButtons.forEach(button => button.addEventListener("click", closeModal));
  modal?.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeModal(); closeChat(); }
    if (event.key === "Tab" && modal && !modal.hidden) {
      const focusable = $$('button:not([disabled]), iframe, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
        .filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });

  // Menú móvil accesible.
  const menuButton = $(".menu-toggle");
  const nav = $("#main-nav");
  menuButton?.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    nav?.classList.toggle("open", !expanded);
  });
  $$("#main-nav a").forEach(link => link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  }));

  $("#year") && ($("#year").textContent = String(new Date().getFullYear()));
})();
