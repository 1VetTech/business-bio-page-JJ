(() => {
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("1vettech-theme");
  if (storedTheme === "dark") root.classList.add("dark");

  window.toggleGlobalTheme = function toggleGlobalTheme() {
    root.classList.toggle("dark");
    localStorage.setItem("1vettech-theme", root.classList.contains("dark") ? "dark" : "light");
    updateThemeButton();
  };

  function updateThemeButton() {
    const button = document.getElementById("themeToggleBtn");
    if (button) {
      const dark = root.classList.contains("dark");
      button.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
  }

  window.openPrivateDrawer = function openPrivateDrawer() {
    const backdrop = document.getElementById("privateDrawerBackdrop");
    const body = document.getElementById("privateDrawerBody");
    if (!backdrop || !body) return;

    backdrop.classList.remove("hidden");
    backdrop.classList.add("flex");
    body.innerHTML = `
      <div class="space-y-4">
        <p class="text-sm">Enter the local PIN to unlock private operations.</p>
        <input id="private-pin" type="password" inputmode="numeric" maxlength="8" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-950" placeholder="PIN" />
        <button type="button" id="private-unlock" class="w-full rounded-lg bg-brandNavy text-white px-4 py-2 text-sm font-bold">Unlock</button>
      </div>
    `;
    body.querySelector("#private-unlock").addEventListener("click", () => {
      const pin = body.querySelector("#private-pin").value;
      if (pin === "1101") {
        body.innerHTML = `
          <div class="space-y-3 text-sm">
            <h3 class="font-display text-lg">Private Operations</h3>
            <p>Local mission calendar and private operations are unlocked for this session.</p>
          </div>
        `;
        const lock = document.getElementById("calLockIcon");
        if (lock) lock.textContent = "🔓";
      } else {
        body.insertAdjacentHTML("beforeend", '<p class="mt-3 text-sm font-bold text-rose-600">Incorrect PIN.</p>');
      }
    });
  };

  window.closePrivateDrawer = function closePrivateDrawer() {
    const backdrop = document.getElementById("privateDrawerBackdrop");
    if (!backdrop) return;
    backdrop.classList.add("hidden");
    backdrop.classList.remove("flex");
  };

  window.selectOsiLayer = function selectOsiLayer(layer) {
    const detail = document.getElementById("osi-detail");
    if (detail) detail.textContent = `OSI Layer ${layer} selected`;
  };

  updateThemeButton();
})();
