// ============================================================================
// assets/spanish-quiz.js
// Holds the Spanish phrasebook, grammar notes, and beginner quiz bank.
// HOW TO ADD MORE QUESTIONS:
//   Append an object { q, options, answer, explain } inside `quiz: [ ... ]`.
// HOW TO ADD A NEW MODULE:
//   Add a new key (e.g., `travel: { title, phrases, quiz }`) to `ES_QUIZ_BANK`
//   and add its state entry inside `quizBankState`.
// ============================================================================

window.ES_QUIZ_BANK = {
  greetings: {
    title: 'Greetings & Politeness',
    grammar: [
      {
        title: 'Use tú with friends; use usted to be polite',
        explanation: 'Estás and tienes speak to one person informally. Está and tiene are polite forms. When unsure, usted is a safe, respectful choice.',
        example: 'Informal: ¿Cómo estás?  •  Polite: ¿Cómo está usted?'
      },
      {
        title: 'Make a request polite with por favor',
        explanation: 'Put por favor at the beginning or end of a request. Gracias means thank you; de nada means you are welcome.',
        example: '¿Puede ayudarme, por favor?  •  Gracias.  •  De nada.'
      }
    ],
    phrases: [
      { es: 'Hola, ¿cómo estás?', en: 'Hello, how are you?', note: 'Informal greeting for friends & peers' },
      { es: 'Buenos días', en: 'Good morning', note: 'Used from sunrise until noon' },
      { es: 'Buenas tardes', en: 'Good afternoon', note: 'Used from noon until sunset' },
      { es: 'Por favor y gracias', en: 'Please and thank you', note: 'Essential everyday courtesy' },
      { es: 'Mucho gusto', en: 'Nice to meet you', note: 'Standard polite response' },
      { es: 'Disculpe, ¿tiene un momento?', en: 'Excuse me, do you have a moment?', note: 'Polite way to get attention' },
      { es: '¿Puede ayudarme, por favor?', en: 'Can you help me, please?', note: 'Polite request; puede is the usted form' },
      { es: 'No entiendo.', en: 'I do not understand.', note: 'Useful phrase when you need someone to slow down or explain' }
    ],
    quiz: [
      {
        q: 'How do you say "Good morning" in Spanish?',
        options: ['Buenas noches', 'Buenos días', 'Hasta luego', 'Mucho gusto'],
        answer: 1,
        explain: '"Buenos días" is the usual greeting in the morning.',
        audioEs: 'Buenos días'
      },
      {
        q: 'Which phrase means "Hello, how are you?" (informal)?',
        options: ['¿Dónde está?', 'Hola, ¿cómo estás?', '¿Cómo te llamas?', 'Buenas tardes'],
        answer: 1,
        explain: '"¿Cómo estás?" asks "How are you?" informally. Use "¿Cómo está?" to be more formal.',
        audioEs: 'Hola, ¿cómo estás?'
      },
      {
        q: 'What is the best polite reply right after meeting someone?',
        options: ['A la izquierda', 'Mucho gusto', 'Buenos días', 'Disculpe'],
        answer: 1,
        explain: '"Mucho gusto" means "Nice to meet you."',
        audioEs: 'Mucho gusto'
      },
      {
        q: 'How do you say "Please and thank you"?',
        options: ['Por favor y gracias', 'Hola y adiós', 'Buenas tardes', 'De nada'],
        answer: 0,
        explain: '"Por favor" = please; "gracias" = thank you.',
        audioEs: 'Por favor y gracias'
      },
      {
        q: 'Which greeting fits 3:00 PM in the afternoon?',
        options: ['Buenos días', 'Buenas tardes', 'Buenas noches', 'Hasta mañana'],
        answer: 1,
        explain: '"Buenas tardes" is used in the afternoon and early evening; exact timing varies by region.',
        audioEs: 'Buenas tardes'
      },
      {
        q: 'How do you politely say "Excuse me, do you have a moment?"',
        options: ['Disculpe, ¿tiene un momento?', '¿Cómo te llamas?', 'A la derecha', 'Me llamo JJ'],
        answer: 0,
        explain: '"Disculpe" is a polite way to get someone’s attention. "¿Tiene...?" is the polite usted form.',
        audioEs: 'Disculpe, ¿tiene un momento?'
      },
      {
        q: 'You need help and want to ask politely. What can you say?',
        options: ['¿Puede ayudarme, por favor?', 'No entiendo', 'Buenos días', 'Mucho gusto'],
        answer: 0,
        explain: '"¿Puede ayudarme, por favor?" means "Can you help me, please?"',
        audioEs: '¿Puede ayudarme, por favor?'
      },
      {
        q: 'What can you say when you do not understand?',
        options: ['De nada', 'No entiendo', 'Buenas tardes', 'Me llamo'],
        answer: 1,
        explain: '"No entiendo" means "I do not understand." You can add "¿Puede repetir, por favor?" to ask someone to repeat.',
        audioEs: 'No entiendo'
      }
    ]
  },

  names: {
    title: 'Names & Introductions',
    grammar: [
      {
        title: 'Say your name with me llamo',
        explanation: 'Me llamo literally means "I call myself" and is the most common way to introduce your name.',
        example: 'Me llamo Ana.  •  ¿Cómo te llamas?'
      },
      {
        title: 'Use ser de to say where you are from',
        explanation: 'Soy is the "I am" form of ser. Use soy de + place for your origin; use estoy en + place to say where you are right now.',
        example: 'Soy de Georgia.  •  Estoy en Atlanta.'
      }
    ],
    phrases: [
      { es: '¿Cómo te llamas?', en: 'What is your name?', note: 'Informal ("What do you call yourself?")' },
      { es: 'Me llamo JJ.', en: 'My name is JJ.', note: 'Most common way to introduce yourself' },
      { es: '¿Cuál es tu nombre?', en: 'What is your name? (Nombre)', note: 'Direct question using "nombre"' },
      { es: 'Mi nombre es Eric.', en: 'My name is Eric.', note: 'Clear, formal or semi-formal intro' },
      { es: 'Soy de Georgia.', en: 'I am from Georgia.', note: 'State where you are from' },
      { es: '¿Y tú? ¿Cómo te llamas?', en: 'And you? What is your name?', note: 'Keep the conversation going' },
      { es: 'Hablo un poco de español.', en: 'I speak a little Spanish.', note: 'A useful phrase for setting expectations as a beginner' },
      { es: '¿Puede repetir, por favor?', en: 'Can you repeat that, please?', note: 'Polite request using the usted form' }
    ],
    quiz: [
      {
        q: 'Which phrase asks for someone\'s name using the word "nombre"?',
        options: ['¿Cómo te llamas?', '¿Cuál es tu nombre?', '¿Dónde está?', '¿Cómo estás?'],
        answer: 1,
        explain: '"¿Cuál es tu nombre?" asks "What is your name?" "Tu" is informal; "su" is more formal.',
        audioEs: '¿Cuál es tu nombre?'
      },
      {
        q: 'How do you say "My name is JJ" using the verb llamarse?',
        options: ['Soy JJ', 'Me llamo JJ', 'Tu nombre es JJ', 'Mucho gusto JJ'],
        answer: 1,
        explain: '"Me llamo..." is the standard everyday introduction.',
        audioEs: 'Me llamo JJ'
      },
      {
        q: 'What does "¿Cómo te llamas?" literally mean?',
        options: ['Where do you live?', 'How do you call yourself?', 'How old are you?', 'Where are you from?'],
        answer: 1,
        explain: 'Llamarse means "to call oneself"; "te llamas" is the informal you form.',
        audioEs: '¿Cómo te llamas?'
      },
      {
        q: 'How do you tell someone "I am from Georgia"?',
        options: ['Estoy en Georgia', 'Soy de Georgia', 'Me llamo Georgia', 'Voy a Georgia'],
        answer: 1,
        explain: '"Soy de..." expresses where you are from. Use "estoy en" for where you are right now.',
        audioEs: 'Soy de Georgia'
      },
      {
        q: 'How do you return the question politely after giving your name?',
        options: ['¿Dónde está?', '¿Y tú? ¿Cómo te llamas?', 'Por favor', 'A la izquierda'],
        answer: 1,
        explain: '"¿Y tú?" means "And you?" and keeps the conversation flowing.',
        audioEs: '¿Y tú? ¿Cómo te llamas?'
      },
      {
        q: 'Which sentence means "My name is Eric"?',
        options: ['Mi nombre es Eric', 'Tu nombre es Eric', '¿Cuál es tu nombre?', 'Soy de Eric'],
        answer: 0,
        explain: '"Mi nombre es..." means "My name is..."',
        audioEs: 'Mi nombre es Eric'
      },
      {
        q: 'How do you say that you speak a little Spanish?',
        options: ['Hablo un poco de español', 'Soy de español', 'Me llamo español', '¿Dónde está el español?'],
        answer: 0,
        explain: '"Hablo" means "I speak." Add "un poco de" for "a little."',
        audioEs: 'Hablo un poco de español'
      },
      {
        q: 'How can you politely ask someone to repeat something?',
        options: ['¿Cómo te llamas?', '¿Puede repetir, por favor?', 'Soy de Georgia', 'Mucho gusto'],
        answer: 1,
        explain: '"¿Puede repetir, por favor?" is a polite way to ask someone to repeat.',
        audioEs: '¿Puede repetir, por favor?'
      }
    ]
  },

  directions: {
    title: 'Finding a Place & Map',
    grammar: [
      {
        title: 'Ask where something is with ¿Dónde está...?',
        explanation: 'Dónde means "where." Use está (from estar) for the location of a person or place.',
        example: '¿Dónde está el baño?  •  Está cerca de aquí.'
      },
      {
        title: 'Give a direction with a la',
        explanation: 'Use a la izquierda for "to the left" and a la derecha for "to the right." The article la is part of both expressions.',
        example: 'Siga todo recto, por favor. Luego, a la derecha.'
      }
    ],
    phrases: [
      { es: '¿Dónde está la biblioteca?', en: 'Where is the library?', note: 'Ask the location of any building' },
      { es: 'A la derecha', en: 'To the right', note: 'Turn or look to the right' },
      { es: 'A la izquierda', en: 'To the left', note: 'Turn or look to the left' },
      { es: 'Siga todo recto.', en: 'Go straight ahead.', note: 'Polite/formal instruction; "sigue" is informal' },
      { es: 'Está cerca de aquí.', en: 'It is close to here.', note: 'Short walking distance' },
      { es: 'Está en la esquina.', en: 'It is on the corner.', note: 'Useful street landmark' },
      { es: '¿Dónde está el baño?', en: 'Where is the bathroom?', note: 'A practical question; the word for bathroom varies by region' },
      { es: '¿Puede ayudarme?', en: 'Can you help me?', note: 'Polite way to ask for help' }
    ],
    quiz: [
      {
        q: 'What does "A la izquierda" mean?',
        options: ['Straight ahead', 'To the right', 'To the left', 'On the corner'],
        answer: 2,
        explain: '"Izquierda" means left. The full direction is "a la izquierda."',
        audioEs: 'A la izquierda'
      },
      {
        q: 'How do you ask "Where is the library?"',
        options: ['¿Cómo está la biblioteca?', '¿Dónde está la biblioteca?', '¿Qué es la biblioteca?', '¿Quién está allí?'],
        answer: 1,
        explain: '"¿Dónde está...?" asks where a place is. Está comes from estar, used here for location.',
        audioEs: '¿Dónde está la biblioteca?'
      },
      {
        q: 'Which phrase tells someone to go "To the right"?',
        options: ['A la izquierda', 'Todo recto', 'A la derecha', 'Cerca de aquí'],
        answer: 2,
        explain: '"Derecha" means right. Say "a la derecha" for "to the right."',
        audioEs: 'A la derecha'
      },
      {
        q: 'What does "Todo recto" tell a driver or walker to do?',
        options: ['Turn around', 'Go straight ahead', 'Stop at the corner', 'Turn left'],
        answer: 1,
        explain: '"Todo recto" means straight ahead. "Siga todo recto" is a polite way to tell someone to continue straight.',
        audioEs: 'Siga todo recto'
      },
      {
        q: 'How do you say "It is close to here"?',
        options: ['Está lejos de aquí', 'Está cerca de aquí', 'Está en la esquina', '¿Dónde está?'],
        answer: 1,
        explain: '"Cerca de" means near or close to.',
        audioEs: 'Está cerca de aquí'
      },
      {
        q: 'What does "Está en la esquina" mean?',
        options: ['It is straight ahead', 'It is on the corner', 'It is on the left', 'It is closed'],
        answer: 1,
        explain: '"La esquina" means "the corner."',
        audioEs: 'Está en la esquina'
      },
      {
        q: 'How do you ask where the bathroom is?',
        options: ['¿Dónde está el baño?', '¿Cómo te llamas?', 'Está cerca de aquí', 'A la derecha'],
        answer: 0,
        explain: '"¿Dónde está el baño?" means "Where is the bathroom?" The local word for bathroom may vary.',
        audioEs: '¿Dónde está el baño?'
      },
      {
        q: 'Which phrase politely asks someone for help?',
        options: ['Siga todo recto', '¿Puede ayudarme?', 'Está en la esquina', 'A la izquierda'],
        answer: 1,
        explain: '"¿Puede ayudarme?" means "Can you help me?" and uses the polite usted form.',
        audioEs: '¿Puede ayudarme?'
      }
    ]
  },

  daily: {
    title: 'Everyday Spanish',
    grammar: [
      {
        title: 'Use puede for a polite request',
        explanation: 'Puede means "can you" when speaking politely to one person. Add an infinitive verb such as hablar, repetir, or escribir.',
        example: '¿Puede hablar más despacio, por favor?'
      },
      {
        title: 'Put no before the verb to make it negative',
        explanation: 'In Spanish, no goes directly before the conjugated verb.',
        example: 'Entiendo.  •  No entiendo.'
      }
    ],
    phrases: [
      { es: 'Estoy aprendiendo español.', en: 'I am learning Spanish.', note: 'A friendly way to explain your level' },
      { es: 'No hablo mucho español.', en: 'I do not speak much Spanish.', note: 'Use this to set expectations' },
      { es: '¿Puede hablar más despacio, por favor?', en: 'Can you speak more slowly, please?', note: 'Polite request using puede' },
      { es: '¿Puede repetirlo, por favor?', en: 'Can you repeat it, please?', note: 'Ask someone to repeat what they said' },
      { es: 'Necesito ayuda.', en: 'I need help.', note: 'Necesito means "I need"' },
      { es: '¿Puede escribirlo, por favor?', en: 'Can you write it down, please?', note: 'Useful when listening is difficult' },
      { es: 'Tengo una pregunta.', en: 'I have a question.', note: 'Tengo means "I have"' },
      { es: 'No lo sé.', en: 'I do not know.', note: 'A common everyday response' }
    ],
    quiz: [
      {
        q: 'How do you say "I am learning Spanish"?',
        options: ['Estoy aprendiendo español', 'Soy aprendiendo español', 'Tengo español', 'Me llamo español'],
        answer: 0,
        explain: '"Estoy aprendiendo" means "I am learning." Use estar + a verb ending in -ando/-iendo for an action in progress.',
        audioEs: 'Estoy aprendiendo español'
      },
      {
        q: 'How can you politely ask someone to speak more slowly?',
        options: ['¿Puede hablar más despacio?', '¿Dónde está?', 'Tengo una pregunta', 'No lo sé'],
        answer: 0,
        explain: '"¿Puede hablar más despacio?" is a polite request. Despacio means "slowly."',
        audioEs: '¿Puede hablar más despacio, por favor?'
      },
      {
        q: 'What does "No hablo mucho español" mean?',
        options: ['I speak Spanish very well', 'I do not speak much Spanish', 'I am learning English', 'I do not understand you'],
        answer: 1,
        explain: 'Put no before hablo to make the sentence negative.',
        audioEs: 'No hablo mucho español'
      },
      {
        q: 'How do you ask someone to repeat what they said?',
        options: ['¿Puede repetirlo, por favor?', '¿Cómo te llamas?', 'Estoy aprendiendo', 'Está cerca'],
        answer: 0,
        explain: '"¿Puede repetirlo, por favor?" politely asks someone to repeat it.',
        audioEs: '¿Puede repetirlo, por favor?'
      },
      {
        q: 'How do you say "I need help"?',
        options: ['Tengo una pregunta', 'Necesito ayuda', 'No lo sé', 'Hablo despacio'],
        answer: 1,
        explain: 'Necesito means "I need"; ayuda means "help."',
        audioEs: 'Necesito ayuda'
      },
      {
        q: 'What does "¿Puede escribirlo?" ask someone to do?',
        options: ['Speak louder', 'Write it down', 'Repeat it', 'Wait here'],
        answer: 1,
        explain: 'Escribir means "to write." Escribirlo means "to write it."',
        audioEs: '¿Puede escribirlo, por favor?'
      },
      {
        q: 'How do you say "I have a question"?',
        options: ['Tengo una pregunta', 'Estoy una pregunta', 'Soy una pregunta', 'Necesito español'],
        answer: 0,
        explain: 'Tengo is the "I have" form of tener.',
        audioEs: 'Tengo una pregunta'
      },
      {
        q: 'Which phrase means "I do not know"?',
        options: ['No lo sé', 'No entiendo', 'No hablo', 'No gracias'],
        answer: 0,
        explain: '"No lo sé" means "I do not know." "No entiendo" means "I do not understand."',
        audioEs: 'No lo sé'
      }
    ]
  },

  food: {
    title: 'Food & Ordering',
    grammar: [
      {
        title: 'Order politely with quisiera',
        explanation: 'Quisiera means "I would like." It is a polite way to order food or drinks.',
        example: 'Quisiera un vaso de agua, por favor.'
      },
      {
        title: 'Use con and sin for ingredients',
        explanation: 'Con means "with" and sin means "without." Use them to customize an order.',
        example: 'Con leche, por favor.  •  Sin cebolla, por favor.'
      }
    ],
    phrases: [
      { es: 'Una mesa para dos, por favor.', en: 'A table for two, please.', note: 'Use para + number to say how many people' },
      { es: '¿Me puede traer el menú, por favor?', en: 'Could you bring me the menu, please?', note: 'A polite request to a server' },
      { es: 'Quisiera un vaso de agua, por favor.', en: 'I would like a glass of water, please.', note: 'Quisiera is a polite way to order' },
      { es: '¿Qué recomienda?', en: 'What do you recommend?', note: 'Polite way to ask for a recommendation' },
      { es: 'Sin cebolla, por favor.', en: 'Without onion, please.', note: 'Sin means "without"' },
      { es: 'La cuenta, por favor.', en: 'The check, please.', note: 'In some regions, people say el ticket or la factura' },
      { es: 'Para llevar, por favor.', en: 'To go, please.', note: 'Useful for takeout; local wording can vary' },
      { es: 'Está delicioso.', en: 'It is delicious.', note: 'Use deliciosa with a feminine noun' }
    ],
    quiz: [
      {
        q: 'What is a polite way to say "I would like a glass of water"?',
        options: ['Quisiera un vaso de agua', 'Tengo un vaso de agua', 'Estoy agua', 'Me llamo agua'],
        answer: 0,
        explain: 'Quisiera is a polite way to say "I would like."',
        audioEs: 'Quisiera un vaso de agua, por favor'
      },
      {
        q: 'How do you ask for a table for two?',
        options: ['Una mesa para dos, por favor', 'Dos cuentas, por favor', 'Una mesa está aquí', '¿Dónde está la mesa?'],
        answer: 0,
        explain: 'Una mesa para dos means "a table for two."',
        audioEs: 'Una mesa para dos, por favor'
      },
      {
        q: 'How can you politely ask the server to bring the menu?',
        options: ['¿Me puede traer el menú?', '¿Puede hablar más despacio?', '¿Cuánto cuesta?', 'No lo sé'],
        answer: 0,
        explain: '"¿Me puede traer...?" is a polite way to ask someone to bring something.',
        audioEs: '¿Me puede traer el menú, por favor?'
      },
      {
        q: 'What does "¿Qué recomienda?" mean?',
        options: ['What do you recommend?', 'Where is the restaurant?', 'Can I pay?', 'What time is it?'],
        answer: 0,
        explain: 'Recomienda means "you recommend" in this polite question.',
        audioEs: '¿Qué recomienda?'
      },
      {
        q: 'Which word means "without"?',
        options: ['Con', 'Sin', 'Para', 'Mesa'],
        answer: 1,
        explain: 'Sin means "without"; con means "with."',
        audioEs: 'Sin cebolla, por favor'
      },
      {
        q: 'How do you ask for the check?',
        options: ['La cuenta, por favor', 'El menú, por favor', 'Una mesa, por favor', 'La comida, por favor'],
        answer: 0,
        explain: 'La cuenta, por favor is a common way to ask for the check.',
        audioEs: 'La cuenta, por favor'
      },
      {
        q: 'What does "Para llevar" mean when ordering?',
        options: ['For here', 'To go', 'For two people', 'Without onions'],
        answer: 1,
        explain: 'Para llevar means "to go" or "for takeout."',
        audioEs: 'Para llevar, por favor'
      },
      {
        q: 'How do you say "It is delicious" about a masculine noun?',
        options: ['Está delicioso', 'Está deliciosa', 'Es del agua', 'Tiene delicioso'],
        answer: 0,
        explain: 'Delicioso agrees with a masculine noun. Use deliciosa with a feminine noun.',
        audioEs: 'Está delicioso'
      }
    ]
  }
};

const quizBankState = {
  greetings: { index: 0, score: 0, answered: false, picked: null, done: false },
  names: { index: 0, score: 0, answered: false, picked: null, done: false },
  directions: { index: 0, score: 0, answered: false, picked: null, done: false },
  daily: { index: 0, score: 0, answered: false, picked: null, done: false },
  food: { index: 0, score: 0, answered: false, picked: null, done: false }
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
          ${item.audioEs ? `
            <button type="button" onclick="speakSpanish('${item.audioEs.replace(/'/g, "\\'")}')" class="px-3 py-1.5 rounded-lg bg-orange-500 text-white text-xs font-bold cursor-pointer">
              🔊 Hear the Spanish phrase
            </button>
          ` : ''}
          <button type="button" onclick="advanceQuizQuestion('${modKey}')" class="mt-1 px-4 py-2 rounded-lg bg-brandNavy text-white text-xs font-bold cursor-pointer">
            ${qs.index + 1 < total ? 'Next Question →' : 'See Final Score'}
          </button>
        </div>
      ` : ''}
    </div>`;
};

if (typeof window.updateMastery === 'function') window.updateMastery();
