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

  function initializeNetworkWarriorRadio() {
    const audio = document.getElementById("nw-audio");
    const playlist = document.getElementById("nw-playlist");
    if (!audio || !playlist) return;

    const tracks = [
      { title: "Troubleshoot The Game", src: "Troubleshoot_The_Game.mp3", focus: "Systematic fault isolation and step-by-step verification." },
      { title: "Where They Walk", src: "Where_They_Walk.mp3", focus: "Keep moving forward through the network." },
      { title: "Double Lane Highway", src: "Double_Lane_Highway.mp3", focus: "Traffic flow, routes, and reliable connections." },
      { title: "No Shortcuts", src: "No_Shortcuts.mp3", focus: "Strong security starts with sound fundamentals." },
      { title: "Open Up Them Ports", src: "Open_Up_Them_Ports.mp3", focus: "Ports, protocols, and the services that use them." },
      { title: "Red Clay Grid", src: "Red_Clay_Grid.mp3", focus: "Network engineering with Georgia roots." },
      { title: "Seven Steps to Flow", src: "Seven_Steps_to_Flow.mp3", focus: "A deliberate, step-by-step approach to the work." },
      { title: "Slice Up The Block", src: "Slice_Up_The_Block.mp3", focus: "Subnetting and organizing network space." },
      { title: "One Way Street Drive", src: "One_Way_Street_Drive.mp3", focus: "Follow the traffic and troubleshoot the path." }
    ];
    const title = document.getElementById("nw-title");
    const focus = document.getElementById("nw-focus");
    const count = document.getElementById("nw-count");
    const playButton = document.getElementById("nw-play");
    const prevButton = document.getElementById("nw-prev");
    const nextButton = document.getElementById("nw-next");
    const seekBar = document.getElementById("nw-bar");
    const currentTime = document.getElementById("nw-cur");
    const duration = document.getElementById("nw-dur");
    const status = document.getElementById("nw-status");
    let activeIndex = 0;

    const formatTime = seconds => {
      if (!Number.isFinite(seconds)) return "0:00";
      const minutes = Math.floor(seconds / 60);
      return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
    };

    const setStatus = message => {
      if (status) status.textContent = message;
    };

    function renderPlaylist() {
      playlist.replaceChildren();
      tracks.forEach((track, index) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        const description = document.createElement("span");
        const name = document.createElement("span");
        const note = document.createElement("span");
        const number = document.createElement("span");

        button.type = "button";
        button.className = "w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-white/10 transition";
        button.setAttribute("aria-label", `Play track ${index + 1}: ${track.title}`);
        name.className = "block font-bold";
        name.textContent = track.title;
        note.className = "block mt-1 text-[11px] text-slate-400";
        note.textContent = track.focus;
        number.className = "shrink-0 font-mono text-[11px] text-slate-400";
        number.textContent = String(index + 1).padStart(2, "0");

        description.append(name, note);
        button.append(description, number);
        button.addEventListener("click", () => selectTrack(index, true));
        item.append(button);
        playlist.append(item);
      });
      updatePlaylistSelection();
    }

    function updatePlaylistSelection() {
      [...playlist.querySelectorAll("button")].forEach((button, index) => {
        const selected = index === activeIndex;
        button.setAttribute("aria-current", selected ? "true" : "false");
        button.classList.toggle("bg-white/10", selected);
        button.classList.toggle("text-emerald-300", selected);
      });
    }

    function selectTrack(index, autoplay) {
      activeIndex = (index + tracks.length) % tracks.length;
      const track = tracks[activeIndex];
      audio.pause();
      audio.src = track.src;
      audio.load();
      if (title) title.textContent = track.title;
      if (focus) focus.textContent = `Focus: ${track.focus}`;
      if (count) count.textContent = `Track ${activeIndex + 1} of ${tracks.length}`;
      if (currentTime) currentTime.textContent = "0:00";
      if (duration) duration.textContent = "0:00";
      if (seekBar) seekBar.value = "0";
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", `Play ${track.title}`);
      setStatus(`Selected “${track.title}”. Press play to listen.`);
      updatePlaylistSelection();

      // Start playback only after a user action so browser autoplay policies allow it.
      if (autoplay) {
        audio.play().catch(error => {
          setStatus(`Playback could not start: ${error.message || "check the audio file and browser permissions."}`);
        });
      }
    }

    renderPlaylist();
    audio.preload = "metadata";
    selectTrack(0, false);

    playButton?.addEventListener("click", () => {
      if (audio.paused) {
        // MP3 tracks are stored beside the site pages; assigning the selected file keeps paths local.
        audio.play().then(() => setStatus("Playing.")).catch(error => {
          setStatus(`Playback could not start: ${error.message || "check the audio file and browser permissions."}`);
        });
      } else {
        audio.pause();
      }
    });
    prevButton?.addEventListener("click", () => selectTrack(activeIndex - 1, true));
    nextButton?.addEventListener("click", () => selectTrack(activeIndex + 1, true));
    audio.addEventListener("play", () => {
      playButton.textContent = "⏸";
      playButton.setAttribute("aria-label", `Pause ${tracks[activeIndex].title}`);
      setStatus("Playing.");
    });
    audio.addEventListener("pause", () => {
      playButton.textContent = "▶";
      playButton.setAttribute("aria-label", `Play ${tracks[activeIndex].title}`);
    });
    audio.addEventListener("loadedmetadata", () => {
      if (duration) duration.textContent = formatTime(audio.duration);
    });
    audio.addEventListener("timeupdate", () => {
      if (currentTime) currentTime.textContent = formatTime(audio.currentTime);
      if (seekBar && Number.isFinite(audio.duration) && audio.duration > 0) {
        seekBar.value = String((audio.currentTime / audio.duration) * 100);
      }
    });
    audio.addEventListener("ended", () => selectTrack(activeIndex + 1, true));
    audio.addEventListener("error", () => {
      const errors = {
        1: "Playback was interrupted.",
        2: "The audio file could not be loaded.",
        3: "The audio file could not be decoded.",
        4: "This browser does not support this audio format."
      };
      setStatus(errors[audio.error?.code] || "Audio playback failed. Check the MP3 file and try again.");
    });
    seekBar?.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
      }
    });
  }

  initializeNetworkWarriorRadio();
  updateThemeButton();
})();
