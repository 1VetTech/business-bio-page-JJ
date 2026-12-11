// ============================================================================
// assets/spanish-exam.js
// Holds the 2-month conversational exam & guided dialogue simulator.
// HOW TO ADD NEW CONVERSATION TURNS:
//   Add objects { speakerPrompt, speakerEn, hintEs, requiredAny: [...], sampleReply, coaching }
//   to any module's `turns` array in `window.ES_EXAM_SCENARIOS`.
// ============================================================================

window.ES_EXAM_SCENARIOS = {
  greetings: {
    scenarioTitle: '2-Month Exam Drill 1: Morning Greeting & Courtesy',
    goal: 'Greet someone politely, respond to "How are you?", and ask for a moment.',
    turns: [
      {
        speakerPrompt: '¡Buenos días! ¿Cómo estás hoy?',
        speakerEn: 'Good morning! How are you today?',
        hintEs: 'Try replying with "Buenos días" and how you are doing (e.g., "Muy bien, gracias").',
        requiredAny: ['buenos dias', 'buenos días', 'bien', 'hola'],
        sampleReply: '¡Buenos días! Estoy muy bien, gracias. ¿Y tú?',
        coaching: 'Pairing a time-of-day greeting with "bien, gracias" and "¿Y tú?" keeps the conversation natural.'
      },
      {
        speakerPrompt: 'Todo bien por aquí. Disculpa, ¿tienes un momento?',
        speakerEn: 'All good here. Excuse me, do you have a moment?',
        hintEs: 'Respond politely using "Sí" or "Por favor".',
        requiredAny: ['si', 'sí', 'por favor', 'claro', 'bueno'],
        sampleReply: 'Sí, claro. Por favor, dime.',
        coaching: '"Sí, claro" or "Por favor" is a smooth way to accept a request politely.'
      },
      {
        speakerPrompt: '¡Muchas gracias por tu ayuda! Mucho gusto.',
        speakerEn: 'Thank you very much for your help! Nice to meet you.',
        hintEs: 'Reply with "Mucho gusto" or "De nada".',
        requiredAny: ['mucho gusto', 'de nada', 'igualmente', 'gracias'],
        sampleReply: '¡Mucho gusto! De nada.',
        coaching: 'Closing with "Mucho gusto" or "De nada" wraps up polite introductions cleanly.'
      }
    ]
  },

  names: {
    scenarioTitle: '2-Month Exam Drill 2: Introductions & Origin',
    goal: 'Give your name using "Me llamo" or "Mi nombre es", state where you are from, and ask the other person.',
    turns: [
      {
        speakerPrompt: '¡Hola! ¿Cómo te llamas?',
        speakerEn: 'Hello! What is your name?',
        hintEs: 'Answer with "Me llamo..." or "Mi nombre es...".',
        requiredAny: ['me llamo', 'mi nombre', 'soy'],
        sampleReply: '¡Hola! Me llamo JJ. ¿Cómo te llamas?',
        coaching: '"Me llamo..." is the most natural way to introduce yourself in everyday Spanish.'
      },
      {
        speakerPrompt: 'Me llamo Sofía. ¿De dónde eres?',
        speakerEn: 'My name is Sofía. Where are you from?',
        hintEs: 'Answer with "Soy de..." (for example, "Soy de Georgia").',
        requiredAny: ['soy de', 'de georgia', 'de lagrange', 'de estados unidos'],
        sampleReply: 'Soy de Georgia, en Estados Unidos.',
        coaching: 'Use "Soy de + [place]" to state where you are from.'
      },
      {
        speakerPrompt: '¡Qué bien! ¿Cuál es tu nombre completo o apodo?',
        speakerEn: 'How nice! What is your name or nickname?',
        hintEs: 'Use "nombre" or "Me llamo" to confirm.',
        requiredAny: ['nombre', 'me llamo', 'jj', 'eric'],
        sampleReply: 'Mi nombre es Eric, y me dicen JJ.',
        coaching: 'Practicing both "Me llamo" and "Mi nombre es" prepares you for casual and formal chats.'
      }
    ]
  },

  directions: {
    scenarioTitle: '2-Month Exam Drill 3: Navigating Town & Directions',
    goal: 'Ask where a place is ("¿Dónde está...?") and respond with left ("izquierda"), right ("derecha"), or straight ("todo recto").',
    turns: [
      {
        speakerPrompt: 'Perdón, busco la biblioteca. ¿Sabes dónde está?',
        speakerEn: 'Excuse me, I am looking for the library. Do you know where it is?',
        hintEs: 'Give a direction using "derecha", "izquierda", "todo recto", or "cerca".',
        requiredAny: ['derecha', 'izquierda', 'recto', 'derecho', 'cerca', 'esquina', 'esta', 'está'],
        sampleReply: 'Sí, está todo recto y luego a la derecha.',
        coaching: 'Combining "todo recto" with "a la derecha" or "a la izquierda" gives clear step-by-step directions.'
      },
      {
        speakerPrompt: '¿Está lejos de aquí o cerca?',
        speakerEn: 'Is it far from here or close?',
        hintEs: 'Use "cerca" (close) or "esquina" (corner).',
        requiredAny: ['cerca', 'esquina', 'lejos', 'aqui', 'aquí'],
        sampleReply: 'Está muy cerca de aquí, en la esquina.',
        coaching: '"Cerca de aquí" lets the speaker know they do not need a long walk.'
      },
      {
        speakerPrompt: '¿Y el café está a la izquierda o a la derecha?',
        speakerEn: 'And is the café to the left or to the right?',
        hintEs: 'Pick "a la izquierda" or "a la derecha".',
        requiredAny: ['izquierda', 'derecha'],
        sampleReply: 'El café está a la izquierda.',
        coaching: 'Saying "a la izquierda" or "a la derecha" directly answers a two-choice direction prompt.'
      }
    ]
  },

  daily: {
    scenarioTitle: 'Everyday Conversation Practice',
    goal: 'Explain that you are learning Spanish, ask someone to slow down, and request help.',
    turns: [
      {
        speakerPrompt: '¡Hola! ¿Está aprendiendo español?',
        speakerEn: 'Hello! Are you learning Spanish?',
        hintEs: 'Try "Sí, estoy aprendiendo español" or "Un poco".',
        requiredAny: ['estoy aprendiendo', 'un poco', 'si'],
        sampleReply: 'Sí, estoy aprendiendo español.',
        coaching: 'Estoy aprendiendo means "I am learning." Adding sí makes the reply sound natural.'
      },
      {
        speakerPrompt: '¿Quiere que hable más despacio?',
        speakerEn: 'Would you like me to speak more slowly?',
        hintEs: 'Answer politely with "Sí, por favor" or "No, gracias".',
        requiredAny: ['si', 'por favor', 'no gracias'],
        sampleReply: 'Sí, por favor. Hable más despacio.',
        coaching: 'Por favor makes the request polite. Más despacio means "more slowly."'
      },
      {
        speakerPrompt: '¿Necesita ayuda con algo?',
        speakerEn: 'Do you need help with anything?',
        hintEs: 'Use "Necesito ayuda" or politely say "No, gracias".',
        requiredAny: ['necesito ayuda', 'no gracias'],
        sampleReply: 'Sí, necesito ayuda, por favor.',
        coaching: 'Necesito ayuda means "I need help." The checker looks for that key phrase, not perfect grammar.'
      }
    ]
  },

  food: {
    scenarioTitle: 'Restaurant Conversation Practice',
    goal: 'Order a drink politely, request a change, and ask for the check.',
    turns: [
      {
        speakerPrompt: 'Buenas tardes. ¿Qué desea pedir?',
        speakerEn: 'Good afternoon. What would you like to order?',
        hintEs: 'Start an order with "Quisiera..." or "Quiero...".',
        requiredAny: ['quisiera', 'quiero'],
        sampleReply: 'Quisiera un vaso de agua, por favor.',
        coaching: 'Quisiera is a polite way to say "I would like."'
      },
      {
        speakerPrompt: '¿Lo quiere con cebolla o sin cebolla?',
        speakerEn: 'Would you like it with or without onion?',
        hintEs: 'Choose "con cebolla" or "sin cebolla".',
        requiredAny: ['con cebolla', 'sin cebolla'],
        sampleReply: 'Sin cebolla, por favor.',
        coaching: 'Con means "with"; sin means "without."'
      },
      {
        speakerPrompt: '¿Desea algo más?',
        speakerEn: 'Would you like anything else?',
        hintEs: 'You can say "No, gracias" and ask for "la cuenta".',
        requiredAny: ['la cuenta', 'no gracias'],
        sampleReply: 'No, gracias. La cuenta, por favor.',
        coaching: 'La cuenta, por favor is a common way to ask for the check.'
      }
    ]
  }
};

const examProgress = {
  greetings: { turnIndex: 0, history: [], completedTurns: 0, finished: false },
  names: { turnIndex: 0, history: [], completedTurns: 0, finished: false },
  directions: { turnIndex: 0, history: [], completedTurns: 0, finished: false },
  daily: { turnIndex: 0, history: [], completedTurns: 0, finished: false },
  food: { turnIndex: 0, history: [], completedTurns: 0, finished: false }
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

window.resetExamState = function resetExamState() {
  Object.keys(examProgress).forEach((k) => {
    examProgress[k] = { turnIndex: 0, history: [], completedTurns: 0, finished: false };
  });
};

window.submitExamResponse = function submitExamResponse(modKey) {
  const scenario = window.ES_EXAM_SCENARIOS[modKey];
  const state = examProgress[modKey];
  const input = document.getElementById('es-exam-input');
  if (!scenario || !state || !input) return;

  const rawReply = input.value.trim();
  if (!rawReply) {
    if (typeof window.showToast === 'function') window.showToast('Type or paste a Spanish response first');
    return;
  }

  const currentTurn = scenario.turns[state.turnIndex];
  const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const normalized = normalize(rawReply);
  const matched = currentTurn.requiredAny.some((token) => normalized.includes(normalize(token)));

  state.history.push({
    turnIndex: state.turnIndex,
    speaker: currentTurn.speakerPrompt,
    userReply: rawReply,
    matched,
    sampleReply: currentTurn.sampleReply,
    coaching: currentTurn.coaching
  });

  if (matched) {
    state.completedTurns += 1;
    if (typeof window.recordMastery === 'function') {
      window.recordMastery(`${modKey}:exam:${state.turnIndex}`);
    }
    if (state.turnIndex + 1 < scenario.turns.length) {
      state.turnIndex += 1;
    } else {
      state.finished = true;
    }
  }

  if (typeof window.renderEsWorkspace === 'function') window.renderEsWorkspace();
};

window.useSampleExamReply = function useSampleExamReply(modKey) {
  const scenario = window.ES_EXAM_SCENARIOS[modKey];
  const state = examProgress[modKey];
  const input = document.getElementById('es-exam-input');
  if (!scenario || !state || !input || state.finished) return;
  input.value = scenario.turns[state.turnIndex].sampleReply;
  input.focus();
};

window.restartExamScenario = function restartExamScenario(modKey) {
  examProgress[modKey] = { turnIndex: 0, history: [], completedTurns: 0, finished: false };
  if (typeof window.renderEsWorkspace === 'function') window.renderEsWorkspace();
};

window.renderExamSection = function renderExamSection(modKey) {
  const scenario = window.ES_EXAM_SCENARIOS[modKey];
  const state = examProgress[modKey];
  if (!scenario || !state) return '';

  const totalTurns = scenario.turns.length;
  const activeTurn = scenario.turns[Math.min(state.turnIndex, totalTurns - 1)];

  const historyHtml = state.history.length
    ? `
      <div class="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div class="text-[11px] font-bold uppercase text-slate-400">Conversation Log</div>
        ${state.history.map((entry, idx) => `
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
            <div class="font-semibold text-brandNavy dark:text-white">Turn ${entry.turnIndex + 1} Partner: "${entry.speaker}"</div>
            <div class="font-mono text-slate-700 dark:text-slate-200">Your Reply: "${escapeHtml(entry.userReply)}"</div>
            <div class="font-bold ${entry.matched ? 'text-emerald-600' : 'text-amber-600'}">
              ${entry.matched ? '✓ Key phrase found' : '• Try again. Example: "' + entry.sampleReply + '"'}
            </div>
            <div class="text-slate-500 dark:text-slate-400">${entry.coaching}</div>
          </div>
        `).join('')}
      </div>`
    : '';

  if (state.finished) {
    return `
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 max-w-2xl mx-auto">
        <div class="text-xs font-bold uppercase text-emerald-600">${scenario.scenarioTitle} • Complete</div>
        <div class="font-display text-2xl text-brandNavy dark:text-white">
          ${state.completedTurns} / ${totalTurns} Turns Matched Key Phrases
        </div>
        <p class="text-xs text-slate-600 dark:text-slate-300">
          Keep running this drill weekly leading up to your two-month conversation goal so your answers come out smoothly without pausing.
        </p>
        ${historyHtml}
        <div class="pt-2">
          <button type="button" onclick="restartExamScenario('${modKey}')" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
            ↻ Run Conversation Exam Again
          </button>
        </div>
      </div>`;
  }

  return `
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 max-w-2xl mx-auto">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span class="uppercase text-emerald-600">${scenario.scenarioTitle}</span>
        <span class="text-slate-500">Turn ${state.turnIndex + 1} of ${totalTurns}</span>
      </div>

      <p class="text-xs text-slate-500 dark:text-slate-400">${scenario.goal}</p>
      <p class="text-[11px] text-slate-500 dark:text-slate-400">Practice mode checks for a useful key phrase, not perfect grammar or pronunciation. A missed phrase stays on the same turn so you can try again.</p>

      <!-- Partner Line + Audio Button -->
      <div class="p-4 rounded-xl bg-brandNavy text-white space-y-1.5">
        <div class="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">Conversation Partner</div>
        <div class="font-display text-lg">${activeTurn.speakerPrompt}</div>
        <div class="text-xs text-slate-300">${activeTurn.speakerEn}</div>
        <div class="pt-1">
          <button type="button" onclick="speakSpanish('${activeTurn.speakerPrompt.replace(/'/g, "\\'")}')" class="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer">
            🔊 Hear Partner Line
          </button>
        </div>
      </div>

      <div class="text-xs text-slate-600 dark:text-slate-300">
        <span class="font-bold">Hint:</span> ${activeTurn.hintEs}
      </div>

      <!-- User Response Input -->
      <div class="space-y-2">
        <label for="es-exam-input" class="block text-xs font-bold text-slate-700 dark:text-slate-200">
          Your Spanish Response
        </label>
        <p class="text-[11px] text-slate-500 dark:text-slate-400">Dictation needs microphone permission and browser support; your browser may process audio through its speech service. Typing always works.</p>
        <input
          id="es-exam-input"
          type="text"
          placeholder="Type your response in Spanish..."
          onkeydown="if (event.key === 'Enter') { submitExamResponse('${modKey}'); }"
          class="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <div class="flex flex-wrap gap-2 pt-1">
          <button type="button" onclick="submitExamResponse('${modKey}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer">
            Send Response →
          </button>
          <button type="button" onclick="startSpanishDictation()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
            🎙️ Dictate Spanish
          </button>
          <button type="button" onclick="useSampleExamReply('${modKey}')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer">
            Fill Sample Reply
          </button>
          <button type="button" onclick="speakSpanish('${activeTurn.sampleReply.replace(/'/g, "\\'")}')" class="px-3.5 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold cursor-pointer">
            🔊 Hear Sample Reply
          </button>
        </div>
      </div>

      ${historyHtml}
    </div>`;
};

if (typeof window.updateMastery === 'function') window.updateMastery();