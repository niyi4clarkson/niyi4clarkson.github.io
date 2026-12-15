/* =====================================================================
   PUBLICATIONS DATA  (source: CV, December 2026; corrections from the
   2026 research statement where it gives fuller citation details)
   ---------------------------------------------------------------------
   To add a paper, copy one object and edit it. Fields:
     id, title, authors[], journal, details (volume(issue), pages),
     year, doi (ONLY if verified), url (publisher page, optional),
     pdf (public full text, optional, e.g. "assets/documents/x.pdf"),
     abstract (optional, only if you may publish it),
     areas: any of "numerical" | "optimization" | "sciml" | "biology"
     students: ids from js/students.js
     gradStudentCoauthor: true if a student author is marked * in the CV
     markedAuthor: true if marked † in the CV (corresponding and/or first/last author)
     projects: ids from js/research.js  apps: ids from js/applications.js
     featured: short label to place it in "Featured publications"
   ===================================================================== */
var SITE = window.SITE = window.SITE || {};
SITE.publications = [{"id": "p001", "cvNo": 1, "title": "A new strongly convergent adaptive inertial subgradient extragradient method with convergence rates", "authors": ["Y. Yao", "O.S. Iyiola", "A. Adamu", "Y. Shehu"], "journal": "Journal of Optimization Theory and Applications", "details": "210, Article 44", "year": 2026, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.1007/s10957-026-03080-5", "verified": "Author-confirmed publisher metadata"},
{"id": "p002", "cvNo": 2, "title": "Solving split pseudomonotone equilibrium problems with multiple output sets: applications in machine learning for medical diagnosis", "authors": ["O.S. Iyiola", "A.R. Eze", "T.O. Alakoya", "O.T. Mewomo", "W. Attipoe"], "journal": "Axioms", "details": "15(9)", "year": 2026, "areas": ["optimization", "sciml"], "students": ["amara-eze", "wisdom-attipoe"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article"},
{"id": "p003", "cvNo": 3, "title": "Fast and efficient optimization algorithms for split variational inequality problem with applications in data classification problems", "authors": ["L. Madu", "O.S. Iyiola", "B. Wade"], "journal": "Journal of Industrial and Management Optimization", "details": "22(8), 3605–3667", "year": 2026, "areas": ["optimization", "sciml"], "students": ["lovelyn-madu"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.3934/jimo.2026131", "verified": "Author-confirmed publisher metadata", "pdf": "assets/documents/papers/p003.pdf", "license": "CC BY 4.0"},
{"id": "p004", "cvNo": 4, "title": "A New Popov’s Method for Solving Quasimonotone Variational Inequalities with Applications in Optimal Control Problems and Machine Learning Algorithms", "authors": ["O.S. Iyiola", "M.U. Wickramasinghe", "T.O. Alakoya", "O.T. Mewomo", "O. Ogunleye"], "journal": "Networks and Spatial Economics", "details": "1–70", "year": 2026, "areas": ["optimization", "sciml"], "students": ["madushi-wickramasinghe", "olaoluwa-ogunleye"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1007/s11067-026-09738-x", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p004.pdf", "license": "CC BY 4.0"},
{"id": "p005", "cvNo": 5, "title": "An Enhanced Mann-type Algorithm for Split Equality Monotone Variational Inclusions and Fixed Point Problems: Applications in Image Recovery", "authors": ["A.R. Eze", "M.U. Wickramasinghe", "T.O. Alakoya", "O.T. Mewomo", "O.S. Iyiola"], "journal": "Journal of Computational and Applied Mathematics", "details": "487, 117722", "year": 2026, "areas": ["optimization", "sciml"], "students": ["amara-eze", "madushi-wickramasinghe"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1016/j.cam.2026.117722", "verified": "DOI taken from the published PDF"},
{"id": "p006", "cvNo": 6, "title": "A new inertial iteration for a countable family of nonexpansive mappings", "authors": ["Y. Shehu", "O.S. Iyiola", "X. Qin", "J.C. Yao"], "journal": "Fixed Point Theory", "details": "27(2), 679–692", "year": 2026, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p007", "cvNo": 7, "title": "Modified Halpern-type splitting algorithm for common solutions of equilibrium problems and monotone inclusion problems in reflexive Banach spaces", "authors": ["Y. Dai", "G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "", "year": 2026, "doi": "10.1007/s11075-026-02345-4", "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p008", "cvNo": 8, "title": "A Novel Generalized Time-Stepping Scheme for Time-Fractional Reaction-Diffusion Models Using A New Rational Function Approximation of Mittag-Leffler Functions", "authors": ["M.U. Wickramasinghe", "O.S. Iyiola"], "journal": "Axioms", "details": "15 (4), 288", "year": 2026, "areas": ["numerical"], "students": ["madushi-wickramasinghe"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.3390/axioms15040288", "verified": "DOI taken from the published PDF", "license": "CC BY 4.0", "openAccess": true},
{"id": "p009", "cvNo": 9, "title": "An inertia based viscosity type regularized splitting scheme for finding common solutions of split monotone variational inclusion and fixed point problems", "authors": ["Y. Arfat", "O.S. Iyiola", "M.U. Wickramasinghe", "P. Kumam", "M.A.A. Khan"], "journal": "Annals of Operations Research", "details": "", "year": 2026, "doi": "10.1007/s10479-026-07139-4", "areas": ["optimization"], "students": ["madushi-wickramasinghe"], "gradStudentCoauthor": true, "markedAuthor": false, "type": "Journal article"},
{"id": "p010", "cvNo": 10, "title": "An efficient single projection scheme for solving bilevel variational inequality problems: application to fractional programming problem", "authors": ["T.O. Alakoya", "A.R. Eze", "O.S. Iyiola", "O.T. Mewomo", "O. Ugwu"], "journal": "Results in Mathematics", "details": "80 (214)", "year": 2025, "areas": ["optimization"], "students": ["amara-eze", "odirachukwunma-ugwu"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1007/s00025-025-02528-w", "verified": "DOI taken from the published PDF"},
{"id": "p011", "cvNo": 11, "title": "A new second-order accurate strang splitting type exponential integrator for semilinear parabolic problems", "authors": ["S. Rasheed", "O.S. Iyiola", "B. Wade"], "journal": "Mathematics and Computers in Simulation", "details": "240, 538–557", "year": 2026, "areas": ["numerical"], "students": ["saburi-rasheed"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1016/j.matcom.2025.07.028", "verified": "DOI taken from the published PDF"},
{"id": "p012", "cvNo": 12, "title": "A new approach via the subgradient extragradient method to solving pseudomonotone equilibrium problems in Hilbert spaces", "authors": ["S. Reich", "D.V. Thong", "O.S. Iyiola", "Y. Shehu", "N.H. Duong"], "journal": "Optimization", "details": "1–30", "year": 2025, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.1080/02331934.2025.2526724", "verified": "DOI taken from the published PDF"},
{"id": "p013", "cvNo": 13, "title": "Three inertial acceleration algorithms for solving non-monotone equilibrium problems in Hilbert spaces", "authors": ["Y. Yao", "O.S. Iyiola", "Y. Shehu"], "journal": "Acta Mathematica Scientia", "details": "45B(4), 1674–1700", "year": 2025, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.1007/s10473-025-0423-0", "verified": "DOI taken from the published PDF"},
{"id": "p014", "cvNo": 14, "title": "Numerical and Theoretical Treatments of the Optimal Control Model for the Interaction Between Diabetes and Tuberculosis", "authors": ["S. Rasheed", "O.S. Iyiola", "S.I. Oke", "B. Wade"], "journal": "Algorithms", "details": "18 (6), 348", "year": 2025, "areas": ["biology", "sciml"], "students": ["saburi-rasheed"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.3390/a18060348", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p014.pdf", "license": "CC BY 4.0"},
{"id": "p015", "cvNo": 15, "title": "An efficient algorithm based on viscosity Tseng-type method for solving split hierarchical monotone variational inclusion problems with multiple output sets", "authors": ["M.U. Wickramasinghe", "O. Ugwu", "T.O. Alakoya", "O.T. Mewomo", "O.S. Iyiola"], "journal": "Journal of Industrial and Management Optimization", "details": "21(4), 2558–2595", "year": 2025, "areas": ["optimization"], "students": ["madushi-wickramasinghe", "odirachukwunma-ugwu"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.3934/jimo.2024184", "verified": "DOI taken from the published PDF"},
{"id": "p016", "cvNo": 16, "title": "A robust numerical scheme for solving Riesz-tempered fractional reaction-diffusion equations", "authors": ["M. Partohaghigh", "E.O. Asante-asaman", "O.S. Iyiola"], "journal": "Journal of Computational and Applied Mathematics", "details": "450, 115992", "year": 2024, "areas": ["numerical"], "students": ["mohammad-partohaghighi"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1016/j.cam.2024.115992", "verified": "DOI taken from the published PDF"},
{"id": "p017", "cvNo": 17, "title": "Prediction of chronic kidney disease degeneration with machine learning", "authors": ["P. Wagenius", "J. Harrison", "M. Aminian", "A.K. Berryman", "G.S. Brennan", "Z. Cao", "C.S. Chang", "O.S. Iyiola", "Q. Jones", "Y. Kim", "K. Matsuda", "B. Metherall", "S.A. Tsiorintsoa", "N. Varzgani"], "journal": "Mathematics in Industry Reports (MIIR)", "details": "", "year": 2024, "areas": ["sciml", "biology"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Industrial research report", "doi": "10.33774/miir-2024-lj5gd-v2", "verified": "DOI taken from the published PDF"},
{"id": "p018", "cvNo": 18, "title": "Inertial-like Tseng’s extragradient method for solving pseudomonotone variational inequalities with non-lipschitz operators in reflexive Banach spaces", "authors": ["T.O. Alakoya", "O.T. Mewomo", "A. Eze", "O.S. Iyiola"], "journal": "Mathematical Methods in Applied Sciences", "details": "47, 9637–9668", "year": 2024, "areas": ["optimization"], "students": ["amara-eze"], "gradStudentCoauthor": true, "markedAuthor": false, "type": "Journal article", "doi": "10.1002/mma.10087", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p018.pdf", "license": "CC BY-NC 4.0"},
{"id": "p019", "cvNo": 19, "title": "Generalized proximal point algorithms with correction terms and extrapolation", "authors": ["Y. Yao", "O.S. Iyiola", "Y. Shehu"], "journal": "Journal of Industrial and Management Optimization", "details": "", "year": 2024, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.3934/jimo.2023160", "verified": "DOI taken from the published PDF"},
{"id": "p020", "cvNo": 20, "title": "A new self-adaptive inertial CQ-algorithm for solving convex feasibility and monotone inclusion problems", "authors": ["C.D. Enyi", "O.S. Iyiola", "C.G. Ezea"], "journal": "International Journal of Nonlinear Sciences and Numerical Simulation", "details": "24(8), 3039–3069", "year": 2024, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p021", "cvNo": 21, "title": "Mann-type approximation scheme for solving a new class of split inverse problems in Hilbert spaces", "authors": ["M.U. Wickramasinghe", "O.T. Mewomo", "T.O. Alakoya", "O.S. Iyiola"], "journal": "Applicable Analysis", "details": "1–31", "year": 2024, "areas": ["optimization"], "students": ["madushi-wickramasinghe"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.1080/00036811.2023.2233977", "verified": "DOI taken from the published PDF"},
{"id": "p022", "cvNo": 22, "title": "A fully adaptive method for variational inequalities with quasi-monotonicity", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Applied Numerical Mathematics", "details": "194, 18–43", "year": 2023, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article", "doi": "10.1016/j.apnum.2023.08.005", "verified": "DOI taken from the published PDF"},
{"id": "p023", "cvNo": 23, "title": "On Fixed Point Algorithms for Solving Split Inverse Problems with Applications", "authors": ["O. Ogunleye", "O.T. Mewomo", "T.O. Alakoya", "O.S. Iyiola"], "journal": "Applied Set-Valued Analysis & Optimization", "details": "5(3), 451–476", "year": 2023, "areas": ["optimization"], "students": ["olaoluwa-ogunleye"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.23952/asvao.5.2023.3.08", "verified": "DOI taken from the published PDF"},
{"id": "p024", "cvNo": 24, "title": "A second-order accurate Crank-Nicholson type scheme for nonlinear time-space reaction-diffusion equations over time-graded meshes", "authors": ["Y.O. Afolabi", "T.A. Biala", "O.S. Iyiola", "B.A. Wade", "A.Q.M. Khaliq"], "journal": "Fractal and Fractional", "details": "7(1), 40", "year": 2023, "areas": ["numerical"], "students": ["yusuf-afolabi"], "gradStudentCoauthor": true, "markedAuthor": false, "type": "Journal article", "doi": "10.3390/fractalfract7010040", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p024.pdf", "license": "CC BY 4.0"},
{"id": "p025", "cvNo": 25, "title": "On a generalized fractional differential Cauchy problem", "authors": ["M. Etefa", "G. N’Guerekata", "P. Ngnepieba", "O.S. Iyiola"], "journal": "Malaya Journal of Matematik", "details": "11(1), 80–93", "year": 2023, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.26637/mjm1101/006", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p025.pdf", "license": "CC BY"},
{"id": "p026", "cvNo": 26, "title": "A numerical algorithm for solving nonlocal nonlinear stochastic delayed systems with variable-order fractional Brownian noise", "authors": ["B.P. Moghaddam", "M. Pishbin", "Z.S. Mostaghim", "O.S. Iyiola", "A. Galhano", "A.M. Lopes"], "journal": "Fractal and Fractional", "details": "7(4), 293", "year": 2023, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.3390/fractalfract7040293", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p026.pdf", "license": "CC BY 4.0"},
{"id": "p027", "cvNo": 27, "title": "Optimal control of the coronavirus pandemic with both pharmaceutical and non-pharmaceutical interventions", "authors": ["S.I. Oke", "M.I. Ekum", "O.J. Akintande", "M.O. Adeniyi", "T.A. Adekiya", "O.J. Achadu", "M.B. Matadi", "O.S. Iyiola", "S.O. Salawu"], "journal": "International Journal of Dynamics and Control", "details": "1–25", "year": 2023, "areas": ["biology"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.1007/s40435-022-01112-2", "verified": "DOI taken from the published PDF", "pdf": "assets/documents/papers/p027.pdf", "license": "CC BY 4.0"},
{"id": "p028", "cvNo": 28, "title": "Inertial version of generalized projected reflected gradient method", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Journal of Scientific Computing", "details": "93(1), 1–38", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p029", "cvNo": 29, "title": "Novel projection methods for solving variational inequality problems and applications", "authors": ["D.V. Thong", "S. Reich", "Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithm", "details": "", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article", "doi": "10.1007/s11075-022-01457-x", "verified": "DOI taken from the published PDF"},
{"id": "p030", "cvNo": 30, "title": "Double inertial projection method for variational inequalities with quasi-monotonicity", "authors": ["K. Wang", "Y. Wang", "O.S. Iyiola", "Y. Shehu"], "journal": "Optimization", "details": "", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article", "doi": "10.1080/02331934.2022.2123241", "verified": "DOI taken from the published PDF"},
{"id": "p031", "cvNo": 31, "title": "Convergence results of two-step inertial proximal point algorithm", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Applied Numerical Mathematics", "details": "182, 57–75", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p032", "cvNo": 32, "title": "A modified inertial subgradient extragradient method for solving variational inequalities", "authors": ["Y. Shehu", "O.S. Iyiola", "S. Reich"], "journal": "Optimization and Engineering", "details": "23, 421–449", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p033", "cvNo": 33, "title": "Convergence analysis of the shrinking approximants for fixed point problem and generalized split common null point problem", "authors": ["Y. Arfat", "O.S. Iyiola", "M.A.A. Khan", "P. Kumam", "W. Kumam", "K. Sitthithakerngkiet"], "journal": "Journal of Inequalities and Applications", "details": "2022(1) 1–21", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p034", "cvNo": 34, "title": "Subgradient extragradient method with general inertial steps for variational inequalities", "authors": ["Y. Yao", "O.S. Iyiola", "Y. Shehu"], "journal": "Journal of Scientific Computing", "details": "90(2) 1–29", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p035", "cvNo": 35, "title": "Convergence analysis of modified inertial forward-backward splitting scheme with applications", "authors": ["C.D. Enyi", "Y. Shehu", "O.S. Iyiola", "J.C. Yao"], "journal": "Mathematical Methods in Applied Sciences", "details": "45(7), 3933–3948", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p036", "cvNo": 36, "title": "Inertial Tseng’s extragradient method for solving variational inequality problems of pseudo-monotone and non-Lipschitz operators", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Journal of Industrial & Management Optimization", "details": "", "year": 2022, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p037", "cvNo": 37, "title": "Iterative methods for solving seventh-order nonlinear time fractional equations", "authors": ["L. Akinyemi", "O.S. Iyiola", "I. Owusu-Mensah"], "journal": "Progress in Fractional Differentiation and Applications", "details": "8(1), 147–175", "year": 2022, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p038", "cvNo": 38, "title": "Reflected three-operator splitting method for monotone inclusion problem", "authors": ["O.S. Iyiola", "C.D. Enyi", "Y. Shehu"], "journal": "Optimization Methods and Software", "details": "1–39", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p039", "cvNo": 39, "title": "On nabla conformable fractional Hardy-type inequalities on arbitrary time scales", "authors": ["A.A. El-Deeb", "S.D. Makharesh", "E.R. Nwaeze", "O.S. Iyiola", "D. Baleanu"], "journal": "Journal of Inequalities and Applications", "details": "1–23", "year": 2021, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p040", "cvNo": 40, "title": "New Projection Methods with Inertial Steps for Variational Inequalities", "authors": ["Y. Shehu", "O.S. Iyiola", "J.C. Yao"], "journal": "Optimization", "details": "", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p041", "cvNo": 41, "title": "Multi-inertial parallel hybrid projection algorithm for generalized split null point problems", "authors": ["Y. Arfat", "P. Kumam", "M.A.A. Khan", "O.S. Iyiola"], "journal": "Journal of Applied Mathematics and Computing", "details": "1–20", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p042", "cvNo": 42, "title": "Analysis and solutions of generalized Chagas vectors re-infestation model of fractional order type", "authors": ["O.S. Iyiola", "B. Oduro", "L. Akinyemi"], "journal": "Chaos, Solitons & Fractals", "details": "145", "year": 2021, "areas": ["numerical", "biology"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p043", "cvNo": 43, "title": "New convergence results for inertial Krasnoselskii-Mann iterations in Hilbert spaces with applications", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Results in Mathematics", "details": "76(2) 1–25", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p044", "cvNo": 44, "title": "System of time fractional models for COVID-19: modeling, analysis and solutions", "authors": ["O.S. Iyiola", "B. Oduro", "T. Zabilowicz", "B. Iyiola", "D. Kenes"], "journal": "Symmetry", "details": "13(5) 787", "year": 2021, "areas": ["numerical", "biology"], "students": ["daniel-kenes", "trevor-zabilowicz"], "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article"},
{"id": "p045", "cvNo": 45, "title": "Projected-reflected subgradient-extragradient method and its real-world applications", "authors": ["A. Gibeli", "O.S. Iyiola", "L. Akinyemi", "Y. Shehu"], "journal": "Symmetry", "details": "13(3) 489", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p046", "cvNo": 46, "title": "A novel iterative algorithm with convergence analysis for split common fixed points and variational inequality problems", "authors": ["M. Eslamian", "Y. Shehu", "O.S. Iyiola"], "journal": "Fixed Point Theory", "details": "22(1) 123–140", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p047", "cvNo": 47, "title": "On inertial type self-adaptive iterative algorithms for solving pseudomonotone equilibrium problems and fixed point problems", "authors": ["F.U. Ogbuisi", "O.S. Iyiola", "J.M.T. Ngnotchouye", "T.M.M. Shumba"], "journal": "Journal of Nonlinear Functional Analysis", "details": "1–18", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p048", "cvNo": 48, "title": "New hybrid projection methods for variational inequalities involving pseudomonotone mappings", "authors": ["D.V. Thong", "Y. Shehu", "O.S. Iyiola", "H.V. Thang"], "journal": "Optimization and Engineering", "details": "22(1) 363–386", "year": 2021, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p049", "cvNo": 49, "title": "Inverse source in two-parameter anomalous diffusion, numerical algorithms, and simulations over graded time meshes", "authors": ["K.M. Furati", "K. Mustapha", "I.O. Sarumi", "O.S. Iyiola"], "journal": "Computational and Applied Mathematics", "details": "40:25, 1–22", "year": 2021, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p050", "cvNo": 50, "title": "Exact solutions of the generalized multidimensional mathematical physics models via sub-equation method", "authors": ["L. Akinyemi", "M. Şenol", "O.S. Iyiola"], "journal": "Mathematics and Computers in Simulation", "details": "182, 211–233", "year": 2021, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p051", "cvNo": 51, "title": "Alternated inertial method for nonexpansive mappings with applications", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Journal of Nonlinear and Convex Analysis", "details": "", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p052", "cvNo": 52, "title": "A fractional order approach to modeling and simulations of the novel COVID-19", "authors": ["I. Owusu-Mensah", "L. Akinyemi", "O.S. Iyiola", "B. Oduro"], "journal": "Advances in Difference Equations", "details": "683, 1–21", "year": 2020, "areas": ["numerical", "biology"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p053", "cvNo": 53, "title": "A reliable technique to study nonlinear time-fractional coupled Korteweg-de Vries equations", "authors": ["L. Akinyemi", "O.S. Iyiola"], "journal": "Advances in Difference Equations", "details": "1–27", "year": 2020, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p054", "cvNo": 54, "title": "An inertial subgradient extragradient algorithm extended to pseudomonotone equilibrium problems", "authors": ["Y. Shehu", "O.S. Iyiola", "D.V. Thong", "N.T.C Van"], "journal": "Mathematical Methods of Operations Research", "details": "1–30", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p055", "cvNo": 55, "title": "Projection methods with alternating inertial steps for variational inequalities: Weak and linear convergence", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Applied Numerical Mathematics", "details": "157, 315–337", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p056", "cvNo": 56, "title": "Exact and approximate solutions of time-fractional models arising from physics via Shehu transform", "authors": ["L. Akinyemi", "O.S. Iyiola"], "journal": "Mathematical Methods in the Applied Sciences", "details": "", "year": 2020, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p057", "cvNo": 57, "title": "A new iterative method for solving pseudomonotone variational inequalities with non-Lipschitz operators", "authors": ["D.V. Thong", "Y. Shehu", "O.S. Iyiola"], "journal": "Computational and Applied Mathematics", "details": "39(2), 1–24", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p058", "cvNo": 58, "title": "The subgradient extragradient method for pseudomonotone equilibrium problems", "authors": ["V. Dadashi", "O.S. Iyiola", "Y. Shehu"], "journal": "Optimization", "details": "69(4), 901–923", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p059", "cvNo": 59, "title": "Weak convergence for variational inequalities with inertial-type method", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Applicable Analysis", "details": "1–25", "year": 2020, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p060", "cvNo": 60, "title": "Iterative methods for solving fourth-and sixth-order time-fractional Cahn-Hillard equation", "authors": ["L. Akinyemi", "O.S. Iyiola", "U. Akpan"], "journal": "Mathematical Methods in the Applied Sciences", "details": "1–25", "year": 2020, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p061", "cvNo": 61, "title": "Efficient analytical techniques for solving time-fractional nonlinear coupled Jaulent–Miodek system with energy-dependent Schrödinger potential", "authors": ["M. Şenol", "O.S. Iyiola", "H.D. Kasmaei", "L. Akinyemi"], "journal": "Advances in Difference Equations", "details": "2019(1), 462", "year": 2019, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p062", "cvNo": 62, "title": "Convergence analysis of projection method for variational inequalities", "authors": ["Y. Shehu", "O.S. Iyiola", "X-H Li", "Q-L Dong"], "journal": "Computational and Applied Mathematics", "details": "38(4), 161", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p063", "cvNo": 63, "title": "The subgradient extragradient method for pseudomonotone equilibrium problems", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Optimization", "details": "1–23", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p064", "cvNo": 64, "title": "Strong convergence theorems for fixed point problems for strict pseudo-contractions and variational inequalities for inverse-strongly accretive mappings in uniformly smooth Banach spaces", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Journal of Fixed Point Theory and Applications", "details": "21 (2), 41", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p065", "cvNo": 65, "title": "Modified inertial methods for finding common solutions to variational inequality Problems", "authors": ["Y. Shehu", "O.S. Iyiola", "E. Akaligwo"], "journal": "Fixed Point Theory", "details": "20 (2), 683–702", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p066", "cvNo": 66, "title": "Weak and strong convergence theorems for solving pseudo-monotone variational inequalities with non-Lipschitz mappings", "authors": ["D.V. Thong", "Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "1–29", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p067", "cvNo": 67, "title": "The modified viscosity implicit rules for variational inequality problems and fixed point problems of nonexpansive mappings in Hilbert spaces", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Revista de la Real Academia de Ciencias Exactas, Físicas y Naturales. Serie A. Matemáticas", "details": "1–18", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p068", "cvNo": 68, "title": "Iterative method with inertial terms for nonexpansive mappings: applications to compressed sensing", "authors": ["Y. Shehu", "O.S. Iyiola", "F.U. Ogbuisi"], "journal": "Numerical Algorithms", "details": "1–27", "year": 2019, "areas": ["optimization", "sciml"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p069", "cvNo": 69, "title": "On a modified extragradient method for variational inequality problem with application to industrial electricity production", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Journal of Industrial & Management Optimization", "details": "15 (1), 319–342", "year": 2019, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p070", "cvNo": 70, "title": "An inertial type iterative method with Armijo linesearch for nonmonotone equilibrium problems", "authors": ["O.S. Iyiola", "F.U. Ogbuisi", "Y. Shehu"], "journal": "Calcolo", "details": "55 (4), 52", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p071", "cvNo": 71, "title": "A strong convergence theorem for a general split equality problem with applications to optimization and equilibrium problem", "authors": ["M. Eslamian", "Y. Shehu", "O.S. Iyiola"], "journal": "Calcolo", "details": "55 (4), 48", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p072", "cvNo": 72, "title": "Exponential Integrator Methods for System of Nonlinear Space-fractional Models with Super-diffusion Processes in Pattern Formation", "authors": ["O.S. Iyiola", "B.A. Wade"], "journal": "Computers & Mathematics with Applications", "details": "75 (10), 3719–3736", "year": 2018, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p073", "cvNo": 73, "title": "A New Double-Projection Method for Solving Variational Inequalities in Banach Space", "authors": ["G. Cai", "A. Gibali", "O.S. Iyiola", "Y. Shehu"], "journal": "Journal of Optimization Theory and Applications", "details": "178(1), 219–239", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p074", "cvNo": 74, "title": "A Real Distinct Poles Rational Approximation of Generalized Mittag-Leffler Functions and Their Inverses: Applications to Fractional Calculus", "authors": ["O.S. Iyiola", "E.O. Asante-asamani", "B.A. Wade"], "journal": "Journal of Computational and Applied Mathematics", "details": "330, 307–317", "year": 2018, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p075", "cvNo": 75, "title": "Efficient Time Discretization Scheme for Nonlinear Space Fractional Reaction-diffusion Equations", "authors": ["O.S. Iyiola", "E.O. Asante-asamani", "K.M. Furati", "A.Q.M Khaliq", "B.A.Wade"], "journal": "International Journal of Computer Mathematics", "details": "95(6–7), 1274–1291", "year": 2018, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p076", "cvNo": 76, "title": "Iterative Algorithms for Solving Fixed Point Problems and Variational Inequalities with Uniformly Continuous Monotone Operators", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "79(2), 529–553", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p077", "cvNo": 77, "title": "Strong convergence of a self-adaptive method for the split feasibility problem in Banach spaces", "authors": ["S. Suantai", "Y. Shehu", "P. Cholamjiak", "O.S. Iyiola"], "journal": "Journal of Fixed Point Theory and Applications", "details": "20:68", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p078", "cvNo": 78, "title": "Iterative methods for solving proximal split minimization problems", "authors": ["M. Abbas", "M. AlShahrani", "Q.H. Ansari", "O.S. Iyiola", "Y. Shehu"], "journal": "Numerical Algorithms", "details": "1–23", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p079", "cvNo": 79, "title": "Accelerated hybrid viscosity and steepest-descent method for proximal split feasibility problems", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Optimization", "details": "67(4), 475–492", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p080", "cvNo": 80, "title": "Strong convergence results for variational inequalities and fixed point problems using modified viscosity implicit rules", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "77(2), 535–558", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p081", "cvNo": 81, "title": "Nonlinear Iteration Method for Proximal Split Feasibility Problems", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Mathematical Methods in the Applied Sciences", "details": "781–802", "year": 2018, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p082", "cvNo": 82, "title": "Strong convergence result for monotone variational inequalities", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "76(1), 259–282", "year": 2017, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p083", "cvNo": 83, "title": "On the analytical solutions of the system of conformable time-fractional Robertson equations with 1-D diffusion", "authors": ["O.S. Iyiola", "O. Tasbozan", "A. Kurt", "Y. Cenesiz"], "journal": "Chaos, Solitons and Fractals", "details": "94, 1–7", "year": 2017, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p084", "cvNo": 84, "title": "Strong convergence result for proximal split feasibility problem in Hilbert spaces", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Optimization", "details": "66(12):2275–2290", "year": 2017, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p085", "cvNo": 85, "title": "An inverse source problem for a two-parameter anomalous diffusion with local time datum", "authors": ["K.M. Furati", "O.S. Iyiola", "K. Mustapha"], "journal": "Computers and Mathematics with Applications", "details": "73(6), 1008–1015", "year": 2017, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p086", "cvNo": 86, "title": "Convergence Analysis for Proximal Split Feasibility Problem using Inertial Extrapolation Term Method", "authors": ["Y. Shehu", "O.S. Iyiola"], "journal": "Journal of Fixed Point Theory and Applications", "details": "", "year": 2017, "doi": "10.1007/s11784-017-0435-z", "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p087", "cvNo": 87, "title": "A cyclic iterative method for solving multiple sets split feasibility problems in Banach spaces", "authors": ["O.S. Iyiola", "Y. Shehu"], "journal": "Quaestiones Mathematicae", "details": "39(7):959–975", "year": 2016, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p088", "cvNo": 88, "title": "A note on analytical solutions of nonlinear fractional 2D heat equation with non-local integral terms", "authors": ["O.S. Iyiola", "F.D. Zaman"], "journal": "Pramana-Journal of Physics", "details": "87(4):51", "year": 2016, "doi": "10.1007/s12043-016-1239-1", "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p089", "cvNo": 89, "title": "Some new results on the new conformable fractional calculus with application using D’Alambert approach", "authors": ["O.S. Iyiola", "E.R. Nwaeze"], "journal": "Progress in fractional differentiation and applications", "details": "2(2):1–7", "year": 2016, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p090", "cvNo": 90, "title": "Convergence Analysis of an iterative algorithm for fixed point problems and split feasibility problems in certain Banach spaces", "authors": ["Y. Shehu", "F.U Ogbuisi", "O.S. Iyiola"], "journal": "Optimization", "details": "65(2):299–323", "year": 2016, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p091", "cvNo": 91, "title": "Iterative algorithm for split feasibility problems and fixed point problems in Banach spaces", "authors": ["Y. Shehu", "O.S. Iyiola", "C.D. Enyi"], "journal": "Numerical Algorithms", "details": "72(4):835–864", "year": 2016, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p092", "cvNo": 92, "title": "Exact and Approximate Solutions of Fractional Diffusion Equations with Fractional Reaction Terms", "authors": ["O.S. Iyiola"], "journal": "Progress in Fractional Differentiation and Applications", "details": "2(1):21–30", "year": 2016, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p093", "cvNo": 93, "title": "Iterative algorithms for solving variational inequalities and fixed point problems for asymptotically nonexpansive mappings in Banach spaces", "authors": ["G. Cai", "Y. Shehu", "O.S. Iyiola"], "journal": "Numerical Algorithms", "details": "", "year": 2016, "doi": "10.1007/s11075-016-0121-z", "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p094", "cvNo": 94, "title": "On the solutions of non-linear time-fractional gas dynamic equations: an analytical approach", "authors": ["O.S. Iyiola"], "journal": "International Journal of Pure and Applied Mathematics", "details": "98(4):491–50", "year": 2015, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p095", "cvNo": 95, "title": "Iterative approximation of solutions for proximal split feasibility problems", "authors": ["Y. Shehu", "G. Cai", "O.S. Iyiola"], "journal": "Fixed Point Theory and Applications", "details": "", "year": 2015, "doi": "10.1186/s13663-015-0375-5", "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p096", "cvNo": 96, "title": "On the analytical solution of Fornberg–Whitham equation with the new fractional derivative", "authors": ["O.S. Iyiola", "G.O. Ojo"], "journal": "Pramana-Journal of Physics", "details": "85(4):567–575", "year": 2015, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p097", "cvNo": 97, "title": "An Analytical Approach to Time-Fractional Harry Dym Equation", "authors": ["O.S. Iyiola", "Y.U. Gaba"], "journal": "Applied Mathematics and Information Sciences", "details": "", "year": 2015, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p098", "cvNo": 98, "title": "An inverse problem for a generalized fractional diffusion", "authors": ["K.M. Furati", "O.S. Iyiola", "M. Kirane"], "journal": "Applied Mathematics and Computation", "details": "249:24–31", "year": 2014, "areas": ["numerical"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p099", "cvNo": 99, "title": "A fractional diffusion equation model for cancer tumor", "authors": ["O.S. Iyiola", "F.D. Zaman"], "journal": "American Institute of Physics Advances", "details": "4(10):107121", "year": 2014, "areas": ["numerical", "biology"], "students": [], "gradStudentCoauthor": false, "markedAuthor": true, "type": "Journal article"},
{"id": "p100", "cvNo": 100, "title": "On Proximal Split Feasibility Problems and Fixed Point Problem for Quasi-nonexpansive Multi-valued Mappings", "authors": ["Y. Shehu", "O.S. Iyiola", "C.D. Enyi"], "journal": "Advances in Nonlinear Variational Inequalities", "details": "17(2):71–87", "year": 2014, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p101", "cvNo": 101, "title": "Iterative approximation of solutions for constrained convex minimization problem", "authors": ["Y. Shehu", "O.S. Iyiola", "C.D. Enyi"], "journal": "Arabian Journal of Mathematics", "details": "2(4):393–402", "year": 2013, "areas": ["optimization"], "students": [], "gradStudentCoauthor": false, "markedAuthor": false, "type": "Journal article"},
{"id": "p102", "cvNo": 999, "title": "Exploring a Mathematical Model with Saturated Treatment for the Co-Dynamics of Tuberculosis and Diabetes", "authors": ["S. Rasheed", "O.S. Iyiola", "S.I. Oke", "B.A. Wade"], "journal": "Mathematics", "details": "12(23), 3765", "year": 2024, "areas": ["sciml", "biology"], "students": ["saburi-rasheed"], "gradStudentCoauthor": true, "markedAuthor": false, "type": "Journal article", "doi": "10.3390/math12233765", "verified": "Metadata taken from the published PDF (paper not in the CV list)", "pdf": "assets/documents/papers/p102.pdf", "license": "CC BY 4.0"}];

/* Corresponding-author marker definition used in the CV */
SITE.publicationsNote = "In the CV, † marks corresponding and/or first/last authorship, and * marks graduate-student coauthors. The site shows these markers as listed in the CV.";

/* Extra links between papers, projects and lab apps */
(function () {
  const extra = {
    p074: { featured: "Rational approximation of Mittag-Leffler functions" },
    p008: { featured: "Rational approximation of Mittag-Leffler functions", apps: ["mittag-leffler", "rational-approximation"] },
    p072: { featured: "Exponential integrator methods", apps: ["reaction-diffusion"] },
    p011: { featured: "Exponential integrator methods" },
    p022: { featured: "Adaptive variational inequality algorithms" },
    p001: { featured: "Adaptive variational inequality algorithms" },
    p031: { featured: "Inertial proximal point algorithms", apps: ["optimization"] },
    p075: { featured: "Fractional reaction-diffusion equations" },
    p016: { featured: "Fractional reaction-diffusion equations" },
    p002: { featured: "Machine learning for medical classification", projects: ["ceamls-2025"] },
    p003: { featured: "Machine learning for medical classification" },
    p005: { featured: "Image recovery", projects: ["msu-startup"] },
    p042: { featured: "Mathematical biology", projects: ["calu-fpdc"] },
    p044: { featured: "Mathematical biology" },
    p014: {},
    p004: { projects: ["transform-morgan"] },
    p010: { projects: ["transform-morgan"] },
    p017: { projects: [] }
  };
  SITE.publications.forEach(p => Object.assign(p, extra[p.id] || {}));
})();

/* Manuscripts submitted (not yet accepted). Listed exactly as in the CV.
   Note: the CV's submitted item "A new approach via the subgradient extragradient
   method ..." already appears as published (Optimization, 2025), so it is not repeated. */
SITE.submitted = [
  { title: "A Memory-Dependent Regression Framework for Economic Growth Modeling and Forecasting", authors: ["G. Ndiwari", "O.S. Iyiola"], venue: "Submitted, December 2026 (under review)", students: ["godgift-ndiwari"], areas: ["sciml"] },
  { title: "A new and robust L-stable generalized exponential integrator for nonlocal reaction-diffusion systems", authors: ["M.U. Wickramasinghe", "O.S. Iyiola"], url: "https://ssrn.com/abstract=6873981", venue: "Submitted to Computers and Mathematics with Applications", students: ["madushi-wickramasinghe"], areas: ["numerical"] },
  { title: "Strongly convergent double-inertial algorithm with Armijo-like line search rule for solving split feasibility problems in Banach spaces", authors: ["R. Bin", "G. Cai", "Y. Shehu", "O.S. Iyiola"], venue: "Submitted to Journal of Optimization Theory and Applications", students: [], areas: ["optimization"] },
  { title: "The subgradient extragradient method with self-adaptive stepsize for solving pseudomonotone equilibrium problems in Hilbert spaces", authors: ["D.V. Thong", "O.S. Iyiola", "Y. Shehu", "H.N. Dang", "T-A Nguyen"], venue: "Submitted to Journal of Scientific Computing", students: [], areas: ["optimization"] }
];

/* Works in progress (titles as listed in the CV) */
SITE.inPreparation = [
  { title: "Non Local-In-Time Forward Backward Forward Dynamical Systems for Split Mixed Variational Inequalities: Convergence and Mittag-Leffler Stability", with: "Amara Eze", students: ["amara-eze"], areas: ["optimization"] },
  { title: "Strong convergence of extragradient methods for solving bilevel monotone variational inequality problems", with: "Odira Ugwu", students: ["odirachukwunma-ugwu"], areas: ["optimization"] },
  { title: "Viscosity type algorithm for solving split hierarchical monotone variational inclusion problem with multiple output sets", with: "Madushi U. Wickramasinghe", students: ["madushi-wickramasinghe"], areas: ["optimization"] },
  { title: "Dynamical Mathematical Analysis of COVID-19 Model of Fractional Order Type with Parameters Estimation", with: "S. Oke", students: [], areas: ["biology"] },
  { title: "On a generalized financial system: analysis and simulation", with: "M. Etefa, G. N'Guérékata, P. Ngnepieba and G.F. Monkam", students: [], areas: ["numerical"] },
  { title: "Transmission Dynamics of Drug-resistant Malaria Model Accounting for Asymptomatic Carriers", with: "M.O. Adeniyi", students: [], areas: ["biology"] },
  { title: "Dynamic modelling the effect of COVID-19 vaccination campaign on susceptible population in the United States", with: "S. Oke and M.O. Adeniyi", students: [], areas: ["biology"] }
];

SITE.books = [
  { title: "Iterative Approximation of Fixed Points in Hilbert Space", publisher: "LAP LAMBERT Academic Publishing", year: 2012, isbn: "9783844306095" },
  { title: "Sobolev Spaces and Linear Elliptic Partial Differential Equations", publisher: "LAP LAMBERT Academic Publishing", year: 2012, isbn: "", isbnCheck: "CV lists 978365914200 (12 digits); please supply the correct ISBN" }
];

SITE.areaLabels = { numerical: "Numerical analysis & nonlocal equations", optimization: "Nonlinear optimization & operator splitting", sciml: "Scientific ML & inverse problems", biology: "Mathematical biology" };

/* Research topics. Every paper is assigned to at least one topic, based on its title.
   Edit the lists below to move a paper; a paper can belong to several topics. */
SITE.topicLabels = { "vi": "Variational inequalities & extragradient methods", "eq": "Equilibrium problems", "split": "Split feasibility & split inverse problems", "fp": "Fixed-point theory & inertial iterations", "incl": "Monotone inclusions, operator splitting & proximal methods", "img": "Signal & image recovery", "ml": "Machine learning & data classification", "ml-rat": "Mittag-Leffler functions & rational approximation", "fnum": "Numerical schemes for fractional & nonlocal PDEs", "fan": "Analytical methods for fractional differential equations", "inv": "Inverse problems for anomalous diffusion", "bio": "Mathematical biology & epidemiology", "ctrl": "Optimal control" };
SITE.pubTopics = {
  p001: ["vi", "fp"],
  p002: ["eq", "split", "ml"],
  p003: ["vi", "split", "ml"],
  p004: ["vi", "ml", "ctrl"],
  p005: ["split", "fp", "incl", "img"],
  p006: ["fp"],
  p007: ["eq", "split", "fp", "incl", "img"],
  p008: ["ml-rat", "fnum"],
  p009: ["split", "fp", "incl", "ctrl"],
  p010: ["vi"],
  p011: ["fnum"],
  p012: ["vi", "eq"],
  p013: ["eq", "fp"],
  p014: ["bio", "ctrl"],
  p015: ["split", "fp", "incl"],
  p016: ["fnum"],
  p017: ["ml", "bio"],
  p018: ["vi", "fp"],
  p019: ["incl", "img"],
  p020: ["split", "fp", "incl"],
  p021: ["split", "fp"],
  p022: ["vi"],
  p023: ["split", "fp"],
  p024: ["fnum"],
  p025: ["fan"],
  p026: ["fnum"],
  p027: ["bio", "ctrl"],
  p028: ["vi", "fp"],
  p029: ["vi", "ctrl"],
  p030: ["vi", "fp"],
  p031: ["fp", "incl"],
  p032: ["vi", "fp"],
  p033: ["split", "fp"],
  p034: ["vi", "fp"],
  p035: ["split", "fp", "incl"],
  p036: ["vi", "fp"],
  p037: ["fan"],
  p038: ["split", "incl"],
  p039: ["fan"],
  p040: ["vi", "fp"],
  p041: ["split", "fp"],
  p042: ["bio", "fan"],
  p043: ["fp"],
  p044: ["bio", "fan"],
  p045: ["vi"],
  p046: ["vi", "split", "fp"],
  p047: ["eq", "fp"],
  p048: ["vi"],
  p049: ["fnum", "inv"],
  p050: ["fan"],
  p051: ["fp"],
  p052: ["bio", "fnum"],
  p053: ["fan"],
  p054: ["vi", "eq", "fp"],
  p055: ["vi", "fp"],
  p056: ["fan"],
  p057: ["vi"],
  p058: ["vi", "eq"],
  p059: ["vi", "fp"],
  p060: ["fan"],
  p061: ["fan"],
  p062: ["vi"],
  p063: ["vi", "eq"],
  p064: ["vi", "fp"],
  p065: ["vi", "fp"],
  p066: ["vi"],
  p067: ["vi", "fp"],
  p068: ["fp", "img"],
  p069: ["vi"],
  p070: ["eq", "fp"],
  p071: ["eq", "split"],
  p072: ["fnum"],
  p073: ["vi"],
  p074: ["ml-rat"],
  p075: ["fnum"],
  p076: ["vi", "fp"],
  p077: ["split"],
  p078: ["split", "incl"],
  p079: ["split", "fp"],
  p080: ["vi", "fp"],
  p081: ["split"],
  p082: ["vi"],
  p083: ["fan"],
  p084: ["split"],
  p085: ["inv"],
  p086: ["split", "fp"],
  p087: ["split"],
  p088: ["fan"],
  p089: ["fan"],
  p090: ["split", "fp"],
  p091: ["split", "fp"],
  p092: ["fan"],
  p093: ["vi", "fp"],
  p094: ["fan"],
  p095: ["split"],
  p096: ["fan"],
  p097: ["fan"],
  p098: ["inv"],
  p099: ["bio", "fan"],
  p100: ["split", "fp"],
  p101: ["incl"],
  p102: ["bio"]
};

/* ---- Google Scholar sync (Dec 15 2026, profile T9hG_F0AAAAJ) ----
   scholarCites: citation counts from Google Scholar on that date.
   Articles with source:"scholar" are on the Google Scholar profile but not in the CV list. */
SITE.scholarSync = { date: "December 15, 2026", url: "https://scholar.google.com/citations?user=T9hG_F0AAAAJ&hl=en" };
(function () { const C = {"p089": 212, "p050": 203, "p034": 150, "p099": 139, "p098": 121, "p056": 115, "p082": 104, "p055": 103, "p061": 99, "p052": 96, "p032": 94, "p060": 86, "p091": 83, "p083": 81, "p053": 76, "p066": 73, "p031": 68, "p073": 65, "p068": 63, "p054": 60, "p078": 59, "p086": 59, "p030": 57, "p094": 56, "p090": 54, "p058": 52, "p096": 50, "p084": 40, "p095": 38, "p074": 37, "p057": 33, "p077": 33, "p042": 31, "p080": 31, "p062": 30, "p021": 28, "p044": 27, "p072": 27, "p029": 26, "p087": 25, "p036": 23, "p076": 23, "p075": 22, "p092": 22, "p027": 21, "p069": 21, "p070": 21, "p088": 20, "p022": 19, "p038": 18, "p059": 18, "p071": 18, "p085": 18, "p040": 17, "p028": 17, "p043": 17, "p018": 16, "p047": 15, "p067": 14, "p081": 14, "p026": 13, "p039": 13, "p093": 12, "p101": 12, "p016": 11, "p079": 11, "p024": 10, "p041": 10, "p033": 10, "p102": 9, "p023": 9, "p045": 9, "p048": 9, "p097": 9, "p025": 7, "p037": 6, "p065": 6, "p010": 5, "p011": 4, "p015": 4, "p064": 4, "p008": 3, "p009": 3, "p013": 3, "p014": 3, "p035": 3, "p051": 3, "p020": 2, "p046": 2, "p003": 1, "p012": 1, "p005": 1, "p004": 1, "p007": 1, "p019": 1, "p017": 1, "p049": 1, "p002": 0, "p001": 0, "p006": 0}; SITE.publications.forEach(p => { if (C[p.id] != null) p.scholarCites = C[p.id]; }); })();
SITE.publications = SITE.publications.concat([
{
"id": "g001",
"cvNo": 901,
"title": "Generalised homotopy analysis method (q-HAM) for solving foam drainage equation of time fractional type",
"authors": [
"O.S. Iyiola",
"M.E. Soh",
"C.D. Enyi"
],
"journal": "Mathematics in Engineering, Science & Aerospace (MESA)",
"details": "4(4), 429",
"year": 2013,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 55
},
{
"id": "g002",
"cvNo": 902,
"title": "Approximate and generalized solutions of conformable type Coudrey–Dodd–Gibbon–Sawada–Kotera equation",
"authors": [
"M. Senol",
"L. Akinyemi",
"A. Ata",
"O.S. Iyiola"
],
"journal": "International Journal of Modern Physics B",
"details": "2150021",
"year": 2021,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 50
},
{
"id": "g003",
"cvNo": 903,
"title": "A numerical study of ito equation and Sawada-Kotera equation both of time-fractional type",
"authors": [
"O.S. Iyiola"
],
"journal": "Advances in Mathematics: Scientific Journal",
"details": "2(2), 71–79",
"year": 2013,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 47
},
{
"id": "g004",
"cvNo": 904,
"title": "Analytical solutions of time-fractional models for homogeneous Gardner equation and non-homogeneous differential equations",
"authors": [
"O.S. Iyiola",
"O.G. Olayinka"
],
"journal": "Ain Shams Engineering Journal",
"details": "5(3), 999–1004",
"year": 2014,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 42
},
{
"id": "g005",
"cvNo": 905,
"title": "The fractional Rosenau–Hyman model and its approximate solution",
"authors": [
"O.S. Iyiola",
"G.O. Ojo",
"O. Mmaduabuchi"
],
"journal": "Alexandria Engineering Journal",
"details": "55(2), 1655–1659",
"year": 2016,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 39
},
{
"id": "g006",
"cvNo": 906,
"title": "An effective homotopy analysis method to solve the cubic isothermal auto-catalytic chemical system",
"authors": [
"K.M. Saad",
"O.S. Iyiola",
"P. Agarwal"
],
"journal": "AIMS Mathematics",
"details": "3(1), 183",
"year": 2018,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 30
},
{
"id": "g007",
"cvNo": 907,
"title": "Analytical study of (3+1)-dimensional fractional-reaction diffusion trimolecular models",
"authors": [
"L. Akinyemi",
"O.S. Iyiola"
],
"journal": "International Journal of Applied and Computational Mathematics",
"details": "7(3), 92",
"year": 2021,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 27
},
{
"id": "g008",
"cvNo": 908,
"title": "Strong convergence theorem for solving split equality fixed point problem which does not involve the prior knowledge of operator norms",
"authors": [
"Y. Shehu",
"F.U. Ogbuisi",
"O.S. Iyiola"
],
"journal": "Bulletin of the Iranian Mathematical Society",
"details": "43(2), 349",
"year": 2017,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 23
},
{
"id": "g009",
"cvNo": 909,
"title": "New analytical solutions and approximate solution of the space-time conformable Sharma-Tasso-Olver equation",
"authors": [
"O. Tasbozan",
"Y. Cenesiz",
"A. Kurt",
"O.S. Iyiola"
],
"journal": "Progress in Fractional Differentiation and Applications",
"details": "4(4), 519–531",
"year": 2018,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 17
},
{
"id": "g010",
"cvNo": 910,
"title": "On metric type spaces and fixed point theorems",
"authors": [
"O.S. Iyiola",
"Y.U. Gaba"
],
"journal": "Applied Mathematical Sciences",
"details": "8(79), 3905–3920",
"year": 2014,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 16
},
{
"id": "g011",
"cvNo": 911,
"title": "q-Homotopy analysis method and application to fingero-imbibition phenomena in double phase flow through porous media",
"authors": [
"O.S. Iyiola"
],
"journal": "Asian Journal of Current Engineering and Maths",
"details": "2(4)",
"year": 2013,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 14
},
{
"id": "g012",
"cvNo": 912,
"title": "Modified viscosity implicit rules for nonexpansive mappings in Hilbert spaces",
"authors": [
"G. Cai",
"Y. Shehu",
"O.S. Iyiola"
],
"journal": "Journal of Fixed Point Theory and Applications",
"details": "19(4), 2831–2846",
"year": 2017,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 12
},
{
"id": "g013",
"cvNo": 913,
"title": "Viscosity iterative algorithms for fixed point problems of asymptotically nonexpansive mappings in the intermediate sense and variational inequality problems in Banach spaces",
"authors": [
"G. Cai",
"Y. Shehu",
"O.S. Iyiola"
],
"journal": "Numerical Algorithms",
"details": "76(2), 521–553",
"year": 2017,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 12
},
{
"id": "g014",
"cvNo": 914,
"title": "Solving k-fractional Hilfer differential equations via combined fractional integral transform methods",
"authors": [
"O.S. Iyiola"
],
"journal": "British Journal of Mathematics & Computer Science",
"details": "4(10), 1427",
"year": 2014,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 12
},
{
"id": "g015",
"cvNo": 915,
"title": "Approximate Analytical Study of Fingero-Imbibition phenomena of time-fractional type in double phase flow through porous media",
"authors": [
"O.S. Iyiola",
"S.B. Folarin"
],
"journal": "European Journal of Pure and Applied Mathematics",
"details": "7(2), 210–229",
"year": 2014,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 12
},
{
"id": "g016",
"cvNo": 916,
"title": "A Comparison Results of Some Analytical Solutions of Model in Double Phase Flow through Porous Media",
"authors": [
"O.S. Iyiola",
"G.O. Ojo",
"J.D. Audu"
],
"journal": "J. Math. Syst. Sci",
"details": "4, 275–284",
"year": 2014,
"areas": [
"numerical"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 5
},
{
"id": "g017",
"cvNo": 917,
"title": "Causality and invertibility of autoregressive integrated moving average (ARIMA) model",
"authors": [
"S.B. Folarin",
"O.S. Iyiola"
],
"journal": "Asian journal of current engineering and maths",
"details": "1(7), 260–266",
"year": 2013,
"areas": [
"sciml"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 5
},
{
"id": "g018",
"cvNo": 918,
"title": "Advances in the study of metric type spaces",
"authors": [
"Y.U. Gaba",
"O.S. Iyiola"
],
"journal": "Appl. Math. Sci",
"details": "9, 4179–4190",
"year": 2015,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 4
},
{
"id": "g019",
"cvNo": 919,
"title": "A new iterative scheme for common solution of equilibrium problems, variational inequalities and fixed point of k-strictly pseudocontractive mappings in Hilbert spaces",
"authors": [
"C.D. Enyi",
"O.S. Iyiola"
],
"journal": "Br. J. Math. Comput. Sci",
"details": "4(4), 512–527",
"year": 2014,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 1
},
{
"id": "g020",
"cvNo": 920,
"title": "Strong convergence of a modified Mann iterative scheme for fixed point of k-strictly pseudo-contractive mappings in Hilbert spaces",
"authors": [
"C.D. Enyi",
"O.S. Iyiola",
"M.E. Soh"
],
"journal": "Asian Journal of Current Engineering and Maths",
"details": "2(4), 255–259",
"year": 2013,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 1
},
{
"id": "g021",
"cvNo": 921,
"title": "Convergence of hybrid viscosity and steepest-descent methods for pseudocontractive mappings and nonlinear Hammerstein equations",
"authors": [
"Y. Shehu",
"O.S. Iyiola"
],
"journal": "Acta Mathematica Scientia",
"details": "38(2), 610–626",
"year": 2018,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 0
},
{
"id": "g022",
"cvNo": 922,
"title": "A strong convergence theorem for variational inequalities, equilibrium problems and fixed point problems of k-strictly pseudo-contractive mappings in Hilbert spaces",
"authors": [
"O.S. Iyiola",
"C.D. Enyi"
],
"journal": "JP Journal of Fixed Point Theory and Applications",
"details": "9(1), 27",
"year": 2014,
"areas": [
"optimization"
],
"students": [],
"type": "Journal article",
"source": "scholar",
"scholarCites": 0
}
]);
Object.assign(SITE.pubTopics, {"g001": ["fan"], "g002": ["fan"], "g003": ["fan"], "g004": ["fan"], "g005": ["fan"], "g006": ["fan"], "g007": ["fan"], "g008": ["split", "fp"], "g009": ["fan"], "g010": ["fp"], "g011": ["fan"], "g012": ["fp", "vi"], "g013": ["fp", "vi"], "g014": ["fan"], "g015": ["fan"], "g016": ["fan"], "g017": [], "g018": ["fp"], "g019": ["fp", "eq", "vi"], "g020": ["fp"], "g021": ["fp"], "g022": ["fp", "eq", "vi"]});
SITE.preprints = [
{
"title": "A Discrete-Time Model of the Academic Pipeline in Mathematical Sciences with Constrained Hiring in the United States",
"authors": [
"O. Babasola",
"O. Adeyemi",
"R. Buckmire",
"D. Gao",
"M. Hallare",
"O.S. Iyiola",
"et al."
],
"venue": "arXiv preprint arXiv:2602.12188 (2026)",
"url": "https://arxiv.org/abs/2602.12188",
"year": 2026,
"students": []
},
{
"title": "A dynamical model of the US mathematics graduate degree pipeline",
"authors": [
"C.M. Topaz",
"O. Babasola",
"R. Buckmire",
"D. Gao",
"M. Hallare",
"O.S. Iyiola",
"et al."
],
"venue": "arXiv preprint arXiv:2601.08525 (2026)",
"url": "https://arxiv.org/abs/2601.08525",
"year": 2026,
"students": []
},
{
"title": "Three-Operator Splitting Method with Two-Step Inertial Extrapolation",
"authors": [
"O.S. Iyiola",
"L.O. Jolaoso",
"Y. Shehu"
],
"venue": "arXiv preprint arXiv:2410.01099 (2024)",
"url": "https://arxiv.org/abs/2410.01099",
"year": 2024,
"students": []
},
{
"title": "Efficient Second-Order Accurate Hybrid Stiff Integrator with Dimensional Splitting for Reaction-Diffusion Systems: Applications to Marine and Ecological Systems",
"authors": [
"S. Rasheed",
"O.S. Iyiola",
"B.A. Wade"
],
"venue": "SSRN 6511958 (2026)",
"url": "https://ssrn.com/abstract=6511958",
"year": 2026,
"students": [
"saburi-rasheed"
]
},
{
"title": "A Second-Order Accurate Integrating Factor Strang Splitting Type Exponential Integrator for Two-Component Coupled Reaction-Diffusion Systems",
"authors": [
"S. Rasheed",
"O.S. Iyiola",
"B.A. Wade"
],
"venue": "SSRN 5339024 (2025)",
"url": "https://ssrn.com/abstract=5339024",
"year": 2025,
"students": [
"saburi-rasheed"
]
}
];
SITE.publications.forEach(p => { p.topics = SITE.pubTopics[p.id] || []; });
