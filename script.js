(() => {
  const config = window.SITE_CONFIG;

  if (config) {
    document.querySelectorAll("[data-config]").forEach((element) => {
      const value = config[element.dataset.config];
      if (typeof value === "string") element.textContent = value;
    });

    document.querySelectorAll("[data-email-link]").forEach((element) => {
      element.href = `mailto:${config.email}`;
    });
    document.querySelectorAll("[data-phone-link]").forEach((element) => {
      element.href = `tel:+${config.phoneWhatsApp}`;
    });
    document.querySelectorAll("[data-whatsapp-link]").forEach((element) => {
      element.href = `https://wa.me/${config.phoneWhatsApp}`;
    });

    const brandMark = config.businessName.trim().charAt(0).toUpperCase();
    document.querySelectorAll(".brand-mark").forEach((element) => {
      element.textContent = brandMark || "N";
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const form = document.querySelector("[data-contact-form]");
  if (form && config) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const values = new FormData(form);
      const subject = `Pesan dari ${String(values.get("name")).trim()}`;
      const body = [
        `Nama: ${String(values.get("name")).trim()}`,
        `Email: ${String(values.get("email")).trim()}`,
        "",
        String(values.get("message")).trim()
      ].join("\n");
      const mailto = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const note = form.querySelector("[data-form-note]");
      if (note) note.textContent = "Aplikasi email sedang dibuka. Tinjau pesan Anda lalu kirim dari aplikasi tersebut.";
      window.location.href = mailto;
    });
  }
})();
