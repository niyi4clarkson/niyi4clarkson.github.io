/* =====================================================================
   PROFILE, BIOGRAPHY, CAREER, TEACHING, AWARDS, GRANTS
   Source: CV (December 2026) and public-facing adaptations of the
   research and teaching statements. Edit text here to update the site.
   ===================================================================== */
var SITE = window.SITE = window.SITE || {};

SITE.profile = {
  name: "Olaniyi Samuel Iyiola",
  groupName: "Iyiola Research Group",
  labName: "Iyiola Computational Mathematics and Scientific AI Lab",
  nameWithDegree: "Olaniyi Samuel Iyiola, Ph.D.",
  title: "Professor of Mathematics",
  department: "Department of Mathematics",
  university: "Morgan State University",
  location: "Baltimore, Maryland, USA",
  identity: "Mathematical Foundations of Scientific Computing, Nonlinear Optimization, and Scientific Machine Learning",
  tagline: "Advancing Mathematics. Accelerating Computation. Transforming Real-World Applications.",
  photo: "assets/images/olaniyi-iyiola.jpg",
  intro: "I am a Professor of Mathematics at Morgan State University, specializing in the mathematical foundations of scientific computing, nonlinear optimization, numerical analysis and scientific machine learning. My research develops mathematically rigorous, stable, accurate and computationally efficient algorithms for complex problems arising in science, engineering, medicine and data science. A central question in my work is how the analytical structure of a problem can be translated into a discretization or iterative method that is stable, accurate and economical to implement, connecting fundamental mathematical analysis with computational innovation and real-world applications.",
  contact: {
    office: "Carnegie G66",
    email: "olaniyi.iyiola@morgan.edu",
    phone: "443-885-3079",
    address: ["Department of Mathematics", "Morgan State University", "Baltimore, Maryland, USA"]
  },
  /* Leave a link empty ("") to hide it. Add ORCID / GitHub / LinkedIn when available. */
  siteUrl: "https://niyi4clarkson.github.io/",
  links: {
    morgan: "https://www.morgan.edu/mathematics/faculty-and-staff/olaniyi-iyiola",
    scholar: "https://scholar.google.com/citations?user=T9hG_F0AAAAJ&hl=en",
    sumry: "https://sumry.yale.edu/sumry-2027",
    orcid: "https://orcid.org/0000-0001-9429-4975",
    github: "https://github.com/niyi4clarkson",
    linkedin: "https://www.linkedin.com/in/olaniyi-iyiola-phd-math-mba-business-analytics-89073455",
    researchgate: "https://www.researchgate.net/profile/Olaniyi-Iyiola"
  },
  /* Citation metrics: a dated snapshot, NOT live data. Update numbers and date together. */
  metrics: {
    asOf: "December 2026",
    source: "CV and Google Scholar (snapshot)",
    items: [
      { value: "100", label: "Refereed journal articles" },
      { value: "3,886", label: "Citations (Google Scholar)" },
      { value: "35", label: "h-index" },
      { value: "85", label: "i10-index" },
      { value: "Top 2%", label: "World's top 2% scientists, Stanford/Elsevier ranking, 2021–2025" }
    ]
  }
};

SITE.biography = [
  "Olaniyi Samuel Iyiola is Professor of Mathematics at Morgan State University in Baltimore, Maryland, where he was promoted to full professor in 2025 after joining the department as Associate Professor in 2023. His research lies at the interface of numerical analysis, nonlinear operator theory, approximation theory and computational learning. He designs algorithms for problems in which nonlocality, nonlinear constraints and high-dimensional structure make classical methods inadequate or prohibitively expensive, and he seeks mathematical guarantees for their stability, accuracy and efficiency.",
  "His work follows three connected directions: the numerical analysis of nonlocal (fractional) evolution equations and the rational approximation of special functions such as the Mittag-Leffler function; accelerated and adaptive algorithms for variational inequalities, monotone inclusions, equilibrium problems and hierarchical optimization; and mathematically grounded scientific machine learning, inverse problems and mathematical biology. His publication record includes 100 refereed journal articles, and he has been listed among the top 2% of scientists worldwide (Stanford University and Elsevier ranking) for 2021–2025.",
  "Professor Iyiola earned a Ph.D. in Computational and Applied Mathematics from the University of Wisconsin–Milwaukee in 2017, with a dissertation on exponential integrator methods for nonlinear fractional reaction-diffusion models under the supervision of Bruce Wade. He also holds an MBA in Business Analytics from California University of Pennsylvania, an M.S. in Applied Mathematics from the African University of Science and Technology in Abuja, a B.S. in Applied Mathematics from the University of Nigeria, Nsukka, and a postgraduate certification in Advanced Data Analysis from the National Center for Advancing Translational Sciences (NIH AIM-AHEAD program).",
  "Before Morgan State, he held faculty appointments at Clarkson University, California University of Pennsylvania and Minnesota State University Moorhead, and earlier served as a lecturer and research assistant at King Fahd University of Petroleum and Minerals in Saudi Arabia. His career thus spans Africa, the Middle East and North America.",
  "A committed mentor, he supervises doctoral, master's and undergraduate researchers whose work has earned Three Minute Thesis, poster, oral presentation and dissertation awards. He received Morgan State University's Excellence in Research Award and Faculty Mentoring Award in 2026, and he will serve as a faculty research fellow in Yale University's Summer Undergraduate Math Research program (SUMRY) in 2027. He serves on several editorial boards, including as Associate Editor for Frontiers in Physics and Frontiers in Applied Mathematics and Statistics, and was Committee Chair for the 2026 International Congress of Mathematicians Satellite Conference hosted at Morgan State University."
];

/* region: "na" North America, "me" Middle East, "af" Africa */
SITE.timeline = [
  { years: "2025 – present", role: "Professor of Mathematics", org: "Department of Mathematics, Morgan State University", place: "Baltimore, MD, USA", region: "na", major: true },
  { years: "2023 – 2025", role: "Associate Professor of Mathematics", org: "Department of Mathematics, Morgan State University", place: "Baltimore, MD, USA", region: "na", major: true },
  { years: "2023 – 2025", role: "Departmental Chair & Mathematics Instructor (Summer Programs)", org: "Thrive Summer Academy, Amherst College", place: "Massachusetts, USA", region: "na" },
  { years: "2021 – 2023", role: "Assistant Professor of Mathematics (Tenure-Track)", org: "Department of Mathematics, Clarkson University", place: "Potsdam, NY, USA", region: "na", major: true },
  { years: "2018 – 2021", role: "Assistant Professor (Tenure-Track)", org: "Department of Mathematics and Physical Sciences, California University of Pennsylvania", place: "California, PA, USA", region: "na", major: true },
  { years: "2017 – 2018", role: "Assistant Professor", org: "Department of Mathematics, Minnesota State University Moorhead", place: "Moorhead, MN, USA", region: "na", major: true },
  { years: "2015 – 2017", role: "Graduate Teaching Assistant", org: "Department of Mathematical Sciences, University of Wisconsin–Milwaukee", place: "Milwaukee, WI, USA", region: "na", major: true },
  { years: "2012 – 2014", role: "Lecturer-B / Research Assistant", org: "Department of Mathematics and Statistics, King Fahd University of Petroleum and Minerals", place: "Saudi Arabia", region: "me", major: true },
  { years: "2012", role: "Research Assistant / Teaching Assistant", org: "African University of Science and Technology (AUST)", place: "Abuja, Nigeria", region: "af" },
  { years: "2012", role: "Assistant Lecturer", org: "Nigerian Turkish Nile University (NTNU)", place: "Abuja, Nigeria", region: "af" },
  { years: "2009 – 2010", role: "Mathematics Teacher, Grades 9–12 (National Youth Service Corps)", org: "Mainland Technical College", place: "Nigeria", region: "af" }
];

SITE.education = [
  { degree: "Ph.D., Computational and Applied Mathematics", school: "University of Wisconsin–Milwaukee", year: 2017, note: "Dissertation: Exponential Integrator Method for Nonlinear Fractional Reaction-Diffusion Models. Advisor: Bruce Wade, Ph.D." },
  { degree: "Postgraduate Certification, Advanced Data Analysis", school: "National Center for Advancing Translational Sciences (NIH AIM-AHEAD)", year: 2024, note: "Project: Predictive Modeling of Neuropathic Sequelae Post-COVID-19: Assessing the Impact of Age, Sex, and Race on Peripheral and Autonomic Neuropathy." },
  { degree: "MBA, Business Analytics", school: "California University of Pennsylvania", year: 2021, note: "Advisor: Paul Hettler, Ph.D." },
  { degree: "M.S., Applied Mathematics", school: "African University of Science and Technology, Abuja, Nigeria", year: 2011, note: "Thesis: Sobolev Spaces and Linear Elliptic Partial Differential Equations. Advisor: Ngalla Djitte, Ph.D." },
  { degree: "B.S., Applied Mathematics", school: "University of Nigeria, Nsukka", year: 2008, note: "Project: Iterative Approximation of Fixed Point of K-Strictly Pseudo-contractive Map in Hilbert Space. Advisors: Micah O. Osilike, Ph.D. and Felicia O. Isiogugu, Ph.D." }
];

SITE.editorial = [
  { role: "Editorial Board Member", venue: "African Society for Industrial and Applied Mathematics (ASIAM), Global Science Press", years: "2024 – present" },
  { role: "Editorial Board Member", venue: "Fixed Point Methods and Optimization, Tulipa Opera Scholarum", years: "2024 – present" },
  { role: "Associate Editor", venue: "Statistical and Computational Physics Section, Frontiers in Physics", years: "2022 – present" },
  { role: "Editor", venue: "Journal of Nonlinear Evolution Equations and Applications (JNEEA)", years: "2022 – present" },
  { role: "Associate Editor", venue: "Fixed Point Theory Section, Frontiers in Applied Mathematics and Statistics", years: "2020 – present" },
  { role: "Guest Editor", venue: "Symmetry, Special Issue: New Trends in Fractional Calculus and Applications in Engineering and Infectious Diseases", years: "2020 – 2021" },
  { role: "Co-Guest Editor", venue: "Fractal and Fractional, Special Issue: Fractional Calculus and Its Application to Arbitrary Time Scales", years: "2020 – 2021" },
  { role: "Review Editor", venue: "Fixed Point Theory, Frontiers in Applied Mathematics and Statistics", years: "2019 – 2020" }
];

SITE.leadership = [
  { role: "Committee Chair", what: "ICM 2026 Satellite Conference, Industrial and Computational Mathematics: Interdisciplinary Approaches to Numerical Analysis and Scientific Computing, Morgan State University", years: "2026" },
  { role: "Chair", what: "Research and Creative Works Committee, University Council, Morgan State University", years: "2025 – 2026" },
  { role: "Co-Chair", what: "Academic and Student Affairs Committee, University Council, Morgan State University", years: "2024 – 2025" },
  { role: "SCMNS Representative", what: "University Council, Morgan State University", years: "2024 – present" },
  { role: "Deputy Director", what: "NEERLab, Department of Mathematics, Morgan State University", years: "2023 – present" },
  { role: "Chair", what: "Graduate Comprehensive Examination Committee, Department of Mathematics, Morgan State University", years: "2023 – present" },
  { role: "Mini-symposium Organizer", what: "Advancing Computational Frontiers: ML/AI and Numerical Algorithms for Nonlinear Optimization and Differential Equations, SIAM/CAIMS Annual Meetings (AN25), Montréal", years: "2025" },
  { role: "Graduate Program Coordinator", what: "Professional Science Master's in Applied Mathematics, California University of Pennsylvania", years: "2020 – 2021" },
  { role: "Co-coordinator", what: "Department of Mathematics Colloquium, Clarkson University", years: "2022 – 2023" }
];

SITE.service = [
  "Member, Research and Creative Works Committee, University Council, Morgan State University (2024 – present)",
  "Member, Promotion and Tenure Committee, School of Architecture and Planning, Morgan State University (2025 – 2026)",
  "Member, Graduate Recruitment, Graduate Admission and Student Advisement Committees, Department of Mathematics, Morgan State University (2023 – present)",
  "Grader and Score Coordinator, Maryland Science Olympiad, Baltimore Regional Tournament (2024)",
  "Member, Graduate Program Curriculum Committee, Clarkson University (2022 – 2023)",
  "Faculty Mentor, Higher Education Opportunity Program (HEOP), Clarkson University",
  "Judge, FIRST Tech Challenge Robotics Qualifier Tournament, Clarkson University (2022)",
  "Panel member, Anti-racism in Science Panel Discussion, Clarkson University (2021)",
  "Member, University-Wide Curriculum Committee, California University of Pennsylvania (2019 – 2022)",
  "Course Coordinator, Developmental Mathematics and College Algebra, California University of Pennsylvania",
  "Member, Frederick Douglass Institute, California University of Pennsylvania",
  "Member, Mathematics Contest Committee, Minnesota State University Moorhead",
  "Judge, Badger State Science and Engineering Fair, Milwaukee (2016 – 2017)",
  "Board of Directors, Data Science Division, Pointters Community Initiative (2020 – present)",
  "External examiner for doctoral theses at Sefako Makgatho Health Sciences University (South Africa), Abdus Salam School of Mathematical Sciences, GCU Lahore (Pakistan) and the University of KwaZulu-Natal (South Africa)",
  "Referee for journals including Inverse Problems, Applied Numerical Mathematics, Mathematics and Computers in Simulation, Optimization, Numerical Functional Analysis and Optimization, and Mathematical Methods in the Applied Sciences"
];

SITE.memberships = [
  "American Mathematical Society (AMS), 2012 – present",
  "Society for Industrial and Applied Mathematics (SIAM), 2013 – present",
  "European Mathematical Society (EMS), 2013 – present",
  "Canadian Mathematical Society (CMS), 2014 – present",
  "National Association of Mathematicians (NAM), 2023 – present"
];

SITE.collaborators = [
  "Y. Shehu", "B.A. Wade", "T.O. Alakoya", "O.T. Mewomo", "D.V. Thong", "S. Reich", "G. Cai", "Y. Yao", "E.O. Asante-Asamani", "K.M. Furati", "K. Mustapha", "L. Akinyemi", "A.Q.M. Khaliq", "J.C. Yao", "P. Kumam", "B. Oduro", "S.I. Oke"
];

/* --------------------------- TEACHING ------------------------------ */
SITE.teaching = {
  theme: "Teaching Mathematics Through Reasoning, Computation, and Discovery",
  philosophy: [
    "My objective as a mathematics educator is to develop students who can formulate precise mathematical questions, construct and critically evaluate arguments, and translate mathematical ideas into reliable computational methods. I regard teaching and research as complementary: the classroom is an entry point into the habits of inquiry that underpin mathematical discovery.",
    "I seek to cultivate both technical mastery and intellectual independence, while making the expectations of rigorous mathematical work transparent to students with different educational experiences. I adapt the level of abstraction, pacing and computational content to the preparation and objectives of each class."
  ],
  practices: [
    { title: "Inquiry-based learning", text: "Instruction is organized around problems that require students to explain why a method works rather than simply reproduce a calculation. I use Process Oriented Guided Inquiry Learning (POGIL), guided worksheets, structured peer discussion and small-group work, releasing worked solutions after students have formulated their own arguments." },
    { title: "Computational laboratory exercises", text: "In numerical analysis, students derive a time discretization, determine its consistency and stability, and test the consequences computationally. Comparing explicit, implicit and exponential methods for a stiff evolution equation shows why formal order of accuracy alone does not determine the usefulness of a scheme." },
    { title: "Research-based learning", text: "At the graduate level these exercises extend to operator estimates and convergence proofs, with careful attention to the distinction between a numerical observation and a theorem. Computational assignments require documented algorithms, reproducible experiments and an explanation of the mathematical meaning of results." },
    { title: "Assessment and feedback", text: "Exercises and examinations assess conceptual understanding, logical argumentation and computational accuracy. Feedback helps students identify the specific assumption or step responsible for an error." },
    { title: "Responsible use of technology and AI", text: "Emerging AI tools can be useful for exploring code and conjectures, but students remain responsible for checking proofs, verifying numerical output and disclosing tool use when appropriate. Technology should support, not replace, direct engagement with concepts." }
  ],
  evaluations: { period: "2023–2024 academic year", note: "Figures from the 2023–2024 annual faculty evaluation; not lifetime averages or current-year results.", items: [{ value: "4.31 / 5", label: "Average student evaluation (2023–2024)" }, { value: "95%", label: "Annual teaching evaluation (2023–2024)" }] },
  effectiveness: [
    "Three Dean's letters of recognition for outstanding teaching at Clarkson University: MA 573 Matrix Theory & Applications (Fall 2021), MA 513 Abstract Linear Algebra (Fall 2022) and MA 578 Numerical Analysis (Fall 2022), all graduate-level courses.",
    "MAA Project NExT Fellow (Red 2022 cohort): professional development in effective instruction, student engagement, undergraduate research and support for historically underserved students.",
    "Quality Matters certification and a Certificate in Online Teaching (Pennsylvania System of Higher Education, 2019), informing clearly structured online courses with accessible resources and timely feedback.",
    "TPSE Math COME-IN consultant (2023–2025): Creating Opportunities in Mathematics through Equity and Inclusion."
  ],
  mentoring: "I develop independent researchers by progressively transferring responsibility for problem formulation, mathematical analysis, computation and scholarly communication. Early in a project we identify foundational literature and precise assumptions; as it develops, students undertake proofs, numerical implementation and comparison with existing methods, with regular discussion of research integrity, reproducibility and appropriate authorship. Undergraduate projects are designed around attainable intermediate objectives, such as establishing scalar approximation properties, reproducing benchmark computations and investigating conjectures, before more general theoretical results are attempted.",
  featuredCourse: {
    code: "MATH 671 / MATH 679",
    title: "Matrix Theory and Computations I & II",
    where: "Morgan State University, introduced Fall 2024 (graduate)",
    text: "A graduate topics course I introduced in Fall 2024 to strengthen preparation for research in industrial and computational mathematics. It integrates matrix norms and canonical forms, numerical linear algebra, eigenvalue problems, the singular value decomposition, least squares and optimization, connecting foundational mathematics with the computational questions encountered in research.",
    topics: ["Matrix norms and canonical forms", "Numerical linear algebra", "Eigenvalue problems", "Singular value decomposition", "Least squares", "Optimization"]
  },
  /* level: "grad" | "ug". Add materials: { syllabus:"assets/documents/...", notes:"...", assignments:"...", apps:["optimization"] } */
  courses: [
    { area: "Calculus", level: "ug", items: ["Calculus I, II and IV (Morgan State, Cal U, UW–Milwaukee, KFUPM)", "Survey in Calculus and Analytic Geometry (UW–Milwaukee)", "Pre-Calculus, College Algebra and Trigonometry"] },
    { area: "Linear algebra", level: "ug", items: ["MATH 312 Linear Algebra I (Morgan State)", "MA 239 Elementary Linear Algebra (Clarkson)", "MAT 341/441 Linear Algebra I & II (Cal U)", "MATH 327 Linear Algebra (Minnesota State Moorhead)"] },
    { area: "Abstract linear algebra", level: "grad", items: ["MA 313/513 Abstract Linear Algebra (Clarkson, undergraduate/graduate)"] },
    { area: "Matrix theory and computation", level: "grad", items: ["MATH 671/679 Matrix Theory and Computations I & II (Morgan State)", "MA 573 Matrix Theory and Computation (Clarkson)"], apps: ["optimization"] },
    { area: "Numerical analysis", level: "grad", items: ["MA 578 Numerical Analysis (Clarkson)", "CSC 424 Numerical Analysis (Cal U)"], apps: ["fractional-models", "mittag-leffler"] },
    { area: "Numerical solutions of differential equations", level: "grad", items: ["MA 578 Numerical Solutions of Differential Equations (Clarkson)"], apps: ["reaction-diffusion", "fractional-models"] },
    { area: "Analysis", level: "grad", items: ["MATH 521/522 Real Analysis I & II (Morgan State)", "MATH 675 Topics in Analysis (Morgan State)"] },
    { area: "Scientific computing and modeling", level: "grad", items: ["CS 615 Computational Modeling (AUST)", "Supervised Research and Dissertation courses (Morgan State)"], apps: ["epidemiology"] },
    { area: "Statistics", level: "ug", items: ["STAT 282 General Statistics (Clarkson)", "MATH 215 Mathematical Statistics (UW–Milwaukee)", "MAT 225 Business Statistics (Cal U)"] },
    { area: "Data science", level: "grad", items: ["MAT 602/213 Data Visualization (Cal U, graduate and undergraduate)", "MAT 603/251 Advanced Big Data Tools (Cal U)"], apps: ["machine-learning"] },
    { area: "Mathematical optimization", level: "grad", items: ["Optimization topics within Matrix Theory and Computations and supervised graduate research"], apps: ["optimization"] }
  ],
  proposed: [
    { title: "Nonlocal Evolution Equations and Scientific Computing", text: "Would connect semigroup and resolvent ideas, matrix functions, rational approximation, stability and fractional evolution problems, combining theoretical assignments with reproducible computational investigations." },
    { title: "Operator Splitting and Mathematical Optimization", text: "Would develop monotone inclusions, proximal methods, variational inequalities, acceleration and convergence analysis, with applications to inverse problems." }
  ]
};

/* ---------------------------- AWARDS ------------------------------- */
SITE.awards = [
  { year: 2026, date: "August 2026", title: "Excellence in Research Award", org: "School of Computer, Mathematical and Natural Sciences, Morgan State University", note: "For excellence in research and scholarship, leadership in the mathematical sciences, and mentorship of graduate students.", featured: true, kind: "research" },
  { year: 2026, date: "May 2026", title: "Faculty Mentoring Award", org: "Morgan State University", note: "For outstanding mentorship in the Department of Mathematics.", featured: true, kind: "mentoring" },
  { year: 2025, date: "2021, 2022, 2023, 2024, 2025", title: "World's Top 2% Scientists (five consecutive years)", org: "Stanford University & Elsevier ranking", note: "Ranked among the top 2% of scientists worldwide by citations and other metrics, 2021–2025 (as reported in CV).", featured: true, kind: "research" },
  { year: 2024, date: "May 2024", title: "Faculty Service Award", org: "Morgan State University", note: "Special Chairman’s Award, Department of Mathematics, for outstanding service to the department.", featured: true, kind: "service" },
  { year: 2022, date: "Fall 2022", title: "Outstanding Teaching Recognition (two Dean's letters)", org: "College of Arts & Sciences, Clarkson University", note: "MA 513 Abstract Linear Algebra and MA 578 Numerical Analysis (graduate courses).", featured: true, kind: "teaching" },
  { year: 2022, date: "2022", title: "Most Cited Paper Recognition", org: "Applied Numerical Mathematics", note: "“Projection methods with alternating inertial steps for variational inequalities: Weak and linear convergence” recognized as the journal's most cited paper since 2019.", kind: "research" },
  { year: 2022, date: "Aug 2022 – Aug 2023", title: "MAA Project NExT Fellow (Red 2022 Cohort)", org: "Mathematical Association of America", featured: true, kind: "teaching" },
  { year: 2021, date: "Fall 2021", title: "Outstanding Teaching Recognition (Dean's letter)", org: "Clarkson University", note: "MA 573 Matrix Theory & Applications.", featured: true, kind: "teaching" },
  { year: 2021, date: "September 2021", title: "8th Heidelberg Laureate Forum Travel Award", org: "Heidelberg Laureate Forum, Germany", kind: "international" },
  { year: 2020, date: "May 2020", title: "Merit Award for Research", org: "California University of Pennsylvania", featured: true, kind: "research" },
  { year: 2017, date: "May 2017", title: "Mark Lawrence Teply Award: Outstanding Research Potential", org: "University of Wisconsin–Milwaukee", featured: true, kind: "student" },
  { year: 2016, date: "May 2016", title: "Morris and Miriam Marden Award: High Quality Research Paper", org: "University of Wisconsin–Milwaukee", featured: true, kind: "student" },
  { year: 2015, date: "2015 – 2017", title: "Chancellor's Award", org: "University of Wisconsin–Milwaukee", kind: "student" },
  { year: 2012, date: "January 2012", title: "Best Project, World Bank STEP-B Innovation Prize", org: "African University of Science and Technology", kind: "student" }
];

/* ---------------------- GRANTS & FELLOWSHIPS ------------------------
   fundingType: pi | copi | fellowship | mentorship | institutional | program
   amount is shown with fundingNote so collaborative totals are never read as personal awards.
   No totals are computed anywhere on the site.
   Pending and unfunded proposals are NOT listed.
   category: "funded" | "fellowship" | "institutional" | "leadership"
   ------------------------------------------------------------------ */
SITE.grants = [
  { category: "fellowship", years: "Summer 2027", title: "Exploring Advanced Variational and Optimization Methods for Optimal Control, Image Reconstruction, and Extreme Learning Machines", sponsor: "SIAM-Simons Undergraduate Summer Research Program (Simons Foundation), Morgan State University site", role: "Site faculty mentor", project: "siam-simons-2027", status: "Scheduled" },
  { category: "fellowship", years: "Summer 2027", title: "Higher Order Approximations for Special Functions", sponsor: "Yale University NSF REU: Summer Undergraduate Math Research at Yale (SUMRY)", role: "Faculty Research Fellow", project: "yale-sumry-2027", status: "Scheduled", amount: "$32,000.00", fundingType: "program", fundingNote: "Yale NSF REU program funding, as listed in the CV." },
  { category: "funded", years: "Summer 2026", title: "Optimization Driven Machine Learning Framework for Predicting Respiratory Health Risks Using Urban Environmental Data: Baltimore as a Case Study", sponsor: "Center for Equitable AI & Machine Learning Systems (CEAMLS), 2026 Summer AI Research Institute", role: "Faculty Mentor", project: "ceamls-2026", amount: "$68,849.94", fundingType: "mentorship", fundingNote: "Program funding for the mentored CEAMLS SAIRI project (student research experience); not a personal award." },
  { category: "leadership", years: "June 2026", title: "Industrial and Computational Mathematics: Interdisciplinary Approaches to Numerical Analysis and Scientific Computing (ICM@ICM)", sponsor: "Satellite Conference of the International Congress of Mathematicians, Morgan State University", role: "Committee Chair", project: "icm-satellite-2026", amount: "$50,000.00", fundingType: "institutional", fundingNote: "Conference funding administered for the ICM satellite conference; role: Committee Chair." },
  { category: "fellowship", years: "2026 – 2027", title: "Data and AI Intensive Research with Rigor and Reproducibility (DaIR3) Program", sponsor: "Michigan Institute for Data and AI in Society (MIDAS)", role: "Fellow", amount: "$4,044.58", fundingType: "fellowship", fundingNote: "Individual fellowship support." },
  { category: "institutional", years: "2025 – 2026", title: "Improving Machine Learning Algorithms for Nonlinear Optimization Problems in Community-Focused Applications through Innovative Iterative Methods", sponsor: "Transform Morgan Research Grant, Morgan State University", role: "Principal Investigator", project: "transform-morgan", amount: "$10,000.00", fundingType: "pi", fundingNote: "Internal research grant; Principal Investigator." },
  { category: "funded", years: "Summer 2025", title: "Developing Cutting-Edge Algorithmic Approaches to Refine Machine Learning Systems for Complex Nonlinear Optimization in Biomedical Research", sponsor: "CEAMLS 2025 Summer AI Research Institute", role: "Faculty Mentor", project: "ceamls-2025", amount: "$68,151.67", fundingType: "mentorship", fundingNote: "Program funding for the mentored CEAMLS SAIRI project; not a personal award." },
  { category: "funded", years: "Summer 2024", title: "Explainable machine learning models for maternal mortality condition among minority groups", sponsor: "Google Applied Research Institute (ARI) HBCU Undergraduate Research Internship Program, with the Thurgood Marshall College Fund and UNCF", role: "TMCF Faculty Mentor", project: "google-ari-2024", amount: "$6,000.00", fundingType: "mentorship", fundingNote: "Internship program funding for the mentored project; role: TMCF Faculty Mentor." },
  { category: "fellowship", years: "2024 – 2026", title: "Stability Analysis of Mixed Model Additive Runge–Kutta Methods", sponsor: "ICERM: Empowering a Diverse Computational Mathematics Research Community", role: "Fellow", project: "icerm-ark", amount: "$3,358.64", fundingType: "fellowship", fundingNote: "Individual fellowship support." },
  { category: "fellowship", years: "2023 – 2024", title: "Predictive Modeling of Neuropathic Sequelae Post-COVID-19: Assessing the Impact of Age, Sex, and Race on Peripheral and Autonomic Neuropathy", sponsor: "NIH AIM-AHEAD AI/ML Training Program, National Center for Advancing Translational Sciences (NCATS)", role: "Fellow", project: "nih-aim-ahead", amount: "$10,000.00", fundingType: "fellowship", fundingNote: "Individual training fellowship support." },
  { category: "fellowship", years: "2023 – 2025", title: "Numerical Solutions of Fractional Partial Differential Equations", sponsor: "MGB-SIAM Early Career Fellowship, Society for Industrial and Applied Mathematics", role: "Fellow", amount: "$6,166.50", fundingType: "fellowship", fundingNote: "Individual fellowship support." },
  { category: "leadership", years: "2023 – 2025", title: "COME-IN: Creating Opportunities in Mathematics through Equity and INclusion", sponsor: "NSF DEI Pilot Program: TPSE Math (Transforming Post-Secondary Education in Mathematics)", role: "Consultant", amount: "$9,000.00", fundingType: "institutional", fundingNote: "NSF pilot program funding; role: Consultant." },
  { category: "institutional", years: "2023 – 2025", title: "Efficient Algorithm for Solving Variational Inequality/Inclusion Problems with Application in Image Restoration", sponsor: "Morgan State University Start-up Research Fund", role: "Principal Investigator", project: "msu-startup", amount: "$29,651.28", fundingType: "pi", fundingNote: "Start-up research fund; Principal Investigator." },
  { category: "fellowship", years: "2022 – 2023", title: "Fractional Calculus and Applications to Finance and Biology", sponsor: "MSRI (SLMath) African Diaspora Joint Mathematics Fellowship (ADJOINT), Berkeley", role: "ADJOINT Fellow", amount: "$8,610.00", fundingType: "fellowship", fundingNote: "Individual fellowship support." },
  { category: "institutional", years: "2021 – 2024", title: "Numerical Methods for Nonlocal Partial Differential Models", sponsor: "Clarkson University Start-up Research Fund", role: "Principal Investigator", amount: "$55,000.00", fundingType: "pi", fundingNote: "Start-up research fund; Principal Investigator." },
  { category: "institutional", years: "2019 – 2020", title: "Analysis and Approximate Solutions of Generalized Chagas Vectors Re-infestation Models", sponsor: "FPDC Internal Annual Grant, California University of Pennsylvania", role: "Principal Investigator", project: "calu-fpdc", amount: "$5,412.00", fundingType: "pi", fundingNote: "Internal grant; Principal Investigator." },
  { category: "funded", years: "2012 – 2014", title: "Fluid Transport through Porous Media with Application to Enhanced Oil Recovery", sponsor: "National Science, Technology and Innovation Plan (NSTIP), King Abdulaziz City for Science and Technology, at KFUPM", role: "Research Associate", amount: "$459,379.54", fundingType: "institutional", fundingNote: "Total project funding to the KFUPM research team; role: Research Associate. Not a personal award." },
  { category: "funded", years: "2013 – 2014", title: "Inverse problems for fractional heat equation with Hilfer derivative", sponsor: "SABIC, Division of Mathematics & Statistics, KFUPM", role: "Research Associate", amount: "$20,000.00", fundingType: "institutional", fundingNote: "Total project funding; role: Research Associate." },
  { category: "funded", years: "2012 – 2013", title: "A Study of Tumor Model with Treatment Profile", sponsor: "SABIC, Division of Mathematics & Statistics, KFUPM", role: "Research Associate", amount: "$20,000.00", fundingType: "institutional", fundingNote: "Total project funding; role: Research Associate." },
];

/* Conference and travel grants: [date, sponsor, event, amount]. Individual travel support. */
SITE.travelGrants = [
  ["Jan 2027", "ICERM–NSF", "Advances and Challenges in Computational PDEs, ICERM, Brown University", "$1,996.00"],
  ["Dec 2026", "ICERM–NSF", "AI-assisted Coding for Mathematical Exploration, ICERM, Brown University", "$1,996.00"],
  ["Dec 2026", "ICERM–NSF–Rice University", "Blackwell-Tapia Conference, Rice University", "$1,996.00"],
  ["Sep 2026", "Thurgood Marshall College Fund", "Faculty Research Seminar: Building Research Capacity for R1 Success, Washington DC", "$1,000.00"],
  ["Sep 2026", "ICERM–NSF", "Extreme and Rare Events: Modeling, Algorithms, and Applications", "$1,246.33"],
  ["Jul 2026", "American Mathematical Society", "International Congress of Mathematicians (ICM), Philadelphia", "$2,400.00"],
  ["Jun 2026", "CAARMS", "Conference for African-American Researchers in the Mathematical Sciences, Princeton University", "$1,152.07"],
  ["May 2026", "ICERM–NSF", "Asynchronous Methods for Numerical Linear Algebra", "$1,996.00"],
  ["Apr 2026", "ICERM–NSF", "Nonlinear Waves: From Theoretical and Computational Advances to Experimental Observations", "$1,996.00"],
  ["Apr 2026", "ICERM–NSF", "Simulation-Based Optimization with Applications", "$1,146.00"],
  ["Feb 2026", "DIoDS", "Driving the Impact of Data Science Conference, Harvey Mudd College", "$1,146.00"],
  ["Oct 2025", "Thurgood Marshall College Fund", "Faculty Research Seminar, Washington DC", "$1,000.00"],
  ["Aug 2025", "TPSE Math", "MAA MathFest, Sacramento", "$1,500.00"],
  ["Aug 2025", "NSF", "Joint SIAM/CAIMS Annual Meetings (AN25), Montréal", "$1,215.00"],
  ["May 2025", "NSF Leadership-Class Computing Facility", "Broadening Participation for HPC Day, TACC", "$1,052.51"],
  ["May 2025", "CDS-Exchange", "Computational & Data Science Exchange Symposium, Clark Atlanta University", "$1,109.64"],
  ["Apr 2025", "IMSI", "Infinite Possibilities Conference, University of Chicago", "$1,949.54"],
  ["Nov 2024", "Morgan State University", "Invited lectures in Nigeria and Niger", "$5,395.89"],
  ["Sep 2024", "National Association of Mathematicians", "NAM Undergraduate MATHFest, Prairie View A&M", "$650.00"],
  ["Jun 2024", "CAARMS", "CAARMS 2024", "$1,370.81"],
  ["May 2024", "Morgan State University", "SIAM Conference on Applied Linear Algebra (LA24), Sorbonne Université, Paris", "$11,095.00"],
  ["Apr 2024", "ICERM–NSF", "Numerical PDEs: Analysis, Algorithms, and Data Challenges", "$806.82"],
  ["Jun 2022", "NSF", "MPS Workshop for Young Investigators", "$860.00"],
  ["Jan 2022", "ICERM–NSF", "Holistic Design of Time-Dependent PDE Discretizations", "$806.82"],
  ["Sep 2021", "ICERM–NSF", "Numerics, Modeling, and Experiments in Wave Phenomena", "$1,406.82"],
  ["2013 – 2019", "SIAM, IMA, SAMSI, MBI, Gene Golub SIAM Summer School, BMS, CMS, Georgia Tech, NSF–MIT–Harvard, ICERM", "Earlier conference, workshop and summer-school travel awards"]
];

/* World's Top 2% Scientists (Stanford University & Elsevier), years as listed in the CV. Add a year here when a new list includes you. */
SITE.top2 = { years: [2021, 2022, 2023, 2024, 2025], title: "World's Top 2% Scientists", org: "Stanford University & Elsevier ranking", note: "Ranked among the top 2% of scientists worldwide by citations and other metrics in every year from 2021 to 2025, as listed in the CV." };
