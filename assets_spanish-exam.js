// ============================================================================
// assets/spanish-exam.js
// Holds the 2-month conversational exam & guided dialogue simulator.
// Each module now has 20 turns.
// HOW TO ADD NEW CONVERSATION TURNS:
//   Add T(speakerPrompt, speakerEn, hintEs, requiredAny, sampleReply, coaching)
//   (or a plain object with the same six fields) to any module's `turns`
//   array in `window.ES_EXAM_SCENARIOS`.
// NOTE: speakerPrompt and sampleReply are placed inside onclick="..." attributes,
//   so do not use double quotes inside them (use « » or single quotes).
// ============================================================================

const T = (speakerPrompt, speakerEn, hintEs, requiredAny, sampleReply, coaching) =>
  ({ speakerPrompt, speakerEn, hintEs, requiredAny, sampleReply, coaching });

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
      },
      T('¡Buenas tardes! ¿Qué tal?', "Good afternoon! How's it going?",
        'Greet back with "Buenas tardes" and say how you are.',
        ['buenas tardes', 'que tal', 'muy bien', 'todo bien', 'bien'],
        '¡Buenas tardes! Todo bien, gracias.',
        'Use "Buenas tardes" from noon until early evening.'),
      T('Buenas noches. ¿Cómo está usted?', 'Good evening. How are you? (formal)',
        'Use "usted" to answer a formal question: "Estoy bien, gracias. ¿Y usted?"',
        ['buenas noches', 'estoy', 'usted', 'bien'],
        'Buenas noches. Estoy bien, gracias. ¿Y usted?',
        'Use "usted" with elders, strangers, and in professional settings.'),
      T('Lo siento, hablo muy rápido. ¿Me entiende?', 'Sorry, I speak very fast. Do you understand me?',
        'Say you understand a little, or ask for «más despacio».',
        ['despacio', 'entiendo', 'un poco', 'repetir', 'repita'],
        'Entiendo un poco. Más despacio, por favor.',
        '«Más despacio, por favor» is the most useful survival phrase for a learner.'),
      T('¡Hasta luego! ¿Nos vemos mañana?', 'See you later! Shall we meet tomorrow?',
        'Confirm with «Nos vemos mañana» or «Hasta mañana».',
        ['nos vemos', 'hasta manana', 'manana', 'claro', 'hasta luego'],
        'Sí, nos vemos mañana. ¡Hasta luego!',
        '«Nos vemos» literally means «we see each other» and is a friendly goodbye.'),
      T('Disculpa, te pisé el pie. Lo siento mucho.', 'Excuse me, I stepped on your foot. I am very sorry.',
        'Tell them it is fine: «No pasa nada» or «Está bien».',
        ['no pasa nada', 'esta bien', 'no hay problema', 'tranquilo', 'tranquila', 'perdon'],
        'No pasa nada. Está bien.',
        '«No pasa nada» means «it is nothing» and is the standard reply to an apology.'),
      T('¡Gracias por venir! ¿Quieres un café?', 'Thanks for coming! Do you want a coffee?',
        'Accept politely: «Sí, por favor» or decline with «No, gracias».',
        ['por favor', 'quiero', 'gracias', 'claro', 'cafe'],
        'Sí, por favor. Un café, gracias.',
        'Pair «por favor» with «gracias» to sound polite and warm.'),
      T('Hace buen tiempo hoy, ¿verdad?', "Nice weather today, isn't it?",
        'Agree using «hace»: «Hace calor», «Hace sol», «Hace buen tiempo».',
        ['hace', 'calor', 'frio', 'sol', 'buen tiempo', 'verdad', 'claro'],
        'Sí, hace buen tiempo y mucho sol.',
        'Weather uses «hacer»: hace calor, hace frío, hace sol.'),
      T('¿Qué hora es, por favor?', 'What time is it, please?',
        'Use «Son las...» (or «Es la una...») and a number.',
        ['son las', 'es la', 'mediodia', 'medianoche'],
        'Son las tres de la tarde.',
        'Use «Es la una» for one o\'clock, «Son las...» for every other hour.'),
      T('Te presento a mi amigo Carlos.', 'Let me introduce you to my friend Carlos.',
        'Greet him with «Mucho gusto» or «Encantado».',
        ['mucho gusto', 'encantado', 'encantada', 'un placer', 'hola'],
        'Mucho gusto, Carlos. Encantado.',
        'A man says «encantado», a woman says «encantada».'),
      T('Igualmente. ¿Cómo está tu familia?', 'Likewise. How is your family?',
        'Say your family is well: «Mi familia está bien».',
        ['bien', 'familia', 'todos', 'gracias', 'estan'],
        'Mi familia está bien, gracias.',
        'Asking about family is a warm, common courtesy in Spanish-speaking cultures.'),
      T('Con permiso, necesito pasar.', 'Excuse me, I need to get by.',
        'Invite them to pass: «Adelante» or «Pase, por favor».',
        ['adelante', 'pase', 'claro', 'por favor', 'con permiso'],
        'Claro, adelante. Pase, por favor.',
        '«Con permiso» asks to pass; «Adelante» means «go ahead».'),
      T('¡Feliz cumpleaños! Hoy es mi cumpleaños.', "Happy birthday! Today is my birthday. (Wish them a happy birthday back.)",
        'Wish them well: «¡Feliz cumpleaños!» or «¡Felicidades!».',
        ['feliz cumpleanos', 'felicidades', 'felicitaciones', 'enhorabuena'],
        '¡Feliz cumpleaños! ¡Felicidades!',
        '«Felicidades» works for birthdays, weddings, and any good news.'),
      T('Estoy un poco cansado hoy. ¿Y tú?', 'I am a little tired today. And you?',
        'Say how you feel: «Estoy más o menos» or «Estoy bien».',
        ['cansado', 'cansada', 'bien', 'mas o menos', 'regular', 'y tu'],
        'Estoy más o menos. ¿Y tú?',
        '«Más o menos» and «regular» mean so-so.'),
      T('Gracias por la invitación. Fue muy amable de tu parte.', 'Thanks for the invitation. That was very kind of you.',
        'Reply with «De nada» or «Con gusto».',
        ['de nada', 'con gusto', 'un placer', 'no hay de que'],
        'De nada. Fue un placer.',
        '«Con gusto» (with pleasure) is a warm alternative to «de nada».'),
      T('¿Cómo se dice «thank you» en español?', 'How do you say «thank you» in Spanish?',
        'Answer with the Spanish word.',
        ['gracias'],
        'Se dice «gracias».',
        '«Gracias» is the key word; add «muchas» for «thank you very much».'),
      T('Tengo que irme ahora. Fue un placer hablar contigo.', 'I have to go now. It was a pleasure talking to you.',
        'Say goodbye: «Igualmente», «Hasta pronto», or «Cuídate».',
        ['igualmente', 'un placer', 'hasta luego', 'hasta pronto', 'adios', 'nos vemos', 'cuidate'],
        'Igualmente. ¡Cuídate y hasta pronto!',
        '«Igualmente» means «likewise» and answers many polite phrases.'),
      T('¡Que tengas un buen día!', 'Have a good day!',
        'Return the wish: «Igualmente» or «Tú también».',
        ['igualmente', 'tambien', 'gracias', 'usted tambien', 'tu tambien'],
        '¡Gracias! Igualmente, que tengas un buen día.',
        'Use «usted también» when speaking formally.')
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
      },
      T('¿Cuántos años tienes?', 'How old are you?',
        'Use «Tengo ... años».',
        ['tengo', 'anos'],
        'Tengo cuarenta y ocho años.',
        'Spanish uses «tener» (to have) for age: «Tengo 48 años».'),
      T('¿Dónde vives ahora?', 'Where do you live now?',
        'Use «Vivo en + place».',
        ['vivo en', 'vivo', 'lagrange', 'georgia'],
        'Vivo en LaGrange, Georgia.',
        '«Vivo en» + city is the pattern for where you live.'),
      T('¿A qué te dedicas?', 'What do you do for a living?',
        'Use «Soy...» or «Estudio...».',
        ['soy', 'estudio', 'trabajo', 'estudiante', 'militar', 'retirado'],
        'Soy estudiante de ciberseguridad y militar retirado.',
        'No article is needed with professions: «Soy estudiante», not «Soy un estudiante».'),
      T('¿Dónde estudias?', 'Where do you study?',
        'Use «Estudio en la universidad...».',
        ['estudio', 'universidad', 'columbus'],
        'Estudio en la Universidad Estatal de Columbus.',
        '«Estudio en» + school names the place where you study.'),
      T('¿Qué estudias?', 'What do you study?',
        'Name your field: «Estudio ciberseguridad».',
        ['ciberseguridad', 'estudio', 'informatica', 'computacion'],
        'Estudio ciberseguridad.',
        '«Ciberseguridad» is the Spanish word for cybersecurity.'),
      T('¿Tienes familia?', 'Do you have a family?',
        'Say who is in your family: «Tengo una hija».',
        ['tengo', 'esposa', 'hija', 'hijo', 'familia', 'casado'],
        'Sí, tengo una hija.',
        '«Tengo» + family member is the basic pattern.'),
      T('¿Tienes hermanos?', 'Do you have brothers or sisters?',
        'Answer with «Tengo hermanos» or «Soy hijo único».',
        ['tengo', 'hermano', 'hermana', 'hijo unico'],
        'Sí, tengo hermanos.',
        '«Hermanos» can mean brothers, or brothers and sisters together.'),
      T('¿Qué idiomas hablas?', 'What languages do you speak?',
        'Use «Hablo inglés» and mention Spanish.',
        ['hablo', 'ingles', 'espanol'],
        'Hablo inglés y estoy aprendiendo español.',
        'Languages are not capitalized in Spanish.'),
      T('¿Cómo se escribe tu apellido?', 'How do you spell your last name?',
        'Say «Se escribe...» and spell it with Spanish letter names.',
        ['se escribe', 'james', 'jota', 'j-a-m-e-s'],
        'Se escribe J-A-M-E-S.',
        'The Spanish letter J is «jota» and E is «e».'),
      T('¿Eres militar?', 'Are you in the military?',
        'Say you are retired from the army: «Soy militar retirado».',
        ['soy', 'militar', 'ejercito', 'retirado', 'sargento'],
        'Soy militar retirado del Ejército de Estados Unidos.',
        '«Ejército» is army; «retirado» means retired.'),
      T('¿Cuántos años estuviste en el ejército?', 'How many years were you in the army?',
        'Use «Estuve ... años».',
        ['veintidos', '22', 'anos', 'estuve'],
        'Estuve veintidós años en el ejército.',
        '«Estuve» is the past tense of «estar» for a completed period.'),
      T('¿Qué te gusta hacer en tu tiempo libre?', 'What do you like to do in your free time?',
        'Use «Me gusta...» plus an activity.',
        ['me gusta', 'pescar', 'leer', 'programar', 'tiempo libre'],
        'Me gusta pescar y programar.',
        '«Me gusta» + infinitive expresses hobbies.'),
      T('¿Eres de una ciudad grande o pequeña?', 'Are you from a big city or a small one?',
        'Choose «grande» or «pequeña».',
        ['ciudad', 'pequena', 'grande', 'pueblo'],
        'Soy de una ciudad pequeña en Georgia.',
        'Adjectives agree with the noun: «ciudad pequeña» (feminine).'),
      T('¿Por qué estás aprendiendo español?', 'Why are you learning Spanish?',
        'Start with «Porque...».',
        ['porque', 'quiero', 'trabajo', 'comunicar', 'aprender'],
        'Porque quiero comunicarme con más personas.',
        '«Por qué» (two words) asks why; «porque» (one word) answers.'),
      T('¿Cuál es tu correo electrónico?', 'What is your email address?',
        'Say «arroba» for @ and «punto» for dot.',
        ['arroba', 'correo', 'punto', 'gmail'],
        'Mi correo es nombre arroba ejemplo punto com.',
        '@ is «arroba» and the dot is «punto».'),
      T('Encantada de conocerte. ¿Quieres quedar otro día?', 'Nice to meet you. Want to meet up another day?',
        'Accept with «Claro» or «Con gusto».',
        ['claro', 'con gusto', 'buena idea', 'encantado', 'vale'],
        'Claro, con gusto. ¡Buena idea!',
        '«Buena idea» means good idea and is a friendly agreement.'),
      T('¡Fue un placer conocerte! Hasta pronto.', 'It was a pleasure meeting you! See you soon.',
        'Close with «Igualmente» and a goodbye.',
        ['igualmente', 'un placer', 'hasta pronto', 'adios', 'nos vemos'],
        'Igualmente, fue un placer. ¡Hasta pronto!',
        '«Hasta pronto» means see you soon.')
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
      },
      T('¿Cómo llego a la estación de autobuses?', 'How do I get to the bus station?',
        'Give steps with «sigue», «gira», or «cruza».',
        ['recto', 'derecha', 'izquierda', 'sigue', 'gira', 'cruza', 'calle'],
        'Sigue todo recto dos calles y gira a la derecha.',
        '«Sigue» (keep going) and «gira» (turn) are core direction verbs.'),
      T('¿Está lejos para ir caminando?', 'Is it far to walk?',
        'Say how many minutes: «a diez minutos a pie».',
        ['cerca', 'lejos', 'minutos', 'caminando', 'a pie'],
        'No, está a diez minutos a pie.',
        '«A pie» means on foot.'),
      T('Perdón, ¿hay un banco por aquí?', 'Excuse me, is there a bank around here?',
        'Use «Sí, hay un banco...» plus a location.',
        ['banco', 'hay', 'esta', 'enfrente', 'al lado', 'cerca'],
        'Sí, hay un banco enfrente del parque.',
        '«Hay» means there is/there are; «enfrente de» means across from.'),
      T('¿Dónde está la farmacia?', 'Where is the pharmacy?',
        'Use «al lado de», «detrás de», or «enfrente de».',
        ['farmacia', 'al lado', 'detras', 'enfrente', 'esquina', 'esta'],
        'La farmacia está al lado del supermercado.',
        '«Al lado de» means next to.'),
      T('¿Debo cruzar la calle?', 'Do I have to cross the street?',
        'Say to cross at the light: «Cruza en el semáforo».',
        ['cruza', 'cruce', 'semaforo', 'puente', 'calle'],
        'Sí, cruza la calle en el semáforo.',
        '«Cruza» is the informal command form of «cruzar».'),
      T('¿Qué calle debo tomar?', 'Which street should I take?',
        'Name the street type: «calle», «avenida».',
        ['calle', 'avenida', 'toma', 'sigue', 'principal'],
        'Toma la avenida principal hasta el final.',
        '«Hasta el final» means to the end.'),
      T('¿Cuántas cuadras son?', 'How many blocks is it?',
        'Give a number: «dos cuadras», «tres cuadras».',
        ['cuadra', 'cuadras', 'dos', 'tres', 'cuatro', 'cinco'],
        'Son tres cuadras más.',
        '«Cuadra» is a city block in Latin America.'),
      T('¿Hay un semáforo en esa esquina?', 'Is there a traffic light on that corner?',
        'Confirm and say where to turn.',
        ['semaforo', 'esquina', 'hay', 'luz', 'gira'],
        'Sí, hay un semáforo en la esquina; ahí gira a la izquierda.',
        '«Ahí» means there.'),
      T('¿Puedo ir en autobús o en taxi?', 'Can I go by bus or by taxi?',
        'Name a transport option.',
        ['autobus', 'bus', 'taxi', 'metro', 'caminar'],
        'Puedes ir en autobús o caminar.',
        '«En autobús», «en taxi», «a pie» are the usual transport phrases.'),
      T('¿Dónde está el baño, por favor?', 'Where is the restroom, please?',
        'Say where it is: «al fondo», «a la derecha».',
        ['bano', 'al fondo', 'derecha', 'izquierda', 'esta', 'alli', 'alla'],
        'El baño está al fondo, a la derecha.',
        '«Al fondo» means at the back.'),
      T('¿Está al lado o enfrente del hotel?', 'Is it next to or across from the hotel?',
        'Choose «al lado» or «enfrente».',
        ['al lado', 'enfrente', 'frente', 'detras', 'entre'],
        'Está enfrente del hotel.',
        '«Del» = «de + el».'),
      T('¿Dónde está el hospital más cercano?', 'Where is the nearest hospital?',
        'Say distance and direction.',
        ['hospital', 'cercano', 'cerca', 'norte', 'sur', 'esta', 'a la'],
        'Está a cinco minutos en coche, hacia el norte.',
        '«En coche» means by car; «hacia» means toward.'),
      T('Me perdí. ¿Puedes mostrarme en el mapa?', 'I am lost. Can you show me on the map?',
        'Point out where you are: «Estamos aquí».',
        ['mapa', 'mira', 'aqui', 'estamos', 'mostrar', 'claro'],
        'Claro, mira el mapa. Estamos aquí.',
        '«Estamos aquí» means we are here.'),
      T('¿Voy bien por este camino?', 'Am I going the right way?',
        'Confirm or correct: «Vas bien» or «Al revés».',
        ['correcto', 'vas bien', 'sigue', 'camino', 'al reves', 'equivocado'],
        'Sí, vas bien. Sigue recto.',
        '«Vas bien» means you are on the right track.'),
      T('¿Cómo llego al aeropuerto desde aquí?', 'How do I get to the airport from here?',
        'Mention a road or vehicle.',
        ['aeropuerto', 'coche', 'taxi', 'autopista', 'carretera', 'sigue'],
        'Toma la autopista y sigue las señales.',
        '«Autopista» is highway; «señales» are signs.'),
      T('¿Puedes repetir las direcciones más despacio?', 'Can you repeat the directions more slowly?',
        'Repeat them in order: «primero», «luego».',
        ['derecha', 'izquierda', 'recto', 'despacio', 'repito', 'claro'],
        'Claro. Primero recto, luego a la derecha.',
        '«Primero... luego... después...» organizes directions.'),
      T('Muchas gracias. ¡Ya lo veo! ¿Algo más?', 'Thank you very much. I see it now! Anything else?',
        'Close politely: «De nada. ¡Buena suerte!»',
        ['de nada', 'suerte', 'buen viaje', 'nada mas', 'no hay de que'],
        'De nada. ¡Buena suerte!',
        '«Buen viaje» is a nice farewell for travelers.')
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
      },
      T('¿Entiende lo que digo?', 'Do you understand what I am saying?',
        'Say «Entiendo un poco» or «No entiendo».',
        ['entiendo', 'un poco', 'no entiendo', 'mas o menos'],
        'Entiendo un poco, pero no todo.',
        'Being honest about your level helps people adjust how they speak.'),
      T('¿Quiere que lo repita?', 'Would you like me to repeat it?',
        'Ask for it again: «Repita, por favor».',
        ['repita', 'repetir', 'otra vez', 'por favor', 'de nuevo'],
        'Sí, repita otra vez, por favor.',
        '«Otra vez» and «de nuevo» both mean again.'),
      T('¿Cómo se dice «water» en español?', 'How do you say «water» in Spanish?',
        'Give the Spanish word.',
        ['agua'],
        'Se dice «agua».',
        '«Agua» is feminine but uses «el»: el agua.'),
      T('¿Qué significa «mañana»?', 'What does «mañana» mean?',
        'Explain in English or Spanish: tomorrow or morning.',
        ['tomorrow', 'manana', 'morning', 'significa'],
        'Significa «tomorrow» o «morning».',
        '«Mañana» can mean tomorrow or morning depending on context.'),
      T('¿Habla inglés?', 'Do you speak English?',
        'Say «Hablo inglés» and mention Spanish.',
        ['hablo', 'ingles', 'un poco', 'claro'],
        'Sí, hablo inglés y un poco de español.',
        '«Un poco de» means a little.'),
      T('¿Puede escribirlo, por favor?', 'Can you write it down, please?',
        'Agree: «Claro, lo escribo».',
        ['escribir', 'escribo', 'papel', 'claro', 'gracias'],
        'Claro, lo escribo aquí.',
        '«Lo escribo» means I write it.'),
      T('¿Cómo se pronuncia esta palabra?', 'How is this word pronounced?',
        'Say it slowly: «Se pronuncia...».',
        ['pronuncia', 'suena', 'repito', 'se dice', 'despacio'],
        'Se pronuncia despacio: bue-nos dí-as.',
        'Breaking words into syllables helps pronunciation.'),
      T('No hay problema. ¿Tiene alguna pregunta?', 'No problem. Do you have any questions?',
        'Ask your question: «Tengo una pregunta».',
        ['pregunta', 'tengo una', 'quisiera preguntar'],
        'Sí, tengo una pregunta.',
        '«Pregunta» is a question; «preguntar» is to ask.'),
      T('¿Qué necesita hoy?', 'What do you need today?',
        'Use «Necesito...» or «Busco...».',
        ['necesito', 'quiero', 'busco', 'ayuda'],
        'Necesito información, por favor.',
        '«Necesito» + noun is the simplest way to request something.'),
      T('Un momento, por favor. Ya vuelvo.', 'One moment, please. I will be right back.',
        'Say you will wait: «Claro, espero aquí».',
        ['claro', 'espero', 'no hay problema', 'tranquilo', 'gracias'],
        'Claro, espero aquí. Gracias.',
        '«Espero» means I wait (or I hope).'),
      T('¿Cómo se llama esto en español?', 'What is this called in Spanish?',
        'Use «Se llama...».',
        ['se llama', 'se dice', 'palabra'],
        'Se llama «teléfono».',
        '«Se llama» is the usual way to name an object.'),
      T('Necesito llenar este formulario. ¿Me ayuda?', 'I need to fill out this form. Can you help me?',
        'Offer help: «Claro, con gusto».',
        ['ayudo', 'claro', 'con gusto', 'por supuesto', 'puedo'],
        'Claro, con gusto. Le ayudo.',
        '«Por supuesto» means of course.'),
      T('¿Practica español todos los días?', 'Do you practice Spanish every day?',
        'Say how often you practice.',
        ['practico', 'todos los dias', 'cada dia', 'a veces', 'poco'],
        'Practico español todos los días.',
        '«Todos los días» means every day.'),
      T('¡Muy bien! Su español es bueno.', 'Very good! Your Spanish is good.',
        'Accept the compliment politely.',
        ['gracias', 'muchas gracias', 'amable', 'estoy mejorando'],
        'Muchas gracias. Estoy mejorando.',
        '«Estoy mejorando» means I am improving.'),
      T('¿Prefiere hablar despacio o rápido?', 'Do you prefer to speak slowly or quickly?',
        'Pick one: «Prefiero hablar despacio».',
        ['despacio', 'rapido', 'prefiero'],
        'Prefiero hablar despacio.',
        '«Prefiero» + infinitive states a preference.'),
      T('Cuando no entienda, solo dígame. ¿De acuerdo?', 'When you do not understand, just tell me. Agreed?',
        'Agree: «De acuerdo» or «Vale».',
        ['de acuerdo', 'vale', 'esta bien', 'claro', 'entendido', 'gracias'],
        'De acuerdo, gracias por su paciencia.',
        '«Vale» is common in Spain; «de acuerdo» works everywhere.'),
      T('¡Nos vemos la próxima semana para practicar!', 'See you next week to practice!',
        'Confirm and say goodbye.',
        ['nos vemos', 'hasta', 'proxima semana', 'claro', 'gracias', 'adios'],
        'Sí, nos vemos la próxima semana. ¡Hasta luego!',
        '«La próxima semana» means next week.')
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
      },
      T('¿Qué desea tomar?', 'What would you like to drink?',
        'Order a drink with «Quisiera...».',
        ['quisiera', 'quiero', 'agua', 'cafe', 'jugo', 'refresco', 'cerveza'],
        'Quisiera un café con leche, por favor.',
        '«Café con leche» is coffee with milk.'),
      T('¿Prefiere agua con gas o sin gas?', 'Do you prefer sparkling or still water?',
        'Choose «con gas» or «sin gas».',
        ['con gas', 'sin gas'],
        'Sin gas, por favor.',
        '«Con gas» is sparkling; «sin gas» is still.'),
      T('¿Quiere ver el menú?', 'Would you like to see the menu?',
        'Say yes politely.',
        ['menu', 'carta', 'por favor', 'gracias', 'claro'],
        'Sí, el menú, por favor.',
        '«Menú» and «carta» both mean menu.'),
      T('Hoy el pollo está muy bueno. ¿Lo quiere?', 'The chicken is very good today. Do you want it?',
        'Order it: «Quisiera el pollo».',
        ['pollo', 'quiero', 'quisiera', 'lo pruebo', 'me gustaria'],
        'Sí, quisiera el pollo, por favor.',
        '«Me gustaría» is another polite way to say I would like.'),
      T('¿Cómo quiere la carne: poco hecha o bien hecha?', 'How do you want the meat: rare or well done?',
        'Choose «poco hecha», «término medio», or «bien hecha».',
        ['poco hecha', 'bien hecha', 'termino medio', 'medio'],
        'Bien hecha, por favor.',
        '«Término medio» means medium.'),
      T('¿Es alérgico a algo?', 'Are you allergic to anything?',
        'Say «No soy alérgico a nada» or name an allergy.',
        ['alergico', 'alergia', 'no soy', 'nueces', 'gluten', 'nada'],
        'No soy alérgico a nada.',
        'Women say «alérgica».'),
      T('¿Quiere arroz o papas?', 'Do you want rice or potatoes?',
        'Pick a side dish.',
        ['arroz', 'papas', 'patatas', 'ensalada'],
        'Arroz, por favor.',
        '«Papas» in Latin America; «patatas» in Spain.'),
      T('¿Quiere algo de beber con la comida?', 'Would you like something to drink with your meal?',
        'Order a drink.',
        ['agua', 'jugo', 'refresco', 'cerveza', 'te helado', 'vino', 'quisiera'],
        'Un té helado, por favor.',
        '«Té helado» is iced tea.'),
      T('Aquí tiene su plato. ¡Buen provecho!', 'Here is your dish. Enjoy your meal!',
        'Say thanks and return the wish.',
        ['gracias', 'igualmente', 'provecho', 'muy amable'],
        'Gracias, igualmente.',
        '«Buen provecho» is said before eating.'),
      T('¿Todo está bien con su comida?', 'Is everything okay with your meal?',
        'Say it is delicious.',
        ['esta delicioso', 'delicioso', 'muy rico', 'rico', 'bueno', 'bien', 'perfecto'],
        'Sí, está delicioso, gracias.',
        '«Rico» and «delicioso» both mean tasty.'),
      T('Veo que la sopa está intacta. ¿Hay algún problema?', 'I see the soup is untouched. Is there a problem?',
        'Explain: «Está fría».',
        ['fria', 'frio', 'caliente', 'problema', 'calentar', 'sopa'],
        'Está un poco fría. ¿Puede calentarla?',
        '«Frío/fría» is cold; «caliente» is hot.'),
      T('¡Claro! Se la calentamos enseguida. ¿Quiere postre?', 'Of course! We will heat it right away. Would you like dessert?',
        'Order dessert or decline.',
        ['postre', 'helado', 'flan', 'pastel', 'no gracias', 'quisiera'],
        'Sí, quisiera un flan, por favor.',
        '«Flan» is a classic caramel custard dessert.'),
      T('¿Quiere pagar con tarjeta o en efectivo?', 'Do you want to pay by card or cash?',
        'Choose «tarjeta» or «efectivo».',
        ['tarjeta', 'efectivo'],
        'Con tarjeta, por favor.',
        '«En efectivo» means in cash.'),
      T('¿Quiere la cuenta junta o separada?', 'Do you want one check or separate checks?',
        'Choose «junta» or «separada».',
        ['junta', 'separada', 'juntos', 'separados'],
        'Junta, por favor.',
        '«Separada» means separate.'),
      T('¿Desea dejar propina?', 'Would you like to leave a tip?',
        'Say you will leave a tip.',
        ['propina', 'dejo', 'claro', 'gracias'],
        'Sí, dejo propina. Muchas gracias.',
        '«Propina» is a tip.'),
      T('¿Necesita un recibo?', 'Do you need a receipt?',
        'Answer with «recibo» or «factura».',
        ['recibo', 'factura', 'por favor', 'no gracias'],
        'Sí, el recibo, por favor.',
        '«Factura» is an invoice.'),
      T('¡Gracias por venir! ¡Que tenga un buen día!', 'Thanks for coming! Have a good day!',
        'Return the courtesy.',
        ['gracias', 'igualmente', 'hasta luego', 'adios', 'buen dia'],
        'Gracias, igualmente. ¡Hasta luego!',
        '«Que tenga un buen día» is the formal version of have a good day.')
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