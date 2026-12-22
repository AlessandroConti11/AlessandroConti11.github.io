// Il tuo CV. Un testo puo' essere una stringa, oppure { en: "...", it: "..." }.
// Metti sempre le voci piu' recenti in alto.
const CV = {
  // La prima esperienza con to: null compare anche sotto la foto, nella pagina about.
  experience: [
    {
      from: "2026",
      to: null, // null = lavoro attuale
      role: { en: "Cybersecurity Consultant", it: "Consulente di cybersecurity" },
      company: "Spike Reply S.r.l - Reply group",
      details: { en: "IAM project, API security governance", it: "progetto IAM, governance della sicurezza delle API" },
    },
  ],

  education: [
    {
      year: "2026",
      title: { en: "Master's Degree in Computer Engineering", it: "Laurea magistrale in Ingegneria Informatica" },
      place: { en: "Politecnico di Milano, Milan, Italy", it: "Politecnico di Milano, Milano, Italia" },
      // Un elenco di esami per ogni anno di corso.
      courses: [
        [
          "Data Base 2",
          "Distributed Systems",
          "Formal Language and Compilers",
          "Foundations of Operations Research",
          "Software Engineering 2",
          "Advanced Computer Architectures",
          "Computer Security",
          "Computing Infrastructures",
          "Internet of Things",
          "Model Identification and Data Analysis (1st module)",
        ],
        [
          "Advanced Operating System",
          "Game Theory",
          "Logica e Algebra 2",
          "Offensive and Defensive Cybersecurity",
          "Performance Evaluation and Applications",
          "Computer Graphics",
          "Cryptography and Architectures for Computer Security",
          "Digital Forensics and Cybercrime",
          "Formal Methods for Concurrent and Real-Time Systems",
          "Human and Physical Aspects of Security",
        ],
      ],
    },
    {
      year: "2023",
      title: { en: "Bachelor's Degree in Computer Engineering", it: "Laurea triennale in Ingegneria Informatica" },
      place: { en: "Politecnico di Milano, Milan, Italy", it: "Politecnico di Milano, Milano, Italia" },
      courses: [
        [
          "Analisi Matematica 1",
          "Geometria e Algebra Lineare",
          "Fondamenti di Informatica",
          "Fisica",
          "Fondamenti di Comunicazione e Internet",
          "Elettrotecnica",
        ],
        [
          "Analisi Matematica 2",
          "Architettura dei Calcolatori e Sistemi Operativi",
          "Chimica Generale",
          "Logica e Algebra",
          "Fondamenti di Automatica",
          "Algoritmi e Principi dell’Informatica",
          "Probabilità e Statistica per l’Informatica",
          "Prova Finale (Algoritmi e Strutture Dati)",
        ],
        [
          "Ingegneria del Software",
          "Sistemi Informativi",
          "Fondamenti di Elettronica",
          "Reti Logiche",
          "Basi di Dati 1",
          "Prova Finale (Reti Logiche)",
          "Sicurezza delle Reti",
          "Economia e Organizzazione Aziendale",
          "Tecnologie Informatiche per il Web",
          "Meccanica",
          "Prova Finale (Ingegneria del Software)",
        ],
      ],
    },
    {
      year: "2020",
      title: { en: "Scientific high school diploma, Applied Sciences", it: "Diploma di Liceo Scientifico opzione Scienze Applicate" },
      place: { en: "I.I.S. James Clark Maxwell, Milan, Italy", it: "I.I.S. James Clark Maxwell, Milano, Italia" },
    },
  ],

  certifications: [
    { year: "2026", title: "Kong Gateway Operations", place: "Kong Inc." },
    { year: "2026", title: "Kong Gateway Foundations", place: "Kong Inc." },
  ],

  info: [
    "Alessandro Conti",
    { en: "Born 11th January 2002", it: "Nato l’11 gennaio 2002" },
    { en: "Italian, English", it: "Italiano, inglese" },
  ],

  interests: [
    { en: "Cyber-Security", it: "Cybersecurity" },
    { en: "Programming", it: "Programmazione" },
    { en: "Operating Systems", it: "Sistemi operativi" },
    { en: "Open Source Software", it: "Software open source" },
  ],

  otherInterests: [{ en: "Swim", it: "Nuoto" }, { en: "Football", it: "Calcio" }, { en: "Animation", it: "Animazione" }, { en: "Comics", it: "Fumetti" }],
};
