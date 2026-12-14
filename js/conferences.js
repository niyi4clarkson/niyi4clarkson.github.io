/* =====================================================================
   CONFERENCES
   One entry per conference or workshop, newest first. Sources: the CV
   (presentations, travel grants, student awards) and the students'
   photo sets.

   Most of each page is assembled automatically from students.js:
   - match.pres   : regex tested on a student's presentations[].event.
                    The matching posters and talks are listed, and their
                    presenters are counted as attendees.
   - match.photo  : regex tested on gallery file names (e.g. "tapia26").
   - match.caption: optional regex the photo caption must also match
                    (used to separate the April and December ICERM visits).
   - match.award  : regex tested on SITE.studentAwards "event + date".
   Add talks that are not in a student profile to `talks`, and extra
   attendees without photos to `students`.
   ===================================================================== */
SITE.conferences = [
  { id: "blackwell-tapia-2026", name: "Blackwell-Tapia Conference 2026", short: "Blackwell-Tapia 2026", date: "2026-12-04", when: "December 2026",
    where: "Tapia Center, Rice University, Houston, Texas", kind: "Conference",
    role: "Attended with doctoral and master's students, who presented posters on fractional-order disease modelling and Mittag-Leffler time-differencing schemes.",
    funding: "ICERM–NSF–Rice University travel grant",
    match: { pres: /Blackwell-Tapia/, photo: /-tapia26-/ } },

  { id: "icerm-december-2026", name: "ICERM Workshop: AI-assisted Coding for Mathematical Exploration", short: "ICERM, December 2026", date: "2026-12-01", when: "December 2026",
    where: "ICERM, Brown University, Providence, Rhode Island", kind: "Workshop",
    role: "Workshop participant (semester program at ICERM). Research group members joined the visit.",
    funding: "ICERM–NSF travel grant",
    students: ["amara-eze"],
    match: { photo: /-icerm26-/, caption: /December 2026/ } },

  { id: "asa-colloquium-2026", name: "ASA Student Chapter Colloquium, Fall 2026", short: "ASA Colloquium 2026", date: "2026-10-08", when: "October 8, 2026",
    where: "Carnegie Hall, Morgan State University, Baltimore, Maryland", kind: "Colloquium",
    role: "Invited speaker at the American Statistical Association Student Chapter's second in-person meeting and colloquium, with Prof. Xuming Xie.",
    talks: [
      { who: ["iyiola"], title: "Fractional Dynamics in Probability and Statistics: Diffusion, Counting Processes, and Reliability", detail: "Invited colloquium talk: long waiting times, Mittag-Leffler waiting times, subdiffusion and fractional Poisson processes, reliability and survival.", topics: ["fnum"] }
    ],
    photoSet: "asa2026",
    match: {} },

  { id: "snas-2026", name: "5th SNAS Interdisciplinary Research Conference (SNAS 2026)", short: "SNAS 2026", date: "2026-10-15", when: "October 2026",
    where: "George Mason University, Arlington, Virginia", kind: "Conference",
    role: "Attended with Ph.D. student Amara Eze, who presented a poster on kidney disease prediction with machine learning and inertial equilibrium algorithms. Theme: “Trustworthy Innovation, Learning, and Human Development in the Age of Intelligent Systems.”",
    funding: "Society of North American Scholars doctoral research grant (Amara Eze)",
    match: { pres: /SNAS/, photo: /-snas26-/ } },

  { id: "siam-mds-2026", name: "SIAM Conference on Mathematics of Data Science (MDS26)", short: "SIAM MDS26", date: "2026-11-19", when: "November 16–20, 2026",
    where: "Salt Lake City, Utah", kind: "Conference (minisymposium co-organizer)",
    role: "Co-organizer, with Qin Sheng (Baylor University), Bruce A. Wade (University of Louisiana at Lafayette) and Abdul Khaliq (Middle Tennessee State University), of the three-session minisymposium “Advancing Computational Frontiers: Intelligent Algorithms for Optimization and Differential Equations” (MS215, MS216, MS217), on machine learning, data approximation and AI-driven methods combined with numerical algorithms for nonlinear optimization and differential equations. Attended with Ph.D. student Amara Eze, who gave a talk on a self-adaptive inertial Mann-type algorithm for image reconstruction.",
    match: { pres: /MDS26/, photo: /-mds26-/ } },

  { id: "icerm-september-2026", name: "ICERM Workshop: Extreme and Rare Events: Modeling, Algorithms, and Applications", short: "ICERM, September 2026", date: "2026-09-14", when: "September 2026",
    where: "ICERM, Brown University, Providence, Rhode Island", kind: "Workshop",
    role: "Workshop participant (ICERM–NSF travel grant). Ph.D. student Amara Eze also attended with an ICERM–NSF travel award.",
    students: ["amara-eze"],
    match: {} },

  { id: "icm-2026", name: "International Congress of Mathematicians (ICM 2026)", short: "ICM 2026", date: "2026-07-23", when: "July 2026",
    where: "Pennsylvania Convention Center, Philadelphia, Pennsylvania", kind: "Conference",
    role: "Attended with research group members.",
    funding: "American Mathematical Society travel grant",
    students: ["amara-eze", "godgift-ndiwari"],
    match: { photo: /-icm26-/ } },

  { id: "nsea-2026", name: "National Symposium on Effective and Ethical Artificial Intelligence (NSEA 2026)", short: "NSEA 2026", date: "2026-07-10", when: "July 2026",
    where: "Baltimore, Maryland", kind: "Symposium",
    role: "Attended. Theme: Human–AI Collaboration: Empowerment, Agency, and Belonging.",
    match: { pres: /NSEA/, award: /NSEA/ } },

  { id: "icm-satellite-2026", name: "ICM 2026 Satellite Conference: Industrial and Computational Mathematics (ICM@ICM)", short: "ICM Satellite 2026", date: "2026-06-01", when: "June 1–5, 2026",
    where: "Department of Mathematics, Morgan State University, Baltimore, Maryland", kind: "International conference (organizer and chair)",
    role: "Organizer and Chair of the Local Organizing Committee (with Dr. Guoping Zhang, Dr. Najat Ziyadi, Dr. Jemal Mohammed-Awel and Dr. Isabella Kemajou-Brown) of “Industrial and Computational Mathematics: Interdisciplinary Approaches to Numerical Analysis and Scientific Computing”, a satellite conference of the International Congress of Mathematicians.",
    project: "icm-satellite-2026", photoSet: "icm2026",
    match: { pres: /ICM 2026 Satellite|ICM@ICM/, photo: /-icmicm26-/, award: /ICM\) Satellite/ } },

  { id: "caarms-2026", name: "CAARMS 2026: Conference for African-American Researchers in the Mathematical Sciences", short: "CAARMS 2026", date: "2026-06-29", when: "June 2026",
    where: "Princeton University, Princeton, New Jersey", kind: "Conference",
    role: "Attended with five doctoral students, who presented posters on equilibrium-based machine learning, hierarchical optimization, fractional nerve models, Mittag-Leffler exponential integrators and predictive logistics.",
    funding: "CAARMS 2026 travel support",
    match: { pres: /CAARMS 2026/, photo: /-caarms26-/, award: /CAARMS 2026/ } },

  { id: "icerm-may-2026", name: "ICERM Workshop: Asynchronous Methods for Numerical Linear Algebra", short: "ICERM, May 2026", date: "2026-05-04", when: "May 2026",
    where: "ICERM, Brown University, Providence, Rhode Island", kind: "Workshop",
    role: "Workshop participant (ICERM–NSF travel grant). Doctoral students Samson Ajibade, Godgift Ndiwari and Justus Ademuyiwa also attended.",
    students: ["samson-ajibade", "godgift-ndiwari", "justus-ademuyiwa", "amara-eze"],
    match: {} },

  { id: "icerm-april-2026", name: "ICERM Workshops: Nonlinear Waves; Simulation-Based Optimization with Applications", short: "ICERM, April 2026", date: "2026-04-15", when: "April 2026",
    where: "ICERM, Brown University, Providence, Rhode Island", kind: "Workshop",
    role: "Workshop participant: “Nonlinear Waves: From Theoretical and Computational Advances to Experimental Observations” and “Simulation-Based Optimization with Applications” (semester program at ICERM). Doctoral students joined the visit.",
    funding: "ICERM–NSF travel grants",
    students: ["amara-eze"],
    match: { photo: /-icerm26-/, caption: /April 2026/ } },

  { id: "jmm-2026", name: "Joint Mathematics Meetings (JMM 2026)", short: "JMM 2026", date: "2026-01-05", when: "January 2026",
    where: "Washington, DC", kind: "Conference",
    role: "Attended with research group members. Doctoral students Odirachukwunma Ugwu and Godgift Ndiwari gave contributed talks (Justus Ademuyiwa co-authored Godgift’s talk).",
    students: ["amara-eze"],
    match: { pres: /JMM 2026/, photo: /-jmm26-/ } },

  { id: "csgs-2026", name: "Council of Southern Graduate Schools (CSGS) 2026 Annual Conference: Three Minute Thesis Competition", short: "CSGS 2026 3MT", date: "2026-02-01", when: "February 2026",
    where: "Baton Rouge, Louisiana", kind: "Conference",
    role: "Ph.D. student Madushi Wickramasinghe represented Morgan State University in the regional Three Minute Thesis (3MT) competition, presenting her G-FETD-GRDP-PC method for time-fractional reaction-diffusion equations.",
    students: ["madushi-wickramasinghe"],
    match: { pres: /CSGS/, photo: /-csgs26-/, award: /Southern Graduate Schools/ } },

  { id: "diods-2026", name: "Driving the Impact of Data Science (DIoDS) Conference", short: "DIoDS 2026", date: "2026-02-15", when: "February 2026",
    where: "Harvey Mudd College, Claremont, California", kind: "Conference",
    role: "Attended (DIoDS travel support). Ph.D. student Amara Eze presented her research.",
    funding: "DIoDS travel support",
    match: { pres: /DIoDS/ } },

  { id: "siam-an25", name: "Third Joint SIAM/CAIMS Annual Meetings (AN25)", short: "SIAM AN25", date: "2025-07-31", when: "July 28 – August 1, 2025",
    where: "Palais des congrès de Montréal, Québec, Canada", kind: "Conference",
    role: "Invited speaker and co-organizer, with Bruce A. Wade (University of Louisiana at Lafayette), of minisymposium MS128. Former Ph.D. student Madushi Wickramasinghe presented her doctoral research.",
    funding: "U.S. National Science Foundation travel support",
    talks: [
      { who: ["iyiola"], title: "Enhancing Machine Learning Models for Nonlinear Optimization Problems in Biomedical Applications Using Novel Iterative Schemes", detail: "Invited talk.", topics: ["ml", "fp", "bio"] },
      { who: ["iyiola"], title: "Advancing Computational Frontiers: Machine Learning/Artificial Intelligence and Numerical Algorithms for Nonlinear Optimization and Differential Equations", detail: "Minisymposium MS128 (co-organizer with Bruce A. Wade): machine learning, AI and numerical algorithms for nonlinear optimization and differential equations.", topics: ["ml", "fnum", "vi"] }
    ],
    match: { pres: /AN25/, photo: /-an25-/ } },

  { id: "ipc-imsi-2025", name: "Infinite Possibilities Conference (IPC 2025)", short: "IPC 2025, IMSI", date: "2025-04-11", when: "April 2025",
    where: "Institute for Mathematical and Statistical Innovation (IMSI), University of Chicago, Illinois", kind: "Conference",
    role: "Speaker. Attended with doctoral students, who presented a poster on analytical solutions of generalized nerve models.",
    funding: "IPC travel support",
    talks: [
      { who: ["iyiola"], title: "A New Extragradient Inertial Type Scheme: Extreme Learning Machine Application", detail: "Talk.", topics: ["vi", "fp", "ml"] }
    ],
    match: { pres: /Infinite Possibilities/, photo: /-ipc25-/ } },

  { id: "fuoye-icammda-2024", name: "ICAMMDA One-Day Seminar, Federal University Oye-Ekiti", short: "FUOYE keynote 2024", date: "2024-11-14", when: "November 14, 2024",
    where: "Department of Mathematics, Federal University Oye-Ekiti (FUOYE), Ekiti State, Nigeria", kind: "Keynote",
    role: "Keynote speaker at a one-day seminar organized by the International Centre for Applied Mathematical Modelling and Data Analytics (ICAMMDA) with the FUOYE Department of Mathematics, at the invitation of Prof. Emmanuel Afolabi Bakare, Director of ICAMMDA. Part of the same November 2024 visit to Nigeria as his keynote lecture at the University of Ibadan Departmental Workshop (November 13). The two-day visit included meetings with the Head of Mathematics, the Dean and the Vice-Chancellor on future collaboration.",
    talks: [
      { who: ["iyiola"], title: "Generalized Differential Equations: Numerical Solutions and Applications in Biological Models", detail: "Keynote presentation: numerical solution of generalized (fractional) differential equations and their applications in biological models.", topics: ["fnum"] }
    ],
    photoSet: "fuoye2024",
    match: {} },

  { id: "ui-research-visit-2024", name: "Departmental Workshop keynote and research visit, Department of Mathematics, University of Ibadan", short: "University of Ibadan 2024", date: "2024-11-13", when: "November 13, 2024 (visit November 9–19, 2024)",
    where: "Department of Mathematics, University of Ibadan, Ibadan, Nigeria", kind: "Keynote / invited lecture (international)",
    role: "Keynote/invited speaker at the Departmental Workshop during a research visit to the Department of Mathematics, at the invitation of Prof. Ezekiel Olusola Ayoola, Prof. Peter Arawomo and the Head of Department, Prof. Murphy E. Egwe. Part of the same November 2024 visit to Nigeria as the ICAMMDA keynote at Federal University Oye-Ekiti (November 14).",
    talks: [
      { who: ["iyiola"], title: "Fractional Calculus: Numerical Solutions and Applications in Biological Models", detail: "Keynote / invited lecture, Departmental Workshop: numerical methods for fractional differential equations and how they help explain complex biological systems.", topics: ["fnum"] }
    ],
    photoSet: "ibadan2024",
    match: {} },

  { id: "nam-mathfest-2024", name: "NAM Undergraduate MATHFest XXXIV", short: "NAM MATHFest 2024", date: "2024-09-14", when: "September 13–15, 2024",
    where: "Prairie View A&M University, Texas", kind: "Conference",
    role: "Attended with doctoral students, who gave oral presentations on September 14. Madushi Wickramasinghe won 1st Place in the Outstanding Graduate Oral Presentation competition for “Efficient Generalized Exponential Integrator Scheme for Solving Non-integer Order Differential Equations”, and Amara Eze and Odirachukwunma Ugwu won 3rd Place for “A Novel Approach for Solving Image Reconstruction Problem”.",
    students: ["madushi-wickramasinghe", "amara-eze", "odirachukwunma-ugwu"],
    match: { pres: /MATHFest 2024/, photo: /-mathfest24-/, award: /MATHFest 2024/ } },

  { id: "caarms-2024", name: "CAARMS 2024: Conference for African-American Researchers in the Mathematical Sciences", short: "CAARMS 2024", date: "2024-06-20", when: "June 2024",
    where: "Tufts University, Massachusetts", kind: "Conference",
    role: "Attended with doctoral students, who presented posters and talks on bilevel variational inequalities, variational inclusions and exponential integrators. Amara Eze (Best Modeling) and Odirachukwunma Ugwu (Best Algorithm) received Angela E. Grant, PhD Poster Awards.",
    funding: "CAARMS 2024 travel support",
    students: ["amara-eze", "odirachukwunma-ugwu", "madushi-wickramasinghe"],
    match: { pres: /(^|[^-])CAARMS 2024/, photo: /-caarms24-/, award: /CAARMS 2024/ } },

  { id: "siam-la24", name: "SIAM Conference on Applied Linear Algebra (LA24)", short: "SIAM LA24", date: "2024-05-13", when: "May 13–17, 2024",
    where: "Sorbonne Université, Paris, France", kind: "Conference",
    role: "Speaker. Attended with three Ph.D. students, Amara Eze, Madushi Wickramasinghe and Odirachukwunma Ugwu, who gave talks on May 15 on variational inclusion, split variational inclusion and bilevel variational inequality problems.",
    students: ["amara-eze", "madushi-wickramasinghe", "odirachukwunma-ugwu"],
    talks: [
      { who: ["iyiola"], title: "Generalized Mittag-Leffler Functions and Its Rational Approximations with Real Distinct Poles", detail: "Talk, May 17, 2024.", topics: ["fnum"] }
    ],
    photoSet: "la24",
    match: { pres: /LA24/, photo: /-la24-/ } }
];

/* Topic keywords used to tag presentations automatically (ids from SITE.topicLabels). */
SITE.confTopicRules = [
  [/image|reconstruction/i, "img"],
  [/inertial|Mann|extragradient|Popov/i, "fp"],
  [/extragradient|Popov|hierarchical/i, "vi"],
  [/equilibrium/i, "eq"],
  [/machine learning|learning machine|predict/i, "ml"],
  [/Mittag-Leffler|rational/i, "ml-rat"],
  [/time-differencing|numerical method|fractional dynamical|Adams|Numerical Simulation/i, "fnum"],
  [/analytical|q-HAM/i, "fan"],
  [/Chagas|cancer|nerve|biomedical|reinfestation/i, "bio"]
];
