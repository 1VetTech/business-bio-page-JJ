// ============================================================================
// assets/spanish-quiz.js
// Holds the Spanish phrasebook & 18-question quiz bank (6 per module).
// HOW TO ADD MORE QUESTIONS:
//   Append an object { q, options, answer, explain } inside `quiz: [ ... ]`.
// HOW TO ADD A NEW MODULE:
//   Add a new key (e.g., `travel: { title, phrases, quiz }`) to `ES_QUIZ_BANK`
//   and add its state entry inside `quizBankState`.
// ============================================================================

window.ES_QUIZ_BANK = {
  greetings: {
    title: 'Greetings & Politeness',
    phrases: [
      { es: 'Hola, ¿cómo estás?', en: 'Hello, how are you?', note: 'Informal greeting for friends & peers' },
      { es: 'Buenos días', en: 'Good morning', note: 'Used from sunrise until noon' },
      { es: 'Buenas tardes', en: 'Good afternoon', note: 'Used from noon until sunset' },
      { es: 'Por favor y gracias', en: 'Please and thank you', note: 'Essential everyday courtesy' },
      { es: 'Mucho gusto', en: 'Nice to meet you', note: 'Standard polite response' },
      { es: 'Disculpe, ¿tiene un momento?', en: 'Excuse me, do you have a moment?', note: 'Polite way to get attention' }
    ],
    quiz: [
      {
        q: 'How do you say "Good morning" in Spanish?',
        options: ['Buenas noches', 'Buenos días', 'Hasta luego', 'Mucho gusto'],
        answer: 1,
        explain: '"Buenos días" is used in the morning until noon.'
      },
      {
        q: 'Which phrase means "Hello, how are you?" (informal)?',
        options: ['¿Dónde está?', 'Hola, ¿cómo estás?', '¿Cómo te llamas?', 'Buenas tardes'],
        answer: 1,
        explain: '"¿Cómo estás?" asks "How are you?" informally.'
      },
      {
        q: 'What is the best polite reply right after meeting someone?',
        options: ['A la izquierda', 'Mucho gusto', 'Buenos días', 'Disculpe'],
        answer: 1,
        explain: '"Mucho gusto" means "Nice to meet you."'
      },
      {
        q: 'How do you say "Please and thank you"?',
        options: ['Por favor y gracias', 'Hola y adiós', 'Buenas tardes', 'De nada'],
        answer: 0,
        explain: '"Por favor" = please; "gracias" = thank you.'
      },
      {
        q: 'Which greeting fits 3:00 PM in the afternoon?',
        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta mañana'],
        answer: 1,
        explain: '"Buenas tardes" covers afternoon hours.'
      },
      {
        q: 'How do you politely say "Excuse me, do you have a moment?"',
        options: ['Disculpe, ¿tiene un momento?', '¿Cómo te llamas?', 'A la derecha', 'Me llamo JJ'],
        answer: 0,
        explain: '"Disculpe" is a polite way to say "Excuse me."'
      }
    ]
  },

  names: {
    title: 'Names & Introductions',
    phrases: [
      { es: '¿Cómo te llamas?', en: 'What is your name?', note: 'Informal ("What do you call yourself?")' },
      { es: 'Me llamo JJ.', en: 'My name is JJ.', note: 'Most common way to introduce yourself' },
      { es: '¿Cuál es tu nombre?', en: 'What is your name? (Nombre)', note: 'Direct question using "nombre"' },
      { es: 'Mi nombre es Eric.', en: 'My name is Eric.', note: 'Clear, formal or semi-formal intro' },
      { es: 'Soy de Georgia.', en: 'I am from Georgia.', note: 'State where you are from' },
      { es: '¿Y tú? ¿Cómo te llamas?', en: 'And you? What is your name?', note: 'Keep the conversation going' }
    ],
    quiz: [
      {
        q: 'Which phrase asks for someone\'s name using the word "nombre"?',
        options: ['¿Cómo te llamas?', '¿Cuál es tu nombre?', '¿Dónde está?', '¿Cómo estás?'],
        answer: 1,
        explain: '"¿Cuál es tu nombre?" translates directly to "What is your name?"'
      },
      {
        q: 'How do you say "My name is JJ" using the verb llamarse?',
        options: ['Soy JJ', 'Me llamo JJ', 'Tu nombre es JJ', 'Mucho gusto JJ'],
        answer: 1,
        explain: '"Me llamo..." is the standard everyday introduction.'
      },
      {
        q: 'What does "¿Cómo te llamas?" literally mean?',
        options: ['Where do you live?', 'How do you call yourself?', 'How old are you?', 'Where are you from?'],
        answer: 1,
        explain: 'Spanish uses the reflexive verb "llamarse" (to call oneself).'
      },
      {
        q: 'How do you tell someone "I am from Georgia"?',
        options: ['Estoy en Georgia', 'Soy de Georgia', 'Me llamo Georgia', 'Voy a Georgia'],
        answer: 1,
        explain: '"Soy de..." expresses origin or hometown/state.'
      },
      {
        q: 'How do you return the question politely after giving your name?',
        options: ['¿Dónde está?', '¿Y tú? ¿Cómo te llamas?', 'Por favor', 'A la izquierda'],
        answer: 1,
        explain: '"¿Y tú?" means "And you?" to keep dialogue flowing.'
      },
      {
        q: 'Which sentence means "My name is Eric"?',
        options: ['Mi nombre es Eric', 'Tu nombre es Eric', '¿Cuál es tu nombre?', 'Soy de Eric'],
        answer: 0,
        explain: '"Mi nombre es..." = "My name is..."'
      }
    ]
  },

  directions: {
    title: 'Finding a Place & Map',
    phrases: [
      { es: '¿Dónde está la biblioteca?', en: 'Where is the library?', note: 'Ask the location of any building' },
      { es: 'A la derecha', en: 'To the right', note: 'Turn or look to the right' },
      { es: 'A la izquierda', en: 'To the left', note: 'Turn or look to the left' },
      { es: 'Todo recto / Derecho', en: 'Straight ahead', note: 'Continue straight on the street' },
      { es: 'Está cerca de aquí.', en: 'It is close to here.', note: 'Short walking distance' },
      { es: 'Está en la esquina.', en: 'It is on the corner.', note: 'Useful street landmark' }
    ],
    quiz: [
      {
        q: 'What does "A la izquierda" mean?',
        options: ['Straight ahead', 'To the right', 'To the left', 'On the corner'],
        answer: 2,
        explain: '"Izquierda" means left.'
      },
      {
        q: 'How do you ask "Where is the library?"',
        options: ['¿Cómo está la biblioteca?', '¿Dónde está la biblioteca?', '¿Qué es la biblioteca?', '¿Quién está allí?'],
        answer: 1,
        explain: '"¿Dónde está...?" is used for physical locations.'
      },
      {
        q: 'Which phrase tells someone to go "To the right"?',
        options: ['A la izquierda', 'Todo recto', 'A la derecha', 'Cerca de aquí'],
        answer: 2,
        explain: '"Derecha" means right.'
      },
      {
        q: 'What does "Todo recto" tell a driver or walker to do?',
        options: ['Turn around', 'Go straight ahead', 'Stop at the corner', 'Turn left'],
        answer: 1,
        explain: '"Todo recto" means straight ahead.'
      },
      {
        q: 'How do you say "It is close to here"?',
        options: ['Está lejos de aquí', 'Está cerca de aquí', 'Está en la esquina', '¿Dónde está?'],
        answer: 1,
        explain: '"Cerca de" means near / close to.'
      },
      {
        q: 'What does "Está en la esquina" mean?',
        options: ['It is straight ahead', 'It is on the corner', 'It is on the left', 'It is closed'],
        answer: 1,
        explain: '"La esquina" refers to a street corner.'
      }
    ]
  }
};

const quizBankState = {
  greetings: { index: 0, score: 0, answered: false, picked: null, done: false },
  names: { index: 0, score: 0, answered: false, picked: null, done: false },
  directions: { index: 0, score: 0, answered: false, picked: null, done: false }
};

window.resetQuizBankState = function resetQuizBankState() {
  Object.keys(quizBankState).forEach((k) => {
    quizBankState[k] = { index: 0, score: 0, answered: false, picked: null, done: false };
  });
};

window.submitQuizChoice = function submitQuizChoice(modKey, pickedIdx) {
  const mod = window.ES_QUIZ_BANK[modKey];
  const qs = quizBankState[modKey];
  if (!mod || !qs || qs.answered) return;

  const item = mod.quiz[qs.index];
  qs.answered = true;
  qs.picked = pickedIdx;

  if (pickedIdx === item.answer) {
    qs.score += 1;
    if (typeof window.recordMastery === 'function') {
      window.recordMastery(`${modKey}:quiz:${qs.index}`);
    }
  }
  if (typeof window.renderEsWorkspace === 'function') window.renderEsWorkspace();
};

window.advanceQuizQuestion = function advanceQuizQuestion(modKey) {
  const mod = window.ES_QUIZ_BANK[modKey];
  const qs = quizBankState[modKey];
  if (!mod || !qs) return;

  if (qs.index + 1 < mod.quiz.length) {
    qs.index += 1;
    qs.answered = false;
    qs.picked = null;
  } else {
    qs.done = true;
  }
  if (typeof window.renderEsWorkspace === 'function') window.renderEsWorkspace();
};

window.restartModuleQuiz = function restartModuleQuiz(modKey) {
  quizBankState[modKey] = { index: 0, score: 0, answered: false, picked: null, done: false };
  if (typeof window.renderEsWorkspace === 'function') window.renderEsWorkspace();
};

window.renderQuizSection = function renderQuizSection(modKey) {
  const mod = window.ES_QUIZ_BANK[modKey];
  const qs = quizBankState[modKey];
  const total = mod.quiz.length;

  if (qs.done) {
    const pct = Math.round((qs.score / total) * 100);
    return `
      <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center space-y-4 max-w-xl mx-auto">
        <div class="text-xs font-bold uppercase text-emerald-600">${mod.title} Quiz Complete</div>
        <div class="font-display text-3xl text-brandNavy dark:text-white">${qs.score} / ${total} (${pct}%)</div>
        <p class="text-xs text-slate-500">
          ${pct >= 80 ? 'Strong score! Try the Conversation Exam tab next.' : 'Review the phrases and retake to build accuracy.'}
        </p>
        <button type="button" onclick="restartModuleQuiz('${modKey}')" class="px-5 py-2.5 rounded-xl bg-brandNavy text-white text-xs font-bold cursor-pointer">
          ↻ Retake ${mod.title} Quiz
        </button>
      </div>`;
  }

  const item = mod.quiz[qs.index];
  return `
    <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 max-w-xl mx-auto">
      <div class="flex items-center justify-between text-xs font-bold">
        <span class="uppercase text-indigo-600">${mod.title} • Question ${qs.index + 1} of ${total}</span>
        <span class="text-slate-500">Score: ${qs.score}/${total}</span>
      </div>

      <div class="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div class="h-full bg-indigo-600 transition-all" style="width: ${Math.round(((qs.index + 1) / total) * 100)}%"></div>
      </div>

      <div class="font-bold text-base">${item.q}</div>

      <div class="space-y-2">
        ${item.options.map((opt, idx) => {
          let btnStyle = 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800';
          if (qs.answered) {
            if (idx === item.answer) {
              btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300';
            } else if (idx === qs.picked) {
              btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300';
            }
          }
          return `
            <button type="button" ${qs.answered ? 'disabled' : ''} onclick="submitQuizChoice('${modKey}', ${idx})" class="w-full text-left px-4 py-2.5 rounded-xl border ${btnStyle} text-xs font-semibold cursor-pointer transition">
              ${String.fromCharCode(65 + idx)}. ${opt}
            </button>`;
        }).join('')}
      </div>

      ${qs.answered ? `
        <div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs space-y-2">
          <div class="font-bold ${qs.picked === item.answer ? 'text-emerald-600' : 'text-rose-600'}">
            ${qs.picked === item.answer ? '✓ Correct!' : '✕ Not quite'}
          </div>
          <div class="text-slate-600 dark:text-slate-300">${item.explain}</div>
          <button type="button" onclick="advanceQuizQuestion('${modKey}')" class="mt-1 px-4 py-2 rounded-lg bg-brandNavy text-white text-xs font-bold cursor-pointer">
            ${qs.index + 1 < total ? 'Next Question →' : 'See Final Score'}
          </button>
        </div>
      ` : ''}
    </div>`;
};

if (typeof window.updateMastery === 'function') window.updateMastery();
