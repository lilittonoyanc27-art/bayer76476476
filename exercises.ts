import { Exercise } from './types';

export const EXERCISES: Exercise[] = [
  {
    id: 1,
    question: "Hoy Lucía ______ mucho español. (estudiar)",
    translationArm: "Այսօր Լուսիան շատ իսպաներեն է սովորել։",
    verbPrompt: "(estudiar)",
    tense: "perfecto",
    triggerKeyword: "Hoy (Այսօր)",
    options: ["estudió", "estudiaba", "ha estudiado", "estudia"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hoy» (այսօր) ցույց է տալիս դեռ չավարտված ժամանակահատված, ուստի օգտագործվում է Pretérito Perfecto (ha estudiado).",
      es: "'Hoy' indica un período de tiempo no terminado, por lo que se usa el Pretérito Perfecto.",
      ru: "'Hoy' (сегодня) указывает на незавершённый отрезок времени, поэтому используется Pretérito Perfecto."
    }
  },
  {
    id: 2,
    question: "Ayer Pedro ______ al fútbol con sus amigos. (jugar)",
    translationArm: "Երեկ Պեդրոն իր ընկերների հետ ֆուտբոլ խաղաց։",
    verbPrompt: "(jugar)",
    tense: "indefinido",
    triggerKeyword: "Ayer (Երեկ)",
    options: ["ha jugado", "jugó", "jugaba", "juega"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Ayer» (երեկ) ցույց է տալիս անցյալում ավարտված կոնկրետ գործողություն՝ Pretérito Indefinido (jugó).",
      es: "'Ayer' se refiere a un momento pasado puntual y terminado, por lo que requiere Pretérito Indefinido.",
      ru: "'Ayer' (вчера) выражает завершённое действие в конкретный прошлый момент (Pretérito Indefinido)."
    }
  },
  {
    id: 3,
    question: "Cuando era niño, Carlos ______ al fútbol todos los días. (jugar)",
    translationArm: "Երբ Կառլոսը երեխա էր, ամեն օր ֆուտբոլ էր խաղում։",
    verbPrompt: "(jugar)",
    tense: "imperfecto",
    triggerKeyword: "Cuando era niño / todos los días (Երբ երեխա էր / ամեն օր)",
    options: ["jugó", "ha jugado", "jugaba", "jugará"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Todos los días» և «Cuando era niño» ցույց են տալիս անցյալում կրկնվող, սովորական գործողություն՝ Pretérito Imperfecto (jugaba).",
      es: "Expresa una acción habitual y repetitiva en el pasado, por lo que se usa el Pretérito Imperfecto.",
      ru: "Выражает регулярное, повторяющееся действие в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 4,
    question: "Esta semana nosotros ______ tres películas. (ver)",
    translationArm: "Այս շաբաթ մենք երեք ֆիլմ ենք դիտել։",
    verbPrompt: "(ver)",
    tense: "perfecto",
    triggerKeyword: "Esta semana (Այս շաբաթ)",
    options: ["vimos", "veíamos", "hemos visto", "vemos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta semana» ժամանակային միավոր է, որը դեռ ընթացքի մեջ է՝ Pretérito Perfecto (hemos visto).",
      es: "'Esta semana' es un período de tiempo que incluye el presente (Pretérito Perfecto).",
      ru: "'Esta semana' (на этой неделе) — незавершённый временной период (Pretérito Perfecto)."
    }
  },
  {
    id: 5,
    question: "El sábado pasado María ______ una camiseta nueva. (comprar)",
    translationArm: "Անցած շաբաթ օրը Մարիան նոր շապիկ գնեց։",
    verbPrompt: "(comprar)",
    tense: "indefinido",
    triggerKeyword: "El sábado pasado (Անցած շաբաթ օրը)",
    options: ["compraba", "ha comprado", "compró", "compra"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El sábado pasado» ավարտված ժամանակահատված է անցյալում՝ Pretérito Indefinido (compró).",
      es: "'El sábado pasado' sitúa la acción en un tiempo totalmente finalizado (Pretérito Indefinido).",
      ru: "'El sábado pasado' (в прошлую субботу) — законченное точечное действие в прошлом (Pretérito Indefinido)."
    }
  },
  {
    id: 6,
    question: "Antes mi familia ______ en una casa pequeña. (vivir)",
    translationArm: "Նախկինում իմ ընտանիքն ապրում էր փոքր տանը։",
    verbPrompt: "(vivir)",
    tense: "imperfecto",
    triggerKeyword: "Antes (Նախկինում)",
    options: ["vivió", "ha vivido", "vivía", "vive"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Antes» բնութագրում է նախկին վիճակ կամ տևական իրավիճակ անցյալում՝ Pretérito Imperfecto (vivía).",
      es: "'Antes' suele introducir descripciones o estados prolongados en el pasado (Pretérito Imperfecto).",
      ru: "'Antes' (раньше) описывает длительное состояние или фоновое действие в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 7,
    question: "¿______ alguna vez en Barcelona? (estar, tú)",
    translationArm: "Դու երբևէ եղե՞լ ես Բարսելոնայում։",
    verbPrompt: "(estar, tú)",
    tense: "perfecto",
    triggerKeyword: "¿Alguna vez? (Երբևէ՞)",
    options: ["Estuviste", "Estabas", "Has estado", "Estás"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Alguna vez» հարցնում է կյանքի փորձի մասին մինչև ներկա պահը՝ Pretérito Perfecto (Has estado).",
      es: "Se usa para preguntar sobre experiencias vitales hasta el momento presente.",
      ru: "'Alguna vez' используется для вопроса о жизненном опыте к настоящему моменту."
    }
  },
  {
    id: 8,
    question: "En 2023 Pedro ______ a Madrid. (viajar)",
    translationArm: "2023 թվականին Պեդրոն մեկնեց Մադրիդ։",
    verbPrompt: "(viajar)",
    tense: "indefinido",
    triggerKeyword: "En 2023 (2023 թվականին)",
    options: ["ha viajado", "viajaba", "viajó", "viaja"],
    correctOptionIndex: 2,
    explanation: {
      arm: "Կոնկրետ ավարտված տարեթիվ (En 2023)՝ Pretérito Indefinido (viajó).",
      es: "Un año cerrado y terminado exige Pretérito Indefinido.",
      ru: "Завершённый год в прошлом требует Pretérito Indefinido."
    }
  },
  {
    id: 9,
    question: "Cuando vivíamos en España, ______ mucho por la playa. (pasear, nosotros)",
    translationArm: "Երբ մենք ապրում էինք Իսպանիայում, շատ էինք զբոսնում լողափով։",
    verbPrompt: "(pasear, nosotros)",
    tense: "imperfecto",
    triggerKeyword: "Cuando vivíamos... (Երբ մենք ապրում էինք...)",
    options: ["paseamos", "hemos paseado", "paseábamos", "pasearemos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "Կրկնվող սովորություն անցյալում («շատ էինք զբոսնում»)՝ Pretérito Imperfecto (paseábamos).",
      es: "Acción habitual durante una época de la vida en el pasado (Pretérito Imperfecto).",
      ru: "Привычное повторяющееся действие в определённый период жизни (Pretérito Imperfecto)."
    }
  },
  {
    id: 10,
    question: "Esta mañana yo ______ dos cafés. (tomar)",
    translationArm: "Այսօր առավոտյան ես երկու սուրճ եմ խմել։",
    verbPrompt: "(tomar)",
    tense: "perfecto",
    triggerKeyword: "Esta mañana (Այսօր առավոտյան)",
    options: ["tomé", "tomaba", "he tomado", "tomo"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta mañana» պատկանում է այսօրվա ընթացիկ օրվան՝ Pretérito Perfecto (he tomado).",
      es: "'Esta mañana' forma parte del día de hoy en curso (Pretérito Perfecto).",
      ru: "'Esta mañana' входит в текущий сегодняшний день (Pretérito Perfecto)."
    }
  },
  {
    id: 11,
    question: "Anoche Lucía ______ muy tarde a casa. (llegar)",
    translationArm: "Երեկ երեկոյան Լուսիան շատ ուշ տուն հասավ։",
    verbPrompt: "(llegar)",
    tense: "indefinido",
    triggerKeyword: "Anoche (Երեկ գիշեր / երեկոյան)",
    options: ["llegaba", "ha llegado", "llegó", "llega"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Anoche» (երեկ երեկոյան) ավարտված անցյալ պահ է՝ Pretérito Indefinido (llegó).",
      es: "'Anoche' señala un momento específico y acabado en el pasado.",
      ru: "'Anoche' (вчера вечером/ночью) — завершённый прошлый момент (Pretérito Indefinido)."
    }
  },
  {
    id: 12,
    question: "De pequeño, Pedro ______ muchos animales en casa. (tener)",
    translationArm: "Փոքր ժամանակ Պեդրոն տանը շատ կենդանիներ ուներ։",
    verbPrompt: "(tener)",
    tense: "imperfecto",
    triggerKeyword: "De pequeño (Փոքր ժամանակ)",
    options: ["tuvo", "tenía", "ha tenido", "tiene"],
    correctOptionIndex: 1,
    explanation: {
      arm: "Մանկության շրջանի տևական վիճակի նկարագրություն՝ Pretérito Imperfecto (tenía).",
      es: "Descripción de un estado permanente durante la infancia (Pretérito Imperfecto).",
      ru: "Описание состояния в детстве (Pretérito Imperfecto)."
    }
  },
  {
    id: 13,
    question: "Este mes nosotros ______ dos museos. (visitar)",
    translationArm: "Այս ամիս մենք երկու թանգարան ենք այցելել։",
    verbPrompt: "(visitar)",
    tense: "perfecto",
    triggerKeyword: "Este mes (Այս ամիս)",
    options: ["visitábamos", "visitamos", "hemos visitado", "visitaremos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Este mes» դեռ չավարտված ժամանակահատված է՝ Pretérito Perfecto (hemos visitado).",
      es: "'Este mes' aún no ha terminado, se usa Pretérito Perfecto.",
      ru: "'Este mes' (в этом месяце) — период ещё продолжается (Pretérito Perfecto)."
    }
  },
  {
    id: 14,
    question: "El año pasado ellos ______ una casa. (comprar)",
    translationArm: "Անցած տարի նրանք տուն գնեցին։",
    verbPrompt: "(comprar)",
    tense: "indefinido",
    triggerKeyword: "El año pasado (Անցած տարի)",
    options: ["han comprado", "compraban", "compraron", "compran"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El año pasado» ավարտված տարի է՝ Pretérito Indefinido (compraron).",
      es: "'El año pasado' es un período completamente cerrado en el pasado.",
      ru: "'El año pasado' (в прошлом году) — завершённый период (Pretérito Indefinido)."
    }
  },
  {
    id: 15,
    question: "Cuando Lucía tenía diez años, ______ mucho. (leer)",
    translationArm: "Երբ Լուսիան տասը տարեկան էր, շատ էր կարդում։",
    verbPrompt: "(leer)",
    tense: "imperfecto",
    triggerKeyword: "Cuando tenía diez años (Երբ տասը տարեկան էր)",
    options: ["leyó", "leía", "ha leído", "lee"],
    correctOptionIndex: 1,
    explanation: {
      arm: "Անցյալի տարիքային շրջանում կանոնավոր սովորություն՝ Pretérito Imperfecto (leía).",
      es: "Hábito continuado en el pasado vinculado a una edad.",
      ru: "Привычное действие в прошлом при описании возраста (Pretérito Imperfecto)."
    }
  },
  {
    id: 16,
    question: "¿Ya ______ los deberes? (hacer, tú)",
    translationArm: "Արդեն կատարե՞լ ես տնային աշխատանքը։",
    verbPrompt: "(hacer, tú)",
    tense: "perfecto",
    triggerKeyword: "Ya (Արդեն)",
    options: ["hiciste", "hacías", "has hecho", "haces"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ya» (արդեն) արտահայտում է կապ ներկա պահի հետ՝ Pretérito Perfecto (has hecho).",
      es: "'Ya' conecta la acción completada con el momento actual.",
      ru: "'Ya' (уже) указывает на результат к настоящему моменту (Pretérito Perfecto)."
    }
  },
  {
    id: 17,
    question: "Ayer nosotros ______ una pizza para cenar. (hacer)",
    translationArm: "Երեկ մենք ընթրիքի համար պիցցա պատրաստեցինք։",
    verbPrompt: "(hacer)",
    tense: "indefinido",
    triggerKeyword: "Ayer (Երեկ)",
    options: ["hacíamos", "hemos hecho", "hicimos", "hacemos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ayer» կոնկրետ անցյալ գործողություն՝ Pretérito Indefinido (hicimos).",
      es: "Acción concreta y completada ayer (Pretérito Indefinido).",
      ru: "Конкретное завершённое действие вчера (Pretérito Indefinido)."
    }
  },
  {
    id: 18,
    question: "Antes mi abuelo ______ al trabajo en autobús. (ir)",
    translationArm: "Նախկինում պապիկս աշխատանքի ավտոբուսով էր գնում։",
    verbPrompt: "(ir)",
    tense: "imperfecto",
    triggerKeyword: "Antes (Նախկինում)",
    options: ["fue", "iba", "ha ido", "va"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Antes» ցույց է տալիս նախկին սովորություն՝ Pretérito Imperfecto (iba).",
      es: "'Antes' describe una rutina del pasado con el verbo irregular ir (iba).",
      ru: "'Antes' описывает прошлую привычку (неправильный глагол ir -> iba)."
    }
  },
  {
    id: 19,
    question: "Hoy mis padres ______ con mi profesor. (hablar)",
    translationArm: "Այսօր ծնողներս խոսել են իմ ուսուցչի հետ։",
    verbPrompt: "(hablar)",
    tense: "perfecto",
    triggerKeyword: "Hoy (Այսօր)",
    options: ["hablaron", "hablaban", "han hablado", "hablan"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hoy» (այսօր) պահանջում է Pretérito Perfecto (han hablado).",
      es: "'Hoy' siempre rige Pretérito Perfecto para acciones del día.",
      ru: "'Hoy' всегда требует Pretérito Perfecto для действий сегодняшнего дня."
    }
  },
  {
    id: 20,
    question: "El domingo pasado Carlos ______ en casa todo el día. (estar)",
    translationArm: "Անցած կիրակի Կառլոսը ամբողջ օրը տանն էր։",
    verbPrompt: "(estar)",
    tense: "indefinido",
    triggerKeyword: "El domingo pasado (Անցած կիրակի)",
    options: ["estaba", "ha estado", "estuvo", "está"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El domingo pasado» սահմանափակված անցյալ ժամանակահատված է՝ Pretérito Indefinido (estuvo).",
      es: "Período temporal completamente delimitado en el pasado (Pretérito Indefinido).",
      ru: "Завершённый временной промежуток в прошлом (Pretérito Indefinido)."
    }
  },
  {
    id: 21,
    question: "Cuando éramos pequeños, nosotros ______ juntos todos los veranos. (viajar)",
    translationArm: "Երբ փոքր էինք, ամեն ամառ միասին էինք ճանապարհորդում։",
    verbPrompt: "(viajar)",
    tense: "imperfecto",
    triggerKeyword: "Todos los veranos (Ամեն ամառ)",
    options: ["viajamos", "viajábamos", "hemos viajado", "viajaremos"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Todos los veranos» ցույց է տալիս կրկնվող սովորություն՝ Pretérito Imperfecto (viajábamos).",
      es: "Acción repetida cíclicamente en el pasado (Pretérito Imperfecto).",
      ru: "Повторяющееся цикличное действие в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 22,
    question: "Esta tarde yo ______ a mi abuela. (llamar)",
    translationArm: "Այսօր կեսօրից հետո ես զանգահարել եմ տատիկիս։",
    verbPrompt: "(llamar)",
    tense: "perfecto",
    triggerKeyword: "Esta tarde (Այսօր կեսօրին / ցերեկը)",
    options: ["llamé", "llamaba", "he llamado", "llamo"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta tarde» այսօրվա օրվա մի մասն է՝ Pretérito Perfecto (he llamado).",
      es: "'Esta tarde' se considera parte del marco temporal presente de hoy.",
      ru: "'Esta tarde' входит во временные рамки сегодняшнего дня."
    }
  },
  {
    id: 23,
    question: "Hace dos años Lucía ______ español. (empezar)",
    translationArm: "Երկու տարի առաջ Լուսիան սկսեց իսպաներեն սովորել։",
    verbPrompt: "(empezar)",
    tense: "indefinido",
    triggerKeyword: "Hace dos años (Երկու տարի առաջ)",
    options: ["ha empezado", "empezaba", "empezó", "empieza"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hace dos años» կոնկրետ անցյալ կետ է՝ Pretérito Indefinido (empezó).",
      es: "'Hace + tiempo' ubica el inicio en un punto preciso y cerrado del pasado.",
      ru: "'Hace + время' указывает на точечное завершённое действие в прошлом."
    }
  },
  {
    id: 24,
    question: "Antes Pedro no ______ verduras. (comer)",
    translationArm: "Նախկինում Պեդրոն բանջարեղեն չէր ուտում։",
    verbPrompt: "(comer)",
    tense: "imperfecto",
    triggerKeyword: "Antes (Նախկինում)",
    options: ["comió", "comía", "ha comido", "come"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Antes» նկարագրում է նախկին սովորություն՝ Pretérito Imperfecto (comía).",
      es: "Describe un hábito o costumbre previa (Pretérito Imperfecto).",
      ru: "Описывает прежнюю привычку или режим питания (Pretérito Imperfecto)."
    }
  },
  {
    id: 25,
    question: "¿______ alguna vez paella? (probar, vosotros)",
    translationArm: "Դուք երբևէ պաեյա փորձե՞լ եք։",
    verbPrompt: "(probar, vosotros)",
    tense: "perfecto",
    triggerKeyword: "¿Alguna vez? (Երբևէ՞)",
    options: ["Probasteis", "Probabais", "Habéis probado", "Probáis"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Alguna vez» (երբևէ) ձևակերպումը պահանջում է Pretérito Perfecto (Habéis probado).",
      es: "Pregunta sobre experiencias vividas con vosotros (Habéis probado).",
      ru: "Вопрос о жизненном опыте во 2 лице мн. ч. (Pretérito Perfecto)."
    }
  },
  {
    id: 26,
    question: "Ayer por la mañana Ana ______ el autobús. (perder)",
    translationArm: "Երեկ առավոտյան Անան բաց թողեց ավտոբուսը։",
    verbPrompt: "(perder)",
    tense: "indefinido",
    triggerKeyword: "Ayer por la mañana (Երեկ առավոտյան)",
    options: ["perdía", "ha perdido", "perdió", "pierde"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ayer por la mañana» ավարտված պահ է՝ Pretérito Indefinido (perdió).",
      es: "Momento cerrado y acción puntual (perdió).",
      ru: "Завершённый конкретный момент в прошлом (Pretérito Indefinido)."
    }
  },
  {
    id: 27,
    question: "Cuando mi madre era joven, ______ mucho. (bailar)",
    translationArm: "Երբ մայրիկս երիտասարդ էր, շատ էր պարում։",
    verbPrompt: "(bailar)",
    tense: "imperfecto",
    triggerKeyword: "Cuando mi madre era joven (Երբ մայրս երիտասարդ էր)",
    options: ["bailó", "ha bailado", "bailaba", "baila"],
    correctOptionIndex: 2,
    explanation: {
      arm: "Երիտասարդության տարիների սովորության նկարագրություն՝ Pretérito Imperfecto (bailaba).",
      es: "Hábito durante un período de la juventud (Pretérito Imperfecto).",
      ru: "Привычка в период молодости (Pretérito Imperfecto)."
    }
  },
  {
    id: 28,
    question: "Esta semana Pedro ______ cinco ejercicios de matemáticas. (hacer)",
    translationArm: "Այս շաբաթ Պեդրոն կատարել է մաթեմատիկայի հինգ վարժություն։",
    verbPrompt: "(hacer)",
    tense: "perfecto",
    triggerKeyword: "Esta semana (Այս շաբաթ)",
    options: ["hizo", "hacía", "ha hecho", "hace"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta semana» դեռ չավարտված ժամանակ՝ Pretérito Perfecto (ha hecho).",
      es: "'Esta semana' implica tiempo no concluido (Pretérito Perfecto).",
      ru: "'Esta semana' — незавершённый временной промежуток (Pretérito Perfecto)."
    }
  },
  {
    id: 29,
    question: "En 2020 nosotros ______ en otra ciudad. (vivir)",
    translationArm: "2020 թվականին մենք ապրեցինք մեկ այլ քաղաքում։",
    verbPrompt: "(vivir)",
    tense: "indefinido",
    triggerKeyword: "En 2020 (2020 թվականին)",
    options: ["hemos vivido", "vivíamos", "vivimos", "vivimos ahora"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«En 2020» փակված, ավարտված տարեթիվ է՝ Pretérito Indefinido (vivimos).",
      es: "Período temporal cerrado con fecha concreta (Pretérito Indefinido).",
      ru: "Завершённый календарный год в прошлом (Pretérito Indefinido)."
    }
  },
  {
    id: 30,
    question: "Todos los domingos mi familia ______ en casa de mis abuelos. (comer)",
    translationArm: "Ամեն կիրակի իմ ընտանիքը ուտում էր տատիկիս ու պապիկիս տանը։",
    verbPrompt: "(comer)",
    tense: "imperfecto",
    triggerKeyword: "Todos los domingos (Ամեն կիրակի)",
    options: ["comió", "comía", "ha comido", "comerá"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Todos los domingos» ցույց է տալիս կանոնավոր սովորություն անցյալում՝ Pretérito Imperfecto (comía).",
      es: "Costumbre y rutina semanal en el pasado (Pretérito Imperfecto).",
      ru: "Еженедельная регулярная традиция в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 31,
    question: "Hoy yo no ______ tiempo para descansar. (tener)",
    translationArm: "Այսօր ես հանգստանալու ժամանակ չեմ ունեցել։",
    verbPrompt: "(tener)",
    tense: "perfecto",
    triggerKeyword: "Hoy (Այսօր)",
    options: ["tuve", "tenía", "he tenido", "tengo"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hoy» բնութագրում է այսօրվա օրը՝ Pretérito Perfecto (he tenido).",
      es: "'Hoy' rige Pretérito Perfecto para la primera persona.",
      ru: "'Hoy' требует форму Pretérito Perfecto от первого лица."
    }
  },
  {
    id: 32,
    question: "El mes pasado Pedro ______ un teléfono nuevo. (comprar)",
    translationArm: "Անցած ամիս Պեդրոն նոր հեռախոս գնեց։",
    verbPrompt: "(comprar)",
    tense: "indefinido",
    triggerKeyword: "El mes pasado (Անցած ամիս)",
    options: ["compró", "compraba", "ha comprado", "compra"],
    correctOptionIndex: 0,
    explanation: {
      arm: "«El mes pasado» ավարտված ամիս է՝ Pretérito Indefinido (compró).",
      es: "'El mes pasado' sitúa la compra en un tiempo finalizado.",
      ru: "'El mes pasado' указывает на завершённый месяц в прошлом."
    }
  },
  {
    id: 33,
    question: "Cuando estudiaba en la escuela, Lucía ______ a las siete cada día. (levantarse)",
    translationArm: "Երբ Լուսիան դպրոցում էր սովորում, ամեն օր ժամը յոթին էր արթնանում։",
    verbPrompt: "(levantarse)",
    tense: "imperfecto",
    triggerKeyword: "Cada día (Ամեն օր)",
    options: ["se levantó", "se ha levantado", "se levantaba", "se levanta"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Cada día» ամենօրյա ռեժիմ անցյալում՝ Pretérito Imperfecto (se levantaba).",
      es: "Rutina diaria escolar en el pasado (Pretérito Imperfecto).",
      ru: "Ежедневная школьная рутина в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 34,
    question: "¿Dónde ______ el verano pasado? (estar, vosotros)",
    translationArm: "Որտե՞ղ էիք անցած ամռանը։",
    verbPrompt: "(estar, vosotros)",
    tense: "indefinido",
    triggerKeyword: "El verano pasado (Անցած ամառ)",
    options: ["habéis estado", "estabais", "estuvisteis", "estáis"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El verano pasado» ավարտված ժամանակահատված՝ Pretérito Indefinido (estuvisteis).",
      es: "Acción enmarcada en el verano pasado finalizado (estuvisteis).",
      ru: "Завершённый временной отрезок 'прошлым летом' (estuvisteis)."
    }
  },
  {
    id: 35,
    question: "Este año nosotros ______ mucho español. (aprender)",
    translationArm: "Այս տարի մենք շատ իսպաներեն ենք սովորել։",
    verbPrompt: "(aprender)",
    tense: "perfecto",
    triggerKeyword: "Este año (Այս տարի)",
    options: ["aprendimos", "aprendíamos", "hemos aprendido", "aprendemos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Este año» ընթացիկ տարին է՝ Pretérito Perfecto (hemos aprendido).",
      es: "'Este año' continúa en el presente (Pretérito Perfecto).",
      ru: "'Este año' (в этом году) продолжается в настоящем (Pretérito Perfecto)."
    }
  },
  {
    id: 36,
    question: "Ayer Lucía me ______ una historia interesante. (contar)",
    translationArm: "Երեկ Լուսիան ինձ մի հետաքրքիր պատմություն պատմեց։",
    verbPrompt: "(contar)",
    tense: "indefinido",
    triggerKeyword: "Ayer (Երեկ)",
    options: ["contaba", "ha contado", "contó", "cuenta"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ayer» կոնկրետ ավարտված գործողություն՝ Pretérito Indefinido (contó).",
      es: "Acción concreta y concluida ayer (contó).",
      ru: "Конкретное завершённое действие вчера (Pretérito Indefinido)."
    }
  },
  {
    id: 37,
    question: "De niño, Carlos ______ miedo a los perros. (tener)",
    translationArm: "Երեխա ժամանակ Կառլոսը վախենում էր շներից։",
    verbPrompt: "(tener)",
    tense: "imperfecto",
    triggerKeyword: "De niño (Երեխա ժամանակ)",
    options: ["tuvo", "tenía", "ha tenido", "tiene"],
    correctOptionIndex: 1,
    explanation: {
      arm: "Մանկության հոգեբանական վիճակի նկարագրություն՝ Pretérito Imperfecto (tenía).",
      es: "Descripción de un estado emocional constante en la infancia.",
      ru: "Описание эмоционального состояния в детстве (Pretérito Imperfecto)."
    }
  },
  {
    id: 38,
    question: "¿______ ya la película nueva? (ver, tú)",
    translationArm: "Արդեն դիտե՞լ ես նոր ֆիլմը։",
    verbPrompt: "(ver, tú)",
    tense: "perfecto",
    triggerKeyword: "¿Ya? (Արդեն՞)",
    options: ["Viste", "Veías", "Has visto", "Ves"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ya» ցույց է տալիս արդյունք ներկա պահի դրությամբ՝ Pretérito Perfecto (Has visto).",
      es: "'Ya' vincula el visionado de la película con el presente.",
      ru: "'Ya' связывает действие с настоящим моментом (Pretérito Perfecto)."
    }
  },
  {
    id: 39,
    question: "El viernes pasado nosotros ______ con nuestros amigos. (cenar)",
    translationArm: "Անցած ուրբաթ մենք ընթրեցինք մեր ընկերների հետ։",
    verbPrompt: "(cenar)",
    tense: "indefinido",
    triggerKeyword: "El viernes pasado (Անցած ուրբաթ)",
    options: ["hemos cenado", "cenábamos", "cenamos", "cenaremos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El viernes pasado» ավարտված օր է անցյալում՝ Pretérito Indefinido (cenamos).",
      es: "Acción terminada en un día pasado específico.",
      ru: "Действие завершено в конкретную прошлую пятницу (Pretérito Indefinido)."
    }
  },
  {
    id: 40,
    question: "Cuando hacía buen tiempo, Pedro ______ en el parque. (correr)",
    translationArm: "Երբ եղանակը լավ էր, Պեդրոն վազում էր այգում։",
    verbPrompt: "(correr)",
    tense: "imperfecto",
    triggerKeyword: "Cuando hacía buen tiempo (Երբ եղանակը լավ էր)",
    options: ["corrió", "corría", "ha corrido", "corre"],
    correctOptionIndex: 1,
    explanation: {
      arm: "Կրկնվող գործողություն որոշակի պայմաններում՝ Pretérito Imperfecto (corría).",
      es: "Acción habitual condicionada por el clima en el pasado.",
      ru: "Повторяющееся действие при определённых погодных условиях (Pretérito Imperfecto)."
    }
  },
  {
    id: 41,
    question: "Hoy Lucía ______ muy temprano. (levantarse)",
    translationArm: "Այսօր Լուսիան շատ շուտ է արթնացել։",
    verbPrompt: "(levantarse)",
    tense: "perfecto",
    triggerKeyword: "Hoy (Այսօր)",
    options: ["se levantó", "se levantaba", "se ha levantado", "se levanta"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hoy» պահանջում է Pretérito Perfecto (se ha levantado).",
      es: "'Hoy' exige Pretérito Perfecto para verbos reflexivos.",
      ru: "'Hoy' требует форму Pretérito Perfecto для возвратного глагола."
    }
  },
  {
    id: 42,
    question: "En 2019 mis padres ______ Francia por primera vez. (visitar)",
    translationArm: "2019 թվականին ծնողներս առաջին անգամ այցելեցին Ֆրանսիա։",
    verbPrompt: "(visitar)",
    tense: "indefinido",
    triggerKeyword: "En 2019 (2019 թվականին)",
    options: ["han visitado", "visitaban", "visitaron", "visitan"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«En 2019» անցյալի կոնկրետ տարեթիվ է՝ Pretérito Indefinido (visitaron).",
      es: "Año completamente pasado (visitaron).",
      ru: "Завершённый календарный год в прошлом (Pretérito Indefinido)."
    }
  },
  {
    id: 43,
    question: "Antes nosotros ______ muchas películas los fines de semana. (ver)",
    translationArm: "Նախկինում հանգստյան օրերին մենք շատ ֆիլմեր էինք դիտում։",
    verbPrompt: "(ver)",
    tense: "imperfecto",
    triggerKeyword: "Antes / los fines de semana (Նախկինում / հանգստյան օրերին)",
    options: ["vimos", "hemos visto", "veíamos", "veremos"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Antes» և «los fines de semana» ցույց են տալիս սովորություն՝ Pretérito Imperfecto (veíamos).",
      es: "Rutina continuada de fin de semana en el pasado.",
      ru: "Привычка на выходных в прошлом (Pretérito Imperfecto)."
    }
  },
  {
    id: 44,
    question: "Esta noche Pedro ______ con su hermano por teléfono. (hablar)",
    translationArm: "Այսօր երեկոյան Պեդրոն հեռախոսով խոսել է իր եղբոր հետ։",
    verbPrompt: "(hablar)",
    tense: "perfecto",
    triggerKeyword: "Esta noche (Այսօր գիշեր / երեկոյան)",
    options: ["habló", "hablaba", "ha hablado", "habla"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta noche» այսօրվա ընթացիկ ժամանակն է՝ Pretérito Perfecto (ha hablado).",
      es: "'Esta noche' pertenece a la jornada actual en curso.",
      ru: "'Esta noche' входит в состав сегодняшнего дня (Pretérito Perfecto)."
    }
  },
  {
    id: 45,
    question: "Ayer mi profesor nos ______ un examen difícil. (poner)",
    translationArm: "Երեկ իմ ուսուցիչը մեզ բարդ քննություն տվեց։",
    verbPrompt: "(poner)",
    tense: "indefinido",
    triggerKeyword: "Ayer (Երեկ)",
    options: ["ponía", "ha puesto", "puso", "pone"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Ayer» անցյալ կոնկրետ գործողություն՝ Pretérito Indefinido (puso).",
      es: "Acción puntual completada ayer con forma irregular de poner (puso).",
      ru: "Завершённое точечное действие вчера (неправильный глагол poner -> puso)."
    }
  },
  {
    id: 46,
    question: "Cuando Pedro tenía ocho años, no ______ nadar. (saber)",
    translationArm: "Երբ Պեդրոն ութ տարեկան էր, լողալ չգիտեր։",
    verbPrompt: "(saber)",
    tense: "imperfecto",
    triggerKeyword: "Cuando tenía ocho años (Երբ ութ տարեկան էր)",
    options: ["supo", "sabía", "ha sabido", "sabe"],
    correctOptionIndex: 1,
    explanation: {
      arm: "Գիտելիքի կամ կարողության տևական վիճակ անցյալում՝ Pretérito Imperfecto (sabía).",
      es: "Habilidad o estado continuo de conocimiento en el pasado (sabía).",
      ru: "Постоянное состояние или способность/неспособность в прошлом (sabía)."
    }
  },
  {
    id: 47,
    question: "Esta semana mis amigos me ______ muchas cosas interesantes. (decir)",
    translationArm: "Այս շաբաթ ընկերներս ինձ շատ հետաքրքիր բաներ են ասել։",
    verbPrompt: "(decir)",
    tense: "perfecto",
    triggerKeyword: "Esta semana (Այս շաբաթ)",
    options: ["dijeron", "decían", "han dicho", "dicen"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Esta semana» ընթացիկ շաբաթ է՝ Pretérito Perfecto (han dicho).",
      es: "'Esta semana' requiere Pretérito Perfecto con participio irregular (dicho).",
      ru: "'Esta semana' требует Pretérito Perfecto с неправильным причастием (dicho)."
    }
  },
  {
    id: 48,
    question: "El sábado Lucía no ______ salir porque estaba cansada. (querer)",
    translationArm: "Շաբաթ օրը Լուսիան չցանկացավ դուրս գալ, որովհետև հոգնած էր։",
    verbPrompt: "(querer)",
    tense: "indefinido",
    triggerKeyword: "El sábado (Շաբաթ օրը)",
    options: ["quería", "ha querido", "quiso", "quiere"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«El sábado» կոնկրետ օրվա որոշում/մերժում՝ Pretérito Indefinido (quiso).",
      es: "Negativa o decisión en un momento puntual del pasado (quiso).",
      ru: "Отказ или решение в конкретный момент в прошлом (quiso)."
    }
  },
  {
    id: 49,
    question: "Cuando éramos niños, siempre ______ jugar fuera después de clase. (querer)",
    translationArm: "Երբ երեխաներ էինք, դասից հետո միշտ ուզում էինք դրսում խաղալ։",
    verbPrompt: "(querer)",
    tense: "imperfecto",
    triggerKeyword: "Siempre / Cuando éramos niños (Միշտ / երբ երեխաներ էինք)",
    options: ["quisimos", "queríamos", "hemos querido", "queremos"],
    correctOptionIndex: 1,
    explanation: {
      arm: "«Siempre» մանկության մշտական ցանկություն՝ Pretérito Imperfecto (queríamos).",
      es: "Deseo continuo y habitual en la infancia ('siempre queríamos').",
      ru: "Постоянное, регулярное желание в детстве (Pretérito Imperfecto)."
    }
  },
  {
    id: 50,
    question: "Hoy Pedro ______ que mañana no hay clase. (saber)",
    translationArm: "Այսօր Պեդրոն իմացել է, որ վաղը դաս չկա։",
    verbPrompt: "(saber)",
    tense: "perfecto",
    triggerKeyword: "Hoy (Այսօր)",
    options: ["supo", "sabía", "ha sabido", "sabe"],
    correctOptionIndex: 2,
    explanation: {
      arm: "«Hoy» (այսօր) ցույց է տալիս այսօրվա օրը՝ Pretérito Perfecto (ha sabido).",
      es: "'Hoy' exige Pretérito Perfecto para noticias o hechos conocidos hoy.",
      ru: "'Hoy' требует Pretérito Perfecto для новостей сегодняшнего дня."
    }
  }
];

export const MAIN_SECRET_WORD = "APROXIMADAMENTE";

export const WHEEL_SECTORS = [
  { id: '1', label: '100', type: 'points' as const, value: 100, color: '#f59e0b', textColor: '#ffffff', description: '+100 միավոր' },
  { id: '2', label: '250', type: 'points' as const, value: 250, color: '#3b82f6', textColor: '#ffffff', description: '+250 միավոր' },
  { id: '3', label: '+ (Բացել)', type: 'plus' as const, value: 0, color: '#10b981', textColor: '#ffffff', description: 'Բացել ցանկացած տառ!' },
  { id: '4', label: '500', type: 'points' as const, value: 500, color: '#8b5cf6', textColor: '#ffffff', description: '+500 միավոր' },
  { id: '5', label: '200', type: 'points' as const, value: 200, color: '#ec4899', textColor: '#ffffff', description: '+200 միավոր' },
  { id: '6', label: 'x2', type: 'double' as const, value: 0, color: '#ef4444', textColor: '#ffffff', description: 'Կրկնապատկել միավորները!' },
  { id: '7', label: '750', type: 'points' as const, value: 750, color: '#14b8a6', textColor: '#ffffff', description: '+750 միավոր' },
  { id: '8', label: '🎁 Բոնուս', type: 'prize' as const, value: 1000, color: '#f97316', textColor: '#ffffff', description: '+1000 միավոր և անակնկալ!' },
  { id: '9', label: '300', type: 'points' as const, value: 300, color: '#6366f1', textColor: '#ffffff', description: '+300 միավոր' },
  { id: '10', label: '1000', type: 'points' as const, value: 1000, color: '#eab308', textColor: '#1f2937', description: '+1000 Ջեկպոտ միավոր!' },
  { id: '11', label: '★ Շանս', type: 'chance' as const, value: 350, color: '#06b6d4', textColor: '#ffffff', description: '+350 միավոր և հարցի օգնություն!' },
  { id: '12', label: '400', type: 'points' as const, value: 400, color: '#84cc16', textColor: '#1f2937', description: '+400 միավոր' },
];
