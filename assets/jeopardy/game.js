(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const characterRoster = [
    { name: 'JJ', role: 'TEAM LEADER', image: 'assets/jeopardy/jj.webp', color: '#26d8ff' },
    { name: 'LIL BIT', role: 'TACTICAL SPECIALIST', image: 'assets/jeopardy/lilbit.webp', color: '#9d8cff' },
    { name: 'BUBBA', role: 'HEAVY ASSAULT', image: 'assets/jeopardy/bubba.webp', color: '#ffbd63' },
    { name: 'GIDEON', role: 'SQUAD SUPPORT', image: 'assets/jeopardy/gideon.webp', color: '#58e2b2' },
    { name: 'ELITE GUARD 1', role: 'ELITE GUARD', image: 'assets/jeopardy/elite_guard_01.webp', color: '#c4d6dc' },
    { name: 'ELITE GUARD 2', role: 'ELITE GUARD', image: 'assets/jeopardy/elite_guard_02.webp', color: '#9bb8b2' },
    { name: 'ELITE GUARD 3', role: 'ELITE GUARD', image: 'assets/jeopardy/elite_guard_03.webp', color: '#d1aa78' },
    { name: 'ELITE GUARD 4', role: 'ELITE GUARD', image: 'assets/jeopardy/elite_guard_04.webp', color: '#9aa6b3' },
    { name: 'MOTHER', role: 'FAMILY ROSTER', image: 'assets/jeopardy/family_mother.webp', color: '#eea483' },
    { name: 'FAMILY MEMBER 1', role: 'FAMILY ROSTER', image: 'assets/jeopardy/family_member_01.webp', color: '#d3a879' },
    { name: 'FAMILY MEMBER 2', role: 'FAMILY ROSTER', image: 'assets/jeopardy/family_member_02.webp', color: '#d99583' },
    { name: 'FAMILY MEMBER 3', role: 'FAMILY ROSTER', image: 'assets/jeopardy/family_member_03.webp', color: '#7bb8cf' },
    { name: 'FAMILY MEMBER 4', role: 'FAMILY ROSTER', image: 'assets/jeopardy/family_member_04.webp', color: '#c6af7d' }
  ];
  const players = characterRoster.slice(0, 4);

  // These are original study prompts written in a Network+ practice-test style.
  const categories = [
    { title: 'NETWORK FOUNDATIONS', clues: [
      { q: 'This device forwards Ethernet frames using a MAC address table.', a: ['A Layer 2 switch', 'A modem', 'A wireless controller', 'A DNS server'], correct: 0, why: 'A Layer 2 switch builds a MAC address table and forwards frames toward the matching destination port.' },
      { q: 'In this physical topology, every workstation connects to a central switch. A single workstation cable failure usually affects only that workstation.', a: ['Mesh', 'Bus', 'Star', 'Ring'], correct: 2, why: 'A star topology uses a central device. A single edge link can fail without taking down the other links.' },
      { q: 'A company needs to connect two IP subnets and choose a next hop based on the destination IP address. Which device performs this job?', a: ['Repeater', 'Router', 'Patch panel', 'Layer 1 hub'], correct: 1, why: 'Routers make Layer 3 forwarding decisions between IP networks.' },
      { q: 'A copper Ethernet run must support 1000BASE-T at the standard maximum channel distance. What is that maximum?', a: ['10 meters', '55 meters', '100 meters', '500 meters'], correct: 2, why: '1000BASE-T over a compliant twisted-pair channel supports up to 100 meters.' }
    ]},
    { title: 'IP ADDRESSING', clues: [
      { q: 'IPv4 addresses are how many bits long?', a: ['16 bits', '32 bits', '64 bits', '128 bits'], correct: 1, why: 'IPv4 addresses are 32 bits long, commonly written as four decimal octets.' },
      { q: 'Which prefix length matches the subnet mask 255.255.255.0?', a: ['/16', '/20', '/24', '/30'], correct: 2, why: 'The mask has 24 network bits set to 1, so it is written /24.' },
      { q: 'A subnet uses a /27 prefix. How many usable IPv4 host addresses does a typical subnet provide?', a: ['14', '30', '32', '62'], correct: 1, why: 'A /27 leaves 5 host bits: 32 total addresses, minus the network and broadcast addresses, gives 30 usable hosts.' },
      { q: 'A host is configured as 192.168.10.70/26. Which subnet contains it?', a: ['192.168.10.0/26', '192.168.10.32/26', '192.168.10.64/26', '192.168.10.128/26'], correct: 2, why: 'A /26 advances in blocks of 64. The .70 address belongs to the .64–.127 block.' }
    ]},
    { title: 'PORTS & PROTOCOLS', clues: [
      { q: 'Which port does DNS use?', a: ['22', '53', '110', '3389'], correct: 1, why: 'DNS uses port 53 over UDP for most queries and can use TCP for larger responses and zone transfers.' },
      { q: 'Which TCP port is the standard default for HTTPS web traffic?', a: ['25', '80', '443', '445'], correct: 2, why: 'HTTPS commonly uses TCP port 443.' },
      { q: 'A technician needs an encrypted command-line session to a network device. Which protocol and port are the standard choice?', a: ['Telnet on 23', 'SSH on 22', 'FTP on 21', 'SNMP on 161'], correct: 1, why: 'SSH provides encrypted remote shell access and commonly listens on TCP port 22.' },
      { q: 'A monitoring system needs to synchronize device clocks with a time server. Which protocol and port are commonly used?', a: ['NTP on UDP 123', 'LDAP on TCP 389', 'SMTP on TCP 25', 'TFTP on UDP 69'], correct: 0, why: 'Network Time Protocol commonly uses UDP port 123.' }
    ]},
    { title: 'SECURITY & ACCESS', clues: [
      { q: 'Give users only the access needed for their work. This is:', a: ['Open access', 'Least privilege', 'Port mirroring', 'Implicit trust'], correct: 1, why: 'Least privilege limits permissions to what is necessary, reducing the impact of mistakes or compromised accounts.' },
      { q: 'A remote administrator must manage a switch over an untrusted network. Which protocol protects the login session with encryption?', a: ['Telnet', 'HTTP', 'SSH', 'TFTP'], correct: 2, why: 'SSH encrypts the remote management session. Telnet sends session data without encryption.' },
      { q: 'Which technology is commonly used to authenticate individual users or devices at an Ethernet switch port before granting network access?', a: ['802.1X', 'NAT', 'STP', 'QoS'], correct: 0, why: 'IEEE 802.1X provides port-based network access control and commonly works with an authentication server.' },
      { q: 'A company wants stronger protection for an employee wireless network using individual user credentials and a central authentication service. Which design best fits?', a: ['Open guest Wi-Fi', 'WPA2/WPA3-Enterprise with 802.1X', 'MAC filtering alone', 'WEP with a shared key'], correct: 1, why: 'Enterprise wireless authentication uses 802.1X and a central authentication service. MAC filtering alone is not strong authentication.' }
    ]},
    { title: 'TROUBLESHOOTING', clues: [
      { q: 'The Ethernet link light is off. Check this first:', a: ['The cable and port at both ends', 'The DNS search suffix', 'The browser cache', 'The server certificate'], correct: 0, why: 'Start at the physical layer: check the cable, port, and link state before moving up the stack.' },
      { q: 'Which command target checks the local TCP/IP stack without sending traffic to another device?', a: ['127.0.0.1', '8.8.8.8', 'The default gateway', 'The broadcast address'], correct: 0, why: 'The IPv4 loopback address 127.0.0.1 tests the local IP stack.' },
      { q: 'Which command helps identify the sequence of Layer 3 hops traffic follows toward a remote destination?', a: ['ipconfig', 'traceroute / tracert', 'nslookup', 'net use'], correct: 1, why: 'Traceroute (tracert on Windows) displays the routed path by probing successive hops.' },
      { q: 'Users report intermittent connectivity after a new unmanaged switch was added. The uplink has rising late collisions and poor throughput. Which setting should be checked first?', a: ['Duplex negotiation on both ends of the link', 'The DNS MX record', 'The workstation screen resolution', 'The NTP time zone'], correct: 0, why: 'A duplex mismatch can cause collisions and severe performance problems. Check both ends of the Ethernet link.' }
    ]}
  ];

  const incomingClues = [
    { category: 'INCOMING · DHCP FAILURE', q: 'A workstation configured for automatic addressing has only 169.254.18.40/16 and cannot reach its gateway. Other VLANs obtain leases normally. What is the best first network-side check?', a: ['Verify the DHCP scope and relay/helper path for this VLAN', 'Replace the workstation monitor', 'Disable DNS recursion', 'Change the NTP server'], correct: 0, why: '169.254/16 is IPv4 link-local addressing. In this scenario, check the affected VLAN’s DHCP scope and relay/helper path; the address alone does not prove the exact cause.', base: 400 },
    { category: 'INCOMING · ROUTE SELECTION', q: 'A router has routes for 10.40.0.0/16 and 10.40.8.0/21. A packet is destined for 10.40.11.25. Which route is selected?', a: ['10.40.0.0/16, because it was learned first', '10.40.8.0/21, because it is the more specific match', 'Both routes equally', 'Neither route can match'], correct: 1, why: 'Routers use longest-prefix matching. The /21 route is more specific than the /16 and includes 10.40.11.25.', base: 400 },
    { category: 'INCOMING · WIRELESS DESIGN', q: 'A warehouse has weak Wi-Fi in a metal-shelving aisle. The access point is already on a non-overlapping channel, but the signal is blocked by the shelving. Which change best addresses the coverage problem?', a: ['Add or reposition an access point after a site survey', 'Increase the DNS TTL', 'Enable port mirroring', 'Replace DHCP with static addressing'], correct: 0, why: 'Metal shelving attenuates radio signals. A site survey can guide access-point placement to improve coverage without guessing at channel changes.' },
    { category: 'INCOMING · SECURE SEGMENTATION', q: 'A business wants guest Wi-Fi users to reach the internet but never initiate connections to internal workstations. Which design best supports that goal?', a: ['Place guests in a separate VLAN and enforce an ACL or firewall policy', 'Use the same VLAN and hide the SSID', 'Give guests static IP addresses', 'Change the internal DNS hostname'], correct: 0, why: 'A separate guest VLAN creates a boundary; an ACL or firewall policy controls traffic between guest, internal, and internet networks.' }
  ];

  const state = {
    scores: players.map(() => 0),
    used: new Set(),
    active: null,
    incoming: false,
    incomingIndex: 0,
    normalCount: 0,
    buzzed: null,
    wrong: new Set(),
    locked: false,
    selectingSeat: null,
    seconds: 30,
    answerSeconds: 30,
    timer: null,
    flashTimer: null,
    incomingDelay: null,
    toastTimer: null
  };

  const board = $('board');
  const buzzRoot = $('buzzButtons');
  const boardCells = new Map();
  const answerLetters = ['A', 'B', 'C', 'D'];
  const stagePortraits = [];

  function renderBoard() {
    board.innerHTML = '';
    boardCells.clear();
    categories.forEach((category, categoryIndex) => {
      const header = document.createElement('div');
      header.className = 'category-heading';
      header.textContent = category.title;
      header.setAttribute('role', 'columnheader');
      board.appendChild(header);
    });
    for (let row = 0; row < 4; row += 1) {
      categories.forEach((category, categoryIndex) => {
        const key = `${categoryIndex}-${row}`;
        const value = (row + 1) * 100;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'clue-tile';
        button.textContent = `$${value}`;
        button.setAttribute('role', 'gridcell');
        button.setAttribute('aria-label', `${category.title}, ${value} points`);
        button.addEventListener('click', () => openClue(categoryIndex, row));
        board.appendChild(button);
        boardCells.set(key, button);
      });
    }
    syncBoard();
  }

  function renderPlayers() {
    const playerRoot = $('players');
    const scoreRoot = $('scoreboard');
    playerRoot.innerHTML = '';
    scoreRoot.innerHTML = '';
    players.forEach((player, index) => {
      const podium = document.createElement('button');
      podium.type = 'button';
      podium.className = 'player-podium';
      podium.style.setProperty('--player-color', player.color);
      podium.setAttribute('aria-label', `${player.name}, seat ${index + 1}; click to choose a character; use the question window to buzz in`);
      podium.innerHTML = `<span class="player-portrait"><img src="${player.image}" alt="${player.name}" loading="eager"></span><span class="player-copy"><span class="player-number">SEAT 0${index + 1}</span><span class="player-name">${player.name}</span><span class="player-role">${player.role}</span></span><span class="player-points" id="podiumScore${index}">$0</span>`;
      podium.addEventListener('click', () => {
        if (!$('questionModal').hidden) buzz(index);
        else if ($('characterModal').hidden) openCharacterPicker(index);
      });
      podium.dataset.player = String(index);
      playerRoot.appendChild(podium);

      const score = document.createElement('div');
      score.className = 'score-row';
      score.style.setProperty('--player-color', player.color);
      score.innerHTML = `<img src="${player.image}" alt="" loading="eager"><div><div class="score-name">${player.name}</div><div class="score-role">SEAT 0${index + 1}</div></div><div class="score-value" id="scoreValue${index}">$0</div>`;
      score.dataset.player = String(index);
      scoreRoot.appendChild(score);
    });
    renderBuzzButtons();
    updateScores();
  }

  function renderBuzzButtons() {
    buzzRoot.replaceChildren();
    players.forEach((player, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'buzz-button';
      button.textContent = `SEAT 0${index + 1} · ${player.name} — BUZZ IN`;
      button.setAttribute('aria-label', `Seat ${index + 1}, ${player.name}, buzz in`);
      button.addEventListener('click', () => buzz(index));
      buzzRoot.appendChild(button);
    });
    syncBuzzButtons();
  }

  function syncBuzzButtons() {
    Array.from(buzzRoot.children).forEach((button, index) => {
      button.disabled = $('questionModal').hidden
        || state.locked
        || state.buzzed !== null
        || state.wrong.has(index);
    });
  }

  function openCharacterPicker(seatIndex) {
    state.selectingSeat = seatIndex;
    $('characterPickerTitle').textContent = `Choose a character for Seat 0${seatIndex + 1}`;
    const grid = $('characterGrid');
    grid.innerHTML = '';
    characterRoster.forEach((character) => {
      const isCurrent = players[seatIndex] === character;
      const isTaken = players.some((player, index) => index !== seatIndex && player === character);
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.className = 'character-choice';
      choice.style.setProperty('--player-color', character.color);
      choice.disabled = isTaken;
      choice.setAttribute('aria-label', `${character.name}${isCurrent ? ', current character' : isTaken ? ', already selected' : ', select character'}`);
      choice.innerHTML = `<span class="character-choice-state">${isCurrent ? 'CURRENT' : isTaken ? 'IN USE' : 'SELECT'}</span><img src="${character.image}" alt="${character.name}" loading="eager"><span class="character-choice-name">${character.name}</span><span class="character-choice-role">${character.role}</span>`;
      choice.addEventListener('click', () => {
        if (choice.disabled || state.selectingSeat === null) return;
        players[state.selectingSeat] = character;
        const chosenSeat = state.selectingSeat;
        $('characterModal').hidden = true;
        state.selectingSeat = null;
        renderPlayers();
        updateStagePortrait(chosenSeat);
        toast(`${character.name} selected for Seat 0${chosenSeat + 1}.`);
      });
      grid.appendChild(choice);
    });
    $('characterModal').hidden = false;
    const current = grid.querySelector('.character-choice:not(:disabled)');
    current?.focus();
  }

  function closeCharacterPicker() {
    $('characterModal').hidden = true;
    state.selectingSeat = null;
  }

  function money(value) {
    return value < 0 ? `−$${Math.abs(value).toLocaleString()}` : `$${value.toLocaleString()}`;
  }

  function updateScores() {
    players.forEach((_, i) => {
      const score = money(state.scores[i]);
      const scoreEl = $(`scoreValue${i}`);
      const podiumScore = $(`podiumScore${i}`);
      if (scoreEl) scoreEl.textContent = score;
      if (podiumScore) podiumScore.textContent = score;
      const row = document.querySelector(`.score-row[data-player="${i}"]`);
      const podium = document.querySelector(`.player-podium[data-player="${i}"]`);
      row?.classList.toggle('buzzed', state.buzzed === i);
      row?.classList.toggle('active', state.buzzed === i);
      podium?.classList.toggle('buzzed', state.buzzed === i);
    });
  }

  function syncBoard() {
    categories.forEach((category, categoryIndex) => {
      category.clues.forEach((_, row) => {
        const button = boardCells.get(`${categoryIndex}-${row}`);
        if (button) button.disabled = state.used.has(`${categoryIndex}-${row}`) || Boolean(state.active);
      });
    });
  }

  function openClue(categoryIndex, row) {
    if (state.active || state.used.has(`${categoryIndex}-${row}`)) return;
    state.active = { ...categories[categoryIndex].clues[row], value: (row + 1) * 100, key: `${categoryIndex}-${row}`, category: categories[categoryIndex].title };
    state.incoming = false;
    showQuestion(state.active);
    syncBoard();
  }

  function showQuestion(clue) {
    clearInterval(state.timer);
    state.buzzed = null;
    state.wrong.clear();
    state.locked = false;
    state.seconds = state.answerSeconds;
    const card = document.querySelector('.question-card');
    card.classList.toggle('incoming-card-modal', state.incoming);
    $('questionCategory').textContent = clue.category;
    $('questionValue').textContent = money(clue.value);
    $('questionRound').textContent = state.incoming ? 'INCOMING · DOUBLE VALUE · ADVANCED' : `${clue.value <= 100 ? 'EASY QUICK CLUE' : clue.value >= 400 ? 'ADVANCED SCENARIO' : 'CORE PRACTICE'} · BUZZ TO ANSWER`;
    $('questionTitle').textContent = clue.q;
    $('questionStatus').textContent = 'First player to buzz in may answer.';
    $('questionStatus').className = 'question-status';
    $('explanation').hidden = true;
    $('continueButton').hidden = true;
    $('continueButton').textContent = 'RETURN TO BOARD';
    const options = $('answerGrid');
    options.innerHTML = '';
    clue.a.forEach((answer, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer-option';
      button.disabled = true;
      button.innerHTML = `<span class="answer-letter">${answerLetters[i]}</span><span>${answer}</span>`;
      button.addEventListener('click', () => submitAnswer(i));
      options.appendChild(button);
    });
    $('questionModal').hidden = false;
    syncBuzzButtons();
    startClock(state.answerSeconds);
  }

  function updateTimer() {
    $('timerText').textContent = String(Math.max(0, state.seconds));
    const bar = $('timerBar');
    bar.style.transform = `scaleX(${Math.max(0, state.seconds / state.answerSeconds)})`;
    bar.classList.toggle('low', state.seconds <= 6);
  }

  function startClock(seconds) {
    clearInterval(state.timer);
    state.seconds = seconds;
    updateTimer();
    state.timer = setInterval(() => {
      state.seconds -= 1;
      updateTimer();
      if (state.seconds <= 0) noTime();
    }, 1000);
  }

  function applyAnswerTime(seconds) {
    const value = Number(seconds);
    if (!Number.isInteger(value) || value < 10 || value > 180) {
      toast('Choose an answer time from 10 to 180 seconds.');
      return;
    }
    state.answerSeconds = value;
    $('clockStatus').textContent = `${value} seconds per clue and rebound`;
    if (!$('questionModal').hidden && !state.locked) startClock(value);
    toast(`Answer clock set to ${value} seconds.`);
  }

  function buzz(playerIndex) {
    if ($('questionModal').hidden || state.locked || state.buzzed !== null || state.wrong.has(playerIndex)) return;
    state.buzzed = playerIndex;
    updateScores();
    syncBuzzButtons();
    Array.from($('answerGrid').children).forEach((button) => { button.disabled = false; });
    $('questionStatus').textContent = `${players[playerIndex].name} buzzed in — choose A, B, C, or D.`;
    $('questionStatus').className = 'question-status status-amber';
    toast(`${players[playerIndex].name} is in — select an answer.`);
  }

  function submitAnswer(answerIndex) {
    if (state.locked || state.buzzed === null) return;
    const playerIndex = state.buzzed;
    const clue = state.active;
    const buttons = Array.from($('answerGrid').children);
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === clue.correct) button.classList.add('correct');
      if (index === answerIndex && answerIndex !== clue.correct) button.classList.add('wrong');
    });

    if (answerIndex === clue.correct) {
      state.locked = true;
      state.scores[playerIndex] += clue.value;
      $('questionStatus').textContent = `${players[playerIndex].name} is correct! +${money(clue.value)}`;
      $('questionStatus').className = 'question-status status-good';
      settleClue();
      return;
    }

    state.scores[playerIndex] -= state.incoming ? Math.round(clue.value / 2) : clue.value;
    state.wrong.add(playerIndex);
    state.buzzed = null;
    updateScores();
    syncBuzzButtons();
    $('questionStatus').textContent = state.incoming
      ? `${players[playerIndex].name} missed. −${money(Math.round(clue.value / 2))} — rebound is open.`
      : `${players[playerIndex].name} missed. −${money(clue.value)} — rebound is open.`;
    $('questionStatus').className = 'question-status status-bad';
    buttons.forEach((button) => { button.disabled = true; button.classList.remove('wrong'); });
    const remaining = players.length - state.wrong.size;
    if (remaining <= 0) {
      revealAnswer('No contestants remain. The clue is closed.');
      return;
    }
    startClock(state.answerSeconds);
  }

  function settleClue() {
    state.locked = true;
    clearInterval(state.timer);
    $('explanation').textContent = state.active.why;
    $('explanation').hidden = false;
    $('continueButton').hidden = false;
    $('continueButton').focus();
    syncBuzzButtons();
    updateScores();
  }

  function noTime() {
    if (state.locked) return;
    if (state.buzzed !== null) {
      const playerIndex = state.buzzed;
      state.scores[playerIndex] -= state.incoming ? Math.round(state.active.value / 2) : state.active.value;
      state.wrong.add(playerIndex);
      state.buzzed = null;
      updateScores();
      syncBuzzButtons();
      $('questionStatus').textContent = `${players[playerIndex].name} ran out of time. The remaining squad may rebound.`;
      $('questionStatus').className = 'question-status status-bad';
      Array.from($('answerGrid').children).forEach((button) => { button.disabled = true; });
      if (state.wrong.size < players.length) {
        startClock(state.answerSeconds);
        return;
      }
    }
    revealAnswer('Time is up. The clue is closed.');
  }

  function revealAnswer(message) {
    state.locked = true;
    clearInterval(state.timer);
    Array.from($('answerGrid').children).forEach((button, index) => {
      button.disabled = true;
      if (index === state.active.correct) button.classList.add('correct');
    });
    $('questionStatus').textContent = message;
    $('questionStatus').className = 'question-status';
    $('explanation').textContent = state.active.why;
    $('explanation').hidden = false;
    $('continueButton').hidden = false;
    $('continueButton').focus();
    syncBuzzButtons();
  }

  function continueGame() {
    if (!state.active) return;
    clearInterval(state.timer);
    $('questionModal').hidden = true;
    if (!state.incoming) {
      state.used.add(state.active.key);
      state.normalCount += 1;
    }
    const wasIncoming = state.incoming;
    state.active = null;
    state.incoming = false;
    state.buzzed = null;
    state.wrong.clear();
    state.locked = false;
    syncBuzzButtons();
    updateScores();
    syncBoard();

    if (!wasIncoming && state.normalCount >= 4) {
      state.normalCount = 0;
      state.incomingDelay = window.setTimeout(() => {
        state.incomingDelay = null;
        startIncoming();
      }, 350);
      return;
    }
    if (wasIncoming && boardIsComplete()) {
      finishGame();
    }
  }

  function boardIsComplete() {
    return state.used.size >= categories.length * 4;
  }

  function startIncoming() {
    if (state.active || $('questionModal').hidden === false) return;
    state.incoming = true;
    $('incomingCard').classList.add('armed');
    const flash = $('incomingFlash');
    flash.hidden = false;
    toast('INCOMING — a high-level challenge is breaking in.');
    state.flashTimer = window.setTimeout(() => {
      flash.hidden = true;
      const clue = incomingClues[state.incomingIndex % incomingClues.length];
      state.incomingIndex += 1;
      state.active = { ...clue, value: (clue.base || 400) * 2 };
      showQuestion(state.active);
      state.flashTimer = null;
    }, 1800);
  }

  function finishGame() {
    const highScore = Math.max(...state.scores);
    const winners = players.filter((_, i) => state.scores[i] === highScore).map((player) => player.name);
    const word = winners.length > 1 ? 'TIE' : 'WINNER';
    const msg = `${word} — ${winners.join(' & ')} · ${money(highScore)}`;
    $('boardTitle').textContent = 'Match Complete';
    const old = document.querySelector('.game-over');
    old?.remove();
    const label = document.createElement('div');
    label.className = 'game-over';
    label.textContent = `${msg} · Start a new game to play again.`;
    $('board').after(label);
    $('resetButton').textContent = 'PLAY AGAIN';
  }

  function resetGame() {
    clearInterval(state.timer);
    clearTimeout(state.flashTimer);
    clearTimeout(state.incomingDelay);
    clearTimeout(state.toastTimer);
    state.flashTimer = null;
    state.incomingDelay = null;
    state.scores = players.map(() => 0);
    state.used.clear();
    state.active = null;
    state.incoming = false;
    state.incomingIndex = 0;
    state.normalCount = 0;
    state.buzzed = null;
    state.wrong.clear();
    state.locked = false;
    $('questionModal').hidden = true;
    $('incomingFlash').hidden = true;
    $('incomingCard').classList.remove('armed');
    syncBuzzButtons();
    $('boardTitle').textContent = 'Network+ Board';
    document.querySelector('.game-over')?.remove();
    $('resetButton').textContent = 'NEW GAME';
    renderBoard();
    updateScores();
    toast('New match ready. Choose a clue.');
  }

  function toast(message) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => el.classList.remove('visible'), 1900);
  }

  function installControls() {
    $('resetButton').addEventListener('click', resetGame);
    $('continueButton').addEventListener('click', continueGame);
    $('closeCharacterButton').addEventListener('click', closeCharacterPicker);
    $('characterModal').addEventListener('click', (event) => {
      if (event.target === $('characterModal')) closeCharacterPicker();
    });

    const timePreset = $('timePreset');
    const customSeconds = $('customSeconds');
    timePreset.addEventListener('change', () => {
      const isCustom = timePreset.value === 'custom';
      customSeconds.hidden = !isCustom;
      if (isCustom) customSeconds.focus();
      else applyAnswerTime(timePreset.value);
    });
    $('applyTime').addEventListener('click', () => {
      applyAnswerTime(timePreset.value === 'custom' ? customSeconds.value : timePreset.value);
    });
    customSeconds.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') applyAnswerTime(customSeconds.value);
    });

    const song = $('themeSong');
    const musicButton = $('musicButton');
    song.volume = 0.65;
    musicButton.addEventListener('click', async () => {
      if (song.paused) {
        try {
          await song.play();
          musicButton.textContent = '♪ PAUSE MUSIC';
          musicButton.setAttribute('aria-pressed', 'true');
        } catch (error) {
          toast('The supplied MP4 audio could not play in this browser.');
        }
      } else {
        song.pause();
        musicButton.textContent = '♪ PLAY MUSIC';
        musicButton.setAttribute('aria-pressed', 'false');
      }
    });
    song.addEventListener('error', () => {
      musicButton.textContent = '♪ MUSIC UNAVAILABLE';
      musicButton.setAttribute('aria-pressed', 'false');
    });

    document.addEventListener('keydown', (event) => {
      if (!$('characterModal').hidden) {
        if (event.key === 'Escape') closeCharacterPicker();
        return;
      }
      if ($('questionModal').hidden) return;
      if (/^[1-4]$/.test(event.key)) {
        event.preventDefault();
        buzz(Number(event.key) - 1);
      } else if (/^[a-d]$/i.test(event.key)) {
        event.preventDefault();
        const index = answerLetters.indexOf(event.key.toUpperCase());
        submitAnswer(index);
      }
    });
  }

  function updateStagePortrait(seatIndex) {
    if (!window.THREE || !stagePortraits[seatIndex]) return;
    const loader = new window.THREE.TextureLoader();
    loader.load(players[seatIndex].image, (texture) => {
      texture.colorSpace = window.THREE.SRGBColorSpace;
      const material = stagePortraits[seatIndex];
      if (material.map) material.map.dispose();
      material.map = texture;
      material.needsUpdate = true;
    });
  }

  function build3DStage() {
    if (!window.THREE) return;
    try {
      const THREE = window.THREE;
      const host = $('scene3d');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(43, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 6.8, 22);
      camera.lookAt(0, 2, -1.2);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      host.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0x9cdfff, 0x07101c, 1.75));
      const cyanLight = new THREE.PointLight(0x14cfff, 34, 23, 2);
      cyanLight.position.set(-7, 6, 3);
      scene.add(cyanLight);
      const amberLight = new THREE.PointLight(0xff9d44, 17, 20, 2);
      amberLight.position.set(8, 5, -2);
      scene.add(amberLight);
      const overhead = new THREE.DirectionalLight(0xd6f5ff, 1.5);
      overhead.position.set(0, 12, 8);
      scene.add(overhead);

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(48, 38), new THREE.MeshStandardMaterial({ color: 0x071725, metalness: .5, roughness: .62 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -.1, 1);
      scene.add(floor);
      const grid = new THREE.GridHelper(42, 30, 0x158bb2, 0x0d354a);
      grid.position.set(0, -.06, 1);
      grid.material.transparent = true;
      grid.material.opacity = .32;
      scene.add(grid);

      const wall = new THREE.Mesh(new THREE.BoxGeometry(28, 11, .55), new THREE.MeshStandardMaterial({ color: 0x081b2b, metalness: .42, roughness: .58, emissive: 0x061827 }));
      wall.position.set(0, 5, -9);
      scene.add(wall);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(15, 5.7, .26), new THREE.MeshStandardMaterial({ color: 0x07152b, emissive: 0x075077, emissiveIntensity: .5, metalness: .28, roughness: .35 }));
      screen.position.set(0, 5.7, -8.6);
      scene.add(screen);
      const border = new THREE.Mesh(new THREE.BoxGeometry(15.35, 6.05, .18), new THREE.MeshStandardMaterial({ color: 0x0c80aa, emissive: 0x08bdeb, emissiveIntensity: .62, metalness: .5, roughness: .35 }));
      border.position.set(0, 5.7, -8.78);
      scene.add(border);
      const innerScreen = new THREE.Mesh(new THREE.BoxGeometry(14.85, 5.5, .12), new THREE.MeshStandardMaterial({ color: 0x061321, emissive: 0x041529, emissiveIntensity: .2 }));
      innerScreen.position.set(0, 5.7, -8.39);
      scene.add(innerScreen);

      const seatX = [-6.25, -2.1, 2.1, 6.25];
      const accentHex = [0x26d8ff, 0x9d8cff, 0xffbd63, 0x58e2b2];
      const textureLoader = new THREE.TextureLoader();
      const glowMeshes = [];
      players.forEach((player, i) => {
        const x = seatX[i];
        const color = accentHex[i];
        const platform = new THREE.Mesh(new THREE.BoxGeometry(3.5, .35, 3.25), new THREE.MeshStandardMaterial({ color: 0x0b2335, metalness: .54, roughness: .42, emissive: color, emissiveIntensity: .1 }));
        platform.position.set(x, .1, 3.5);
        scene.add(platform);
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.25, 2), new THREE.MeshStandardMaterial({ color: 0x102c40, metalness: .63, roughness: .36, emissive: color, emissiveIntensity: .18 }));
        plinth.position.set(x, .87, 3.45);
        scene.add(plinth);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.78, .07, 2.03), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.3 }));
        stripe.position.set(x, 1.48, 3.45);
        scene.add(stripe);
        glowMeshes.push(stripe);

        const portraitMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide });
        stagePortraits[i] = portraitMat;
        const portrait = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 2.32), portraitMat);
        portrait.position.set(x, 3.32, 2.39);
        scene.add(portrait);
        textureLoader.load(player.image, (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          portraitMat.map = texture;
          portraitMat.needsUpdate = true;
        });
        const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 2.5), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .07, side: THREE.DoubleSide }));
        halo.position.set(x, 3.32, 2.43);
        scene.add(halo);
      });

      const pillars = [-12.4, 12.4];
      pillars.forEach((x, i) => {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(.52, 8, .7), new THREE.MeshStandardMaterial({ color: i ? 0x152d3c : 0x0d3545, metalness: .44, roughness: .4, emissive: i ? 0x073244 : 0x07516a, emissiveIntensity: .58 }));
        pillar.position.set(x, 3.8, -4.4);
        scene.add(pillar);
      });

      let frame = 0;
      const render = () => {
        frame += 1;
        const pulse = .16 + (Math.sin(frame * .025) + 1) * .045;
        glowMeshes.forEach((mesh) => { mesh.material.emissiveIntensity = pulse * 4.2; });
        cyanLight.intensity = 31 + Math.sin(frame * .018) * 3;
        renderer.render(scene, camera);
        window.requestAnimationFrame(render);
      };
      render();
      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });
    } catch (error) {
      // The CSS-lit arena and podium portraits remain visible if WebGL is unavailable.
      console.info('3D stage fallback active.', error);
    }
  }

  renderBoard();
  renderPlayers();
  installControls();
  $('incomingCard').classList.add('armed');
  window.setTimeout(() => $('incomingCard').classList.remove('armed'), 900);
  $('incomingCard').classList.add('armed');
  build3DStage();
})();
