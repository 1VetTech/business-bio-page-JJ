(() => {
  const board = document.getElementById("tycoon-board");
  const rollButton = document.getElementById("ty-roll");
  const status = document.getElementById("ty-status");
  const log = document.getElementById("ty-log");
  const playersElement = document.getElementById("ty-players");
  const modal = document.getElementById("ty-modal");
  const modalBox = document.getElementById("ty-modal-box");

  if (!board || !rollButton) return;

  const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  const playerColors = ["#ef4444", "#2563eb", "#16a34a", "#f59e0b"];
  const playerNames = ["Alpha", "Bravo", "Charlie", "Delta"];

  const spaces = [
    ["START", "GO", "Collect $200"], ["Subnet", "VLAN 10"], ["Network+", "Trivia"],
    ["DHCP", "UDP 67"], ["Router", "Gateway"], ["Sys-Use", "Card"], ["Switch", "802.1Q"],
    ["Firewall", "Rule"], ["DNS", "UDP 53"], ["Subnet", "VLAN 20"], ["Router", "NAT"],
    ["Sys-Use", "Card"], ["Server", "$150"], ["Cable", "Fiber"], ["Network+", "Trivia"],
    ["ISP", "Internet"], ["DNS", "Record"], ["1VetTech", "Ad"], ["Firewall", "DMZ"],
    ["Switch", "Trunk"], ["TURN", "2P"], ["Network+", "Trivia"], ["VLAN", "VLAN 30"],
    ["DHCP", "Snooping"], ["Router", "Static Route"], ["Sys-Use", "Card"], ["Server", "$200"],
    ["VPN", "IPsec"], ["Wireless", "802.11"], ["1VetTech", "Ad"], ["Subnet", "CIDR"],
    ["Network+", "Trivia"], ["Switch", "Spanning Tree"], ["Sys-Use", "Card"], ["IDS", "IPS"],
    ["Firewall", "ACL"], ["DNS", "Resolution"], ["Router", "OSPF"], ["Subnet", "VLSM"],
    ["Network+", "Final"]
  ];

  const trivia = [
    ["Which OSI layer uses MAC addresses?", "Layer 2", "The Data Link layer (Layer 2)."],
    ["What protocol automatically assigns IP addresses?", "DHCP", "DHCP assigns IP configuration dynamically."],
    ["Which port is used by HTTPS?", "443", "HTTPS uses TCP port 443."],
    ["What device separates broadcast domains?", "Router", "Routers separate broadcast domains; VLAN-aware switches can create separate Layer 2 domains."],
    ["What does a VLAN trunk carry?", "Multiple VLANs", "802.1Q trunk links carry traffic for multiple VLANs."]
  ];

  const sysUseCards = [
    { title: "DHCP Snooping", text: "Enable DHCP Snooping on trusted access switches. +$100.", money: 100 },
    { title: "Rogue DHCP Server", text: "A rogue server answered first. Pay $75.", money: -75 },
    { title: "Clean Trunk", text: "Document every allowed VLAN. +$75.", money: 75 },
    { title: "Packet Storm", text: "Lost a troubleshooting round. Move back 3 spaces.", move: -3 },
    { title: "Zero Trust", text: "Verify each network segment. +$125.", money: 125 }
  ];

  let players = [];
  let currentPlayer = 0;
  let rolling = false;

  function buildBoard() {
    board.querySelectorAll(".ty-space").forEach((space) => space.remove());

    spaces.forEach(([title, detail], index) => {
      const space = document.createElement("div");
      space.className = "ty-space";
      space.dataset.position = String(index);

      if (index >= 0 && index <= 10) {
        space.style.gridRow = "11";
        space.style.gridColumn = String(index + 1);
      } else if (index <= 20) {
        space.style.gridRow = String(11 - (index - 10));
        space.style.gridColumn = "11";
      } else if (index <= 30) {
        space.style.gridRow = "1";
        space.style.gridColumn = String(11 - (index - 20));
      } else {
        space.style.gridRow = String(index - 29);
        space.style.gridColumn = "1";
      }

      space.innerHTML = `<span class="ty-space-index">${index}</span><strong>${title}</strong><small>${detail}</small><div class="ty-tokens"></div>`;
      board.appendChild(space);
    });
  }

  function renderPlayers() {
    if (!playersElement) return;
    playersElement.innerHTML = players.map((player, index) => `
      <div class="ty-player ${index === currentPlayer ? "active" : ""}" style="--player-color:${player.color}">
        <span class="ty-player-dot"></span>
        <strong>${player.name}</strong>
        <span>$${player.money}</span>
        <span>Space ${player.position}</span>
      </div>
    `).join("");

    document.querySelectorAll(".ty-tokens").forEach((container) => (container.innerHTML = ""));
    players.forEach((player) => {
      const space = board.querySelector(`[data-position="${player.position}"] .ty-tokens`);
      if (!space) return;
      const token = document.createElement("span");
      token.className = "ty-token";
      token.style.background = player.color;
      token.title = player.name;
      space.appendChild(token);
    });
  }

  function addLog(message) {
    if (!log) return;
    const entry = document.createElement("div");
    entry.textContent = message;
    log.prepend(entry);
  }

  function showModal(title, text, buttonText = "Continue") {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modalBox.innerHTML = `
      <h3 class="text-lg font-display text-brandNavy">${title}</h3>
      <p class="text-sm leading-relaxed">${text}</p>
      <button type="button" id="ty-modal-close" class="w-full px-4 py-2.5 rounded-xl bg-brandNavy text-white text-sm font-bold">${buttonText}</button>
    `;
    modalBox.querySelector("#ty-modal-close").addEventListener("click", closeModal);
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function handleSpace(player) {
    const [title] = spaces[player.position];

    if (title === "Network+") {
      const card = trivia[Math.floor(Math.random() * trivia.length)];
      showModal("Network+ Trivia", `<strong>${card[0]}</strong><br><br>Answer: ${card[1]}<br><small>${card[2]}</small>`);
      return;
    }

    if (title === "Sys-Use") {
      const card = sysUseCards[Math.floor(Math.random() * sysUseCards.length)];
      if (card.money) player.money += card.money;
      if (card.move) player.position = Math.max(0, player.position + card.move);
      showModal(card.title, card.text);
      addLog(`${player.name}: ${card.title} - ${card.text}`);
      return;
    }

    if (title === "1VetTech") {
      showModal("1VetTech Ad", "Solid networks are built with good segmentation, documentation, and disciplined testing.");
      player.money += 25;
      addLog(`${player.name} earned $25 from a 1VetTech field note.`);
      return;
    }

    if (title === "START" && player.position === 0) {
      return;
    }

    const payout = [40, 120, 200, 280, 320].includes(player.position) ? 50 : 0;
    if (payout) player.money += payout;
  }

  function finishTurn() {
    currentPlayer = (currentPlayer + 1) % players.length;
    renderPlayers();
    status.textContent = `${players[currentPlayer].name}'s turn`;
  }

  function rollDice() {
    if (rolling) return;
    rolling = true;
    rollButton.disabled = true;

    const die1 = Math.floor(Math.random() * 6) + 1;
    const die2 = Math.floor(Math.random() * 6) + 1;
    document.getElementById("ty-d1").textContent = diceFaces[die1 - 1];
    document.getElementById("ty-d2").textContent = diceFaces[die2 - 1];

    const player = players[currentPlayer];
    const total = die1 + die2;
    const previousPosition = player.position;
    player.position = (player.position + total) % spaces.length;
    if (player.position < previousPosition) {
      player.money += 200;
      addLog(`${player.name} passed START and collected $200.`);
    }

    status.textContent = `${player.name} rolled ${total}`;
    addLog(`${player.name} moved to ${spaces[player.position][0]} (${player.position})`);
    handleSpace(player);
    renderPlayers();

    window.setTimeout(() => {
      rolling = false;
      rollButton.disabled = false;
      finishTurn();
    }, 650);
  }

  window.resetTycoonGame = function resetTycoonGame(promptForPlayers = false) {
    let count = 2;
    if (promptForPlayers) {
      const choice = window.prompt("How many local players? Enter 2, 3, or 4.", "2");
      if (choice !== null) {
        const parsed = Number.parseInt(choice, 10);
        if ([2, 3, 4].includes(parsed)) count = parsed;
      }
    }

    players = Array.from({ length: count }, (_, index) => ({
      name: playerNames[index],
      color: playerColors[index],
      position: 0,
      money: 500
    }));
    currentPlayer = 0;
    if (log) log.innerHTML = "";
    closeModal();
    buildBoard();
    renderPlayers();
    status.textContent = `${players[0].name}'s turn`;
  };

  rollButton.addEventListener("click", rollDice);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  buildBoard();
  window.resetTycoonGame();
})();
