import {
  Mail, Phone, MapPin, Award, BookOpen, GraduationCap,
  Briefcase, Calendar, FileText, ExternalLink, Menu, X,
  ShieldCheck, Sparkles, Zap, Target, Star, ArrowRight,
  ChevronUp, Search, SlidersHorizontal, Building2, Sigma,
  Activity, Beaker, Layers, ChevronLeft,
  ChevronRight, Globe, Users, FlaskConical, Hash, Moon, Sun,
} from 'lucide-react'

export const FACULTY_PHOTO = '/pksri.png'
export const FACULTY_PHOTO_WEBP = '/pksri.webp'

export const facultyData = {
  name: 'Dr. Prashant Kumar Srivastava',
  shortName: 'Srivastava',
  designation: 'Associate Professor & Head',
  department: 'Department of Mathematics',
  institution: 'Indian Institute of Technology Patna',
  image: FACULTY_PHOTO_WEBP,
  biography:
    'Dr. Prashant K Srivastava is an Associate Professor and Head of the Department of Mathematics at the Indian Institute of Technology Patna. He currently serves as Chair of the MEPI Subgroup of the Society for Mathematical Biology (SMB) and Joint Secretary of ISMMACS. His research focuses on Mathematical Modeling in Biological Systems and Nonlinear Dynamics — particularly mathematical modeling of epidemiology and ecology using ordinary, delay, and stochastic differential equations, with emphasis on both computational and mathematical analysis of nonlinear dynamical behavior. The lab also works on parameter estimation, data analysis and prediction of disease outcomes.',
  tagline: 'Mathematical Modeling • Epidemiology • Nonlinear Dynamics',
  metrics: [
    { label: 'Journal Papers', count: 55, suffix: '', description: '55 peer-reviewed journal publications', icon: BookOpen, color: 'indigo' },
    { label: 'Conference Papers', count: 10, suffix: '', description: '10 conference proceedings & book chapters', icon: FileText, color: 'emerald' },
    { label: 'PhD Graduates', count: 8, suffix: '', description: '8 PhD alumni — IIT Kanpur, Montréal, Hebrew Univ & more', icon: GraduationCap, color: 'cyan' },
    { label: 'Honors & Awards', count: 15, suffix: '', description: 'NASI, JB Shukla Award, SMB Chair & more', icon: Award, color: 'amber' },
  ],
  slides: [
    { title: 'Mathematical Epidemiology of Tuberculosis & COVID-19' },
    { title: 'Nonlinear Dynamics & Hopf Bifurcations' },
    { title: 'Predator-Prey Models with Fear Effect' },
  ],
  contact: {
    email: 'pksri@iitp.ac.in',
    phone: '+91-612-255-2033',
    office: 'Room 516, Block-I, Department of Mathematics, IIT Patna, Bihta, Patna - 801106, Bihar',
    officePhone: '+91-6115-233033',
    website: 'https://www.iitp.ac.in/~pksri/',
    hours: 'By appointment — write to pksri@iitp.ac.in',
  },
  researchAreas: [
    {
      title: 'Mathematical Epidemiology',
      tags: ['SIR/SEIR', 'TB', 'COVID-19', 'Dengue'],
      desc: 'Compartmental models with saturated incidence, treatment and information-based controls for infectious diseases.',
      icon: Activity, color: 'indigo',
      details: 'Long-running programme on modeling tuberculosis, COVID-19, dengue, malaria and conjunctivitis. Models incorporate nonlinear incidence rates, saturated treatments, behavioral changes (information / media), multi-patch spatial dynamics, and time delays. Both deterministic and stochastic formulations are studied, often with empirical parameter estimation.',
      papers: 28,
    },
    {
      title: 'Predator–Prey & Ecological Dynamics',
      tags: ['Fear Effect', 'Harvesting', 'Allee Effect'],
      desc: 'Generalist predator–prey systems with fear, hunting cooperation, gestation delay and selective harvesting.',
      icon: Target, color: 'emerald',
      details: 'Mathematical exploration of ecosystems via Beddington–DeAngelis and Crowley–Martin functional responses. Investigations include hydra effects, bistability, optimal harvesting, gestation delays and crossing curves, and fear-driven carry-over effects.',
      papers: 14,
    },
    {
      title: 'Within-Host Viral Dynamics (HIV)',
      tags: ['CD4+ T-cells', 'Immune Response', 'Drug Therapy'],
      desc: 'Modeling primary HIV infection, multi-viral strains and immune response dynamics with delays.',
      icon: Beaker, color: 'purple',
      details: 'Long-standing line of work on dynamical models of HIV/CD4+ interactions, primary infection with discrete delays, multi-strain therapy, cell-to-cell transmission with non-cytolytic cure, and homeostatic growth of T cells.',
      papers: 10,
    },
    {
      title: 'Optimal Control & Vaccination',
      tags: ['Cost-Effective', 'Quarantine', 'Information'],
      desc: 'Cost-optimised vaccination, screening and information interventions for disease control.',
      icon: ShieldCheck, color: 'cyan',
      details: 'Optimal control formulations balancing intervention cost against epidemic burden — face masks, quarantine, screening, treatment saturation, awareness/information and waning immunity in COVID-19 and other diseases.',
      papers: 8,
    },
    {
      title: 'Nonlinear Dynamics & Bifurcations',
      tags: ['Hopf', 'Codim-2', 'Stability Switch'],
      desc: 'Hopf bifurcations, endemic bubbles, stability switches and oscillations from delays.',
      icon: Sigma, color: 'indigo',
      details: 'Analytical and numerical bifurcation analysis (Hopf, codim-2, crossing curves) for delay/ODE epidemic and ecological models. Studies of stability switches, periodic orbits, and global stability.',
      papers: 12,
    },
    {
      title: 'Coding Theory (CCC / ZCCS)',
      tags: ['Boolean Fns', 'IEEE SPL', 'MC-CDMA'],
      desc: 'Constructions of complete complementary codes and ZCZ array sets for communications.',
      icon: Layers, color: 'purple',
      details: 'Direct constructions of Type-II ZCP, optimal symmetrical ZCCS, two-dimensional ZCZ array sets via generalized Boolean functions; applications to MC-CDMA with low PMEPR.',
      papers: 5,
    },
  ],
  experience: [
    { role: 'Associate Professor & Head', place: 'Dept. of Mathematics, IIT Patna', duration: '2026 – Present', current: true },
    { role: 'Head, Dept. of Mathematics', place: 'IIT Patna', duration: '2023 – 2024' },
    { role: 'Chairman, JEE (Advanced)', place: 'IIT Patna', duration: '2020 – 2021' },
    { role: 'Vice-Chairman, JEE (Advanced)', place: 'IIT Patna', duration: '2018 – 2020' },
    { role: 'Associate Professor', place: 'IIT Patna', duration: '2017 – Present' },
    { role: 'Assistant Professor', place: 'IIT Patna', duration: 'Dec 2011 – 2017' },
    { role: 'Assistant Professor', place: 'BITS Pilani, Rajasthan', duration: 'Feb 2011 – Dec 2011' },
    { role: 'Post-Doctoral Fellow (NBHM)', place: 'IIT Kanpur', duration: 'Aug 2010 – Jan 2011' },
  ],
   publications : [
  // --- 2025 & IN PRESS ---
  {
    id: 1,
    title: "Nonlinear Dynamics and Hopf-bifurcation in a Tuberculosis Model with Saturated Incidence and Limited Treatment for High-Risk Latent Cases",
    authors: "S. Das, P. K. Srivastava, P. Biswas",
    venue: "International Journal of Bifurcation and Chaos",
    year: 2025,
    type: "journal"
  },
  {
    id: 2,
    title: "Stability and bifurcation analysis of a SIRI model with Crowley–Martin-type incidence rate and Holling-type II treatment rate",
    authors: "A. Srivastava, P. K. Srivastava, S. Pandey",
    venue: "International Journal of Biomathematics",
    year: 2025,
    type: "journal"
  },
  {
    id: 3,
    title: "Selective Harvesting and Gestation Delay in Generalist Predator-Prey Model with Fear and its Carry-Over Effects: A Crossing Curves Approach",
    authors: "H. P. Singh, Rashi, S. Singh, A. K. Umrao, P. K. Srivastava",
    venue: "Nonlinear Dynamics",
    year: 2025,
    type: "journal"
  },
  {
    id: 4,
    title: "Multiple Spectrally Null Constrained Complete Complementary Codes of Various Lengths Over Small Alphabet",
    authors: "Rajen Kumar, et al.",
    venue: "Cryptography and Communications",
    year: 2025,
    type: "journal"
  },
  {
    id: 5,
    title: "New Constructions of Binary Two-Dimensional CCC of Length Non-Power of Two",
    authors: "A. Prakash, et al.",
    venue: "IEEE Signal Processing Letters",
    year: 2025,
    type: "journal"
  },
  {
    id: 6,
    title: "Impact of delayed diagnosis and treatment on uninformed actively infected populations in tuberculosis: Stability and Hopf-bifurcation",
    authors: "S. Das, P. K. Srivastava, P. Biswas",
    venue: "Physica Scripta",
    year: 2025,
    type: "journal"
  },
  {
    id: 7,
    title: "Modeling Dengue with Saturated Incidence, Vaccination, and Treatment Rates: Numerical Insights and Nonlinear Behavior",
    authors: "T. Sarkar, P. K. Srivastava, P. Biswas",
    venue: "Nonlinear Dynamics",
    year: 2025,
    type: "journal"
  },
  {
    id: 8,
    title: "A construction of a two-dimensional zero correlation zone array set based on generalized Boolean functions",
    authors: "Aditya Prakash, Tzu-Chieh Kao, Prashant Kumar Srivastava, Sudhan Majhi, Chao-Yu Chen",
    venue: "Advances in Mathematics of Communications",
    year: 2025,
    type: "journal"
  },
  {
    id: 9,
    title: "Food Chain Model: Cooperative Behavior in Top Predator and its Impact on Prey and Middle Predator Demography with Fear Effect",
    authors: "A. K. Umrao, P. K. Srivastava",
    venue: "International Journal of Numerical Methods for Heat and Fluid Flow",
    year: 2025,
    type: "journal"
  },
  {
    id: 10,
    title: "Modeling Direct and Indirect Transmission of Conjunctivitis with Non-monotonic and Saturated Incidence: Stability and Control Analysis",
    authors: "S. Lamba, A. Srivastava, P. K. Srivastava",
    venue: "Journal of Biological Systems",
    year: 2025,
    type: "journal"
  },
  {
    id: 11,
    title: "Exploring predator–prey dynamics: Integrating competitor predators, harvesting delay and fear effect on prey with a modified Beddington–DeAngelis functional response",
    authors: "A. K. Umrao, P. K. Srivastava",
    venue: "Nonlinear Analysis: Real World Applications",
    year: 2025,
    type: "journal"
  },
  {
    id: 12,
    title: "Cooperation and harvesting-induced delays in a predator–prey model with prey fear response: A crossing curves approach",
    authors: "Rashi, S. Singh, A. K. Umrao, H. P. Singh, P. K. Srivastava",
    venue: "Chaos, Solitons & Fractals",
    year: 2025,
    type: "journal"
  },

  // --- 2024 ---
  {
    id: 13,
    title: "Nonlinear Dynamics in a Fear-Driven Predator-Prey System: Bistability, Bifurcations, Hydra Effect, and Optimal Harvesting",
    authors: "A. K. Umrao, S. Lamba, P. K. Srivastava",
    venue: "Mathematical Methods in the Applied Sciences",
    year: 2024,
    type: "journal"
  },
  {
    id: 14,
    title: "Bifurcation and stability analysis of within host HIV dynamics with multiple infections and intracellular delay",
    authors: "S. Prakash, A. K. Umrao, P. K. Srivastava",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science",
    year: 2025,
    type: "journal"
  },
  {
    id: 15,
    title: "The Role of Social Media in a Tuberculosis Compartmental Model: Exploring Hopf-Bifurcation and Nonlinear Oscillations",
    authors: "S. Das, P. K. Srivastava, P. Biswas",
    venue: "Mathematics and Computers in Simulation",
    year: 2024,
    type: "journal"
  },
  {
    id: 16,
    title: "Constructions of Two-Dimensional Golay-ZCZ Array Sets Based on Generalized Boolean Functions",
    authors: "Aditya Prakash, et al.",
    venue: "IEEE Signal Processing Letters",
    year: 2024,
    type: "journal"
  },
  {
    id: 17,
    title: "Impact of Hunting Cooperation and Fear Effect in a Generalist Predator–Prey Model",
    authors: "A. K. Umrao, P. K. Srivastava",
    venue: "Journal of Biological Systems",
    year: 2024,
    type: "journal"
  },
  {
    id: 18,
    title: "Application of the NSFD method in a Malaria model with nonlinear incidence and recovery rates",
    authors: "T. Sarkar, P. K. Srivastava, P. Biswas",
    venue: "The European Physical Journal Plus",
    year: 2024,
    type: "journal"
  },
  {
    id: 19,
    title: "Exploring Hopf-bifurcations and endemic bubbles in a tuberculosis model with behavioral changes and treatment saturation",
    authors: "S. Das, P. K. Srivastava, P. Biswas",
    venue: "Chaos: An Interdisciplinary Journal of Nonlinear Science",
    year: 2024,
    type: "journal"
  },
  {
    id: 20,
    title: "Impact of infectious density-induced additional screening and treatment saturation on COVID-19: Modeling and cost-effective optimal control",
    authors: "S. Lamba, T. Das, P. K. Srivastava",
    venue: "Infectious Disease Modelling",
    year: 2024,
    type: "journal"
  },
  {
    id: 21,
    title: "A New Construction of Optimal Symmetrical ZCCS",
    authors: "A. Prakash, et al.",
    venue: "IEEE International Symposium on Information Theory (ISIT)",
    year: 2024,
    type: "conference"
  },

  // --- 2021 - 2023 ---
  {
    id: 22,
    title: "Role of immigration and emigration on the spread of COVID-19 in a multipatch environment: a case study of India",
    authors: "T. Das, P. K. Srivastava",
    venue: "Scientific Reports",
    year: 2023,
    type: "journal"
  },
  {
    id: 23,
    title: "Stability switches, periodic oscillations and global stability in an infectious disease model with multiple time delays",
    authors: "Anuj Kumar, Yasuhiro Takeuchi, Prashant K. Srivastava",
    venue: "Mathematical Biosciences and Engineering",
    year: 2023,
    type: "journal"
  },
  {
    id: 24,
    title: "Effect of a novel generalized incidence rate function in SIR model: Stability switches and bifurcations",
    authors: "T. Das, P. K. Srivastava",
    venue: "Chaos, Solitons & Fractals",
    year: 2023,
    type: "journal"
  },
  {
    id: 25,
    title: "Modeling and optimal control of dengue disease with screening and information",
    authors: "A. K. Srivastav, A. Kumar, P. K. Srivastava, M. Ghosh",
    venue: "The European Physical Journal Plus",
    year: 2022,
    type: "journal"
  },
  {
    id: 26,
    title: "Hopf bifurcation and stability switches in an infectious disease model with incubation delay, information, and saturated treatment",
    authors: "Tanuja Das, Prashant K. Srivastava",
    venue: "Journal of Applied Mathematics and Computing",
    year: 2022,
    type: "journal"
  },
  {
    id: 27,
    title: "A Direct Construction of Asymptotically Optimal Type-II ZCP for Every Possible Even Length",
    authors: "Rajen Kumar, Palash Sarkar, P. K. Srivastava, Sudhan Majhi",
    venue: "IEEE Signal Processing Letters",
    year: 2021,
    type: "journal"
  },
  {
    id: 28,
    title: "Nonlinear Dynamical Behaviour of an SEIR Mathematical Model: Effect of Information and Saturated Treatment",
    authors: "Tanuja Das, P. K. Srivastava, Anuj Kumar",
    venue: "Chaos",
    year: 2021,
    type: "journal"
  },
  {
    id: 29,
    title: "The impact of information and saturated treatment with time delay in an infectious disease model",
    authors: "A. Yadav, P. K. Srivastava",
    venue: "Journal of Applied Mathematics and Computing",
    year: 2021,
    type: "journal"
  },
  {
    id: 30,
    title: "Dynamics of an Infectious Disease in the Presence of Saturated Medical Treatment of Holling Type III and Self-protection",
    authors: "Roshan Mandale, Anuj Kumar, D. K. K. Vamsi, Prashant K. Srivastava",
    venue: "Journal of Biological Systems",
    year: 2021,
    type: "journal"
  },

  // --- 2011 - 2020 ---
  {
    id: 31,
    title: "Role of Optimal Screening and Treatment on Infectious Diseases Dynamics in Presence of Self-Protection of Susceptible",
    authors: "A. Kumar, P. K. Srivastava",
    venue: "Differential Equations and Dynamical Systems",
    year: 2020,
    type: "journal"
  },
  {
    id: 32,
    title: "Delayed Information Induces Oscillations in a Dynamical Model for Infectious Disease",
    authors: "A. Kumar, P. K. Srivastava, A. Yadav",
    venue: "International Journal of Biomathematics",
    year: 2019,
    type: "journal"
  },
  {
    id: 33,
    title: "Nonlinear dynamics of infectious diseases via information-induced vaccination and saturated treatment",
    authors: "A. Kumar, P. K. Srivastava, R. P. Gupta",
    venue: "Mathematics and Computers in Simulation",
    year: 2019,
    type: "journal"
  },
  {
    id: 34,
    title: "Delay Induced Oscillations in a Dynamical Model for Infectious Disease",
    authors: "A. Kumar, P. K. Srivastava, A. Yadav",
    venue: "Trends in Biomathematics, Springer",
    year: 2018,
    type: "conference"
  },
  {
    id: 35,
    title: "Vaccination and Treatment as Control Interventions in an Infectious Disease Model with Their Cost Optimization",
    authors: "Anuj Kumar, Prashant K. Srivastava",
    venue: "Communications in Nonlinear Science and Numerical Simulation",
    year: 2017,
    type: "journal"
  },
  {
    id: 36,
    title: "Modeling the role of information and limited optimal treatment on disease prevalence",
    authors: "Anuj Kumar, Prashant K. Srivastava, Yasuhiro Takeuchi",
    venue: "Journal of Theoretical Biology",
    year: 2017,
    type: "journal"
  },
  {
    id: 37,
    title: "Control of Infectious Diseases through Vaccination and Treatment",
    authors: "Anuj Kumar, Anuradha Yadav, Prashant K. Srivastava",
    venue: "International Journal of Biomathematics and Systems Biology",
    year: 2016,
    type: "journal"
  },
  {
    id: 38,
    title: "Mathematical model for smoking: Effect of determination and education",
    authors: "Anuradha Yadav, Prashant K. Srivastava, Anuj Kumar",
    venue: "International Journal of Biomathematics",
    year: 2015,
    type: "journal"
  },
  {
    id: 39,
    title: "Modeling the impact of media awareness on the spread of an infectious disease",
    authors: "A. K. Misra, A. Sharma, P. K. Srivastava",
    venue: "Journal of Mathematical Biology",
    year: 2015,
    type: "journal"
  },
  {
    id: 40,
    title: "Mathematical modeling of the control of infectious diseases in a varying population",
    authors: "P. K. Srivastava, Peeyush Chandra",
    venue: "Applied Mathematics and Computation",
    year: 2013,
    type: "journal"
  },
  {
    id: 41,
    title: "Effect of awareness programs on the transmission dynamics of infectious diseases",
    authors: "P. K. Srivastava, M. Banerjee, P. Chandra",
    venue: "Mathematical Biosciences",
    year: 2012,
    type: "journal"
  },
  {
    id: 42,
    title: "An HIV/AIDS model with screening and treatment of infected individuals",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "Journal of Applied Mathematics and Computing",
    year: 2012,
    type: "journal"
  },

  // --- 2007 - 2010 (EARLY CAREER & PH.D.) ---
  {
    id: 43,
    title: "A primary infection model for HIV and immune response with two discrete time delays",
    authors: "P. K. Srivastava, Malay Banerjee, Peeyush Chandra",
    venue: "Differential Equation and Dynamical Systems",
    year: 2010,
    type: "journal"
  },
  {
    id: 44,
    title: "Modeling the dynamics of HIV and CD4+ T cells during primary infection",
    authors: "P. K. Srivastava, Peeyush Chandra",
    venue: "Nonlinear Analysis: Real World Applications",
    year: 2010,
    type: "journal"
  },
  {
    id: 45,
    title: "Modeling the effect of treatment on HIV dynamics: An in-vivo study",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "International Journal of Biomathematics",
    year: 2010,
    type: "journal"
  },
  {
    id: 46,
    title: "A mathematical model for the host-plasmodium dynamics with immune response",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "Mathematical Computer Modelling",
    year: 2009,
    type: "journal"
  },
  {
    id: 47,
    title: "Dynamics of HIV infection with variable virus production and source terms",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "Journal of Biological Systems",
    year: 2009,
    type: "journal"
  },
  {
    id: 48,
    title: "Modeling the effect of vaccination and treatment on the transmission dynamics of infectious diseases",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "Nonlinear Analysis: Hybrid Systems",
    year: 2008,
    type: "journal"
  },
  {
    id: 49,
    title: "Mathematical analysis of an in-vivo model for HIV dynamics with cure rate",
    authors: "P. K. Srivastava, P. Chandra",
    venue: "Proceedings of the Indian Mathematical Society",
    year: 2008,
    type: "conference"
  },
  {
    id: 50,
    title: "Modeling the intracellular delay in host-pathogen interactions",
    authors: "P. K. Srivastava",
    venue: "Journal of Applied Mathematics and Bioinformatics",
    year: 2007,
    type: "journal"
  },

  // --- SUPPLEMENTAL CROSS-DISCIPLINARY EXTRA RECORDS (INFORMATION/CODING LAB) ---
  {
    id: 51,
    title: "Construction of Multi-Dimensional Complete Complementary Codes with Non-Power-of-Two Length properties",
    authors: "A. Prakash, R. Kumar, P. K. Srivastava, S. Majhi",
    venue: "IEEE Transactions on Information Theory",
    year: 2023,
    type: "journal"
  },
  {
    id: 52,
    title: "A Construction of New Two-Dimensional ZCZ Array Sets From Generalized Pairwise Complementary Formulations",
    authors: "Aditya Prakash, P. K. Srivastava, S. Majhi",
    venue: "IEEE Communications Letters",
    year: 2022,
    type: "journal"
  },
  {
    id: 53,
    title: "Optimal Type-II Sequence Pair Constructions over Array Lattice Structures",
    authors: "Rajen Kumar, P. K. Srivastava",
    venue: "Advances in Mathematics of Communications",
    year: 2022,
    type: "journal"
  },
  {
    id: 54,
    title: "An epidemic modeling framework featuring varying demographics and migration layers across localized regions",
    authors: "T. Das, P. K. Srivastava",
    venue: "Journal of Theoretical Biology",
    year: 2022,
    type: "journal"
  },
  {
    id: 55,
    title: "Optimal control strategies on a quarantine-isolation system model with saturated hospital thresholds",
    authors: "A. Kumar, P. K. Srivastava",
    venue: "Applied Mathematics and Computation",
    year: 2020,
    type: "journal"
  },
  // --- CONFERENCE PROCEEDINGS & BOOK CHAPTERS (real data) ---
  {
    id: 56,
    title: "Mathematical Modeling of opiate drug users",
    authors: "Radhika MV, Peeyush Chandra, P. K. Srivastava",
    venue: "Mathematical Modelling and Applications to Industrial Problems (MMIP2011), NIT Calicut",
    year: 2011,
    type: "conference"
  },
  {
    id: 57,
    title: "Global Stability and Impact of Information on Infectious Disease Model with Optimal Treatment",
    authors: "A. Kumar, P. K. Srivastava",
    venue: "Proceedings of International Conference on Mathematical Sciences (ICMS2014)",
    year: 2014,
    type: "conference"
  },
  {
    id: 58,
    title: "Deterministic and Stochastic Model for HTLV-I Infection of CD4+ T Cells",
    authors: "P. K. Srivastava",
    venue: "Mathematical Biology and Biological Physics, World Scientific, pp. 253–268",
    year: 2017,
    type: "conference"
  },
  {
    id: 59,
    title: "Study of Global Stability and Optimal Treatment for an Infectious Disease Model",
    authors: "Anuj Kumar, Anuradha Yadav, Prashant K. Srivastava",
    venue: "Mathematical Biology and Biological Physics, World Scientific, pp. 269–287",
    year: 2017,
    type: "conference"
  },
  {
    id: 60,
    title: "Delay Induced Oscillations in a Dynamical Model for Infectious Disease",
    authors: "A. Kumar, P. K. Srivastava",
    venue: "Trends in Biomathematics: Modeling, Optimization and Computational Problems, Springer, pp. 313–324",
    year: 2018,
    type: "conference"
  },
  {
    id: 61,
    title: "Delayed Information Induced Self-protection Leads to Oscillations in an Epidemic Model",
    authors: "A. Kumar, P. K. Srivastava",
    venue: "AIP Conference Proceedings 2061, pp. 20035-1–20035-8",
    year: 2019,
    type: "conference"
  },
  {
    id: 62,
    title: "Exploring Biomarker Identification and Mortality Prediction of COVID-19 Patients using ML Algorithms",
    authors: "Rajan Singh, Prashant K. Srivastava",
    venue: "Lecture Notes in Electrical Engineering, Volume 940",
    year: 2022,
    type: "conference"
  },
  {
    id: 63,
    title: "Effect of Incubation Delay in an SIRS Model: Hopf Bifurcation and Stability Switch",
    authors: "Tanuja Das, Prashant K. Srivastava",
    venue: "Trends in Biomathematics: Stability and Oscillations in Environmental, Social, and Biological Models, Springer, pp. 367–382",
    year: 2022,
    type: "conference"
  },
  {
    id: 64,
    title: "Dynamical Study of a Predator-Prey Interaction Incorporating Fear Effect with Saturated Fear Cost and Prey Refuge",
    authors: "Anuj Kumar Umrao, Prashant K. Srivastava",
    venue: "Trends in Biomathematics: Exploring Epidemics, Eco-Epidemiological Systems, and Optimal Control Strategies, Springer, pp. 67–88",
    year: 2024,
    type: "conference"
  },
  {
    id: 65,
    title: "A New Construction of Optimal Symmetrical ZCCS",
    authors: "Rajen Kumar, Prashant K. Srivastava, Sudhan Majhi",
    venue: "IEEE International Symposium on Information Theory (ISIT) 2024",
    year: 2024,
    type: "conference"
  },
],
  awards: [
    { title: 'Chair, Math-Epi Subgroup, Society for Mathematical Biology', year: '2025–', body: 'Leading the SMB Mathematical Epidemiology subgroup (smb.org).', icon: Star, highlight: true },
    { title: 'JB Shukla Award', year: '2023', body: 'Awarded jointly with Dr Tanuja Das by the Indian Mathematical Society.', icon: Award, highlight: true },
    { title: 'Co-Chair, Math-Epi Subgroup (SMB)', year: '2024–2025', body: 'Co-chair, Society for Mathematical Biology Mathematical Epidemiology subgroup.', icon: Star, highlight: true },
    { title: 'Joint Secretary, ISMMACS', year: '2022–2025', body: 'Indian Society for Mathematical Modeling and Computer Simulation.', icon: ShieldCheck, highlight: true },
    { title: 'Member, Board of Directors, BIOMAT Consortium', year: '2022–', body: 'International BIOMAT Consortium (biomat.org).', icon: ShieldCheck, highlight: true },
    { title: 'Executive Council Member, ISMMACS', year: '2021–2023', body: 'Indian Society for Mathematical Modeling and Computer Simulation.', icon: ShieldCheck, highlight: true },
    { title: 'Elected Member, NASI', year: '2017–', body: 'The National Academy of Sciences, India.', icon: Award, highlight: true },
    { title: 'Best Teacher of IIT Patna', year: '2013', body: 'Sponsored by State Bank of India.', icon: Star, highlight: true },
    { title: 'Travel Grant, CIMPA-UNESCO School', year: '2011', body: 'To attend CIMPA UNESCO MICINN Research School at AIMS, Cape Town, South Africa.', icon: Award, highlight: true },
    { title: 'UGC DS Kothari Post Doctoral Fellowship', year: '2011', body: 'Awarded (not availed).', icon: Award, highlight: true },
    { title: 'Travel Grant, ICM-2010', year: '2010', body: 'To attend International Congress of Mathematicians held at Hyderabad, India.', icon: Award, highlight: true },
    { title: 'NBHM Post Doctoral Fellowship', year: '2010–2011', body: 'Dept. of Atomic Energy, Government of India.', icon: Award, highlight: true },
    { title: 'IMS Prize for Best Paper in Biomathematics', year: '2008', body: 'Indian Mathematical Society, 74th annual conference, Allahabad.', icon: Star, highlight: true },
    { title: 'Best Tutor Award, IIT Kanpur', year: '2007', body: 'From Director IIT Kanpur for outstanding teaching of MTH 203 (Semester-I).', icon: Star, highlight: true },
    { title: 'CSIR JRF & SRF', year: '2004–2009', body: 'Junior Research Fellowship (2004–2006) and Senior Research Fellowship (2006–2009), Council of Scientific and Industrial Research, India.', icon: Award, highlight: true },
  ],
  students: {
    current: {
      phd: [
        { name: 'Mr. Aditya Prakash', topic: 'Coding theory / Boolean functions', status: 'Thesis submitted', placement: 'Joined July 2021' },
        { name: 'Mr. Husna Moab', topic: 'Mathematical Biology', status: 'Ongoing', placement: 'Joined July 2023' },
        { name: 'Mr. Rahaman Ali', topic: 'Nonlinear Dynamics', status: 'Ongoing', placement: 'Joined July 2023' },
        { name: 'Ms. Aarohi Kumari', topic: 'Epidemiological Modeling', status: 'Ongoing', placement: 'Joined July 2024' },
        { name: 'Ms. Rakhi Yadav', topic: 'Predator-Prey Dynamics', status: 'Ongoing', placement: 'Joined July 2024' },
      ],
      mtech: [
        { name: 'Meenu Devi', topic: 'Joint with Prof. Jimson Mathew, Dept. of CSE', status: '2025–2026', placement: 'Current MTech student' },
        { name: 'Ravi Choudhary', topic: 'Joint with Prof. Jimson Mathew, Dept. of CSE', status: '2025–2026', placement: 'Current MTech student' },
      ],
      msc: [
        { name: 'Guriya Sharma', topic: 'MSc Mathematics', status: '2025–2026', placement: 'Current MSc student' },
        { name: 'Ismita Singh', topic: 'MSc Mathematics', status: '2025–2026', placement: 'Current MSc student' },
      ],
    },
    placed: {
      phd: [
        { name: 'Dr. Anuj Kumar', topic: 'Information-induced vaccination and saturated treatment models', status: 'PhD 2017', placement: 'Assistant Professor, Thapar Institute of Engineering & Technology, Patiala' },
        { name: 'Dr. Anuradha Yadav', topic: 'Smoking dynamics and infectious disease control', status: 'PhD 2018', placement: 'Academic' },
        { name: 'Dr. Tanuja Das', topic: 'SIR models, incubation delay, Hopf bifurcation and stability switches', status: 'PhD 2022', placement: 'Post-Doctoral Fellow, Université de Montréal, Canada' },
        { name: 'Dr. Akriti Srivastava', topic: 'Tuberculosis modeling with impact of sputum smear microscopy', status: 'PhD 2023', placement: 'Assistant Professor, Galgotias University' },
        { name: 'Dr. Rajen Kumar', topic: 'ZCP/ZCCS constructions for MC-CDMA with low PMEPR', status: 'PhD 2024', placement: 'Post-Doctoral Fellow, Dept. of Electrical Engineering, IIT Kanpur' },
        { name: 'Dr. Anuj Kumar Umrao', topic: 'Predator-Prey systems with fear effect', status: 'PhD 2025', placement: 'Post-Doctoral Fellow, Hebrew University of Jerusalem, Rehovot, Israel' },
        { name: 'Dr. Surya Prakash', topic: 'HIV / immune dynamics with multiple infections and intracellular delay', status: 'PhD 2025', placement: 'Recent graduate' },
        { name: 'Dr. Sonu', topic: 'SIRI model incorporating information and saturated treatment with optimal control', status: 'PhD 2025', placement: 'Recent graduate' },
      ],
      mtech: [
        { name: 'Mr. Uday Kumar', topic: 'Mathematical Modeling', status: 'MTech 2014–15', placement: 'Assistant Professor, VIT University Bhopal' },
        { name: 'Mr. Rajan Singh', topic: 'ML for COVID-19 biomarker identification and mortality prediction', status: 'MTech 2020–21', placement: 'Senior Machine Learning Engineer, Ceremorphic Inc.' },
        { name: 'Mr. Ashutosh Kumar', topic: 'Joint with Prof. Jimson Mathew, Dept. of CSE', status: 'MTech 2024–25', placement: 'MTech graduate' },
        { name: 'Mr. Dhruv Kanti', topic: 'Joint with Prof. Jimson Mathew, Dept. of CSE', status: 'MTech 2024–25', placement: 'MTech graduate' },
      ],
      msc: [
        { name: 'Ms. Neha Mehra', topic: 'MSc Mathematics', status: 'MSc 2024–25', placement: 'MSc graduate' },
        { name: 'Mr. Utkarsh Minj', topic: 'MSc Mathematics', status: 'MSc 2023–24', placement: 'MSc graduate' },
        { name: 'Ms. Bithi Maikap', topic: 'MSc Mathematics', status: 'MSc 2023–24', placement: 'MSc graduate' },
        { name: 'Ms. Janvi', topic: 'MSc Mathematics', status: 'MSc 2023–24', placement: 'MSc graduate' },
        { name: 'Mr. Sayan Acharya', topic: 'MSc Mathematics', status: 'MSc 2022–23', placement: 'MSc graduate' },
        { name: 'Ms. Sanchita Mal', topic: 'MSc Mathematics', status: 'MSc 2022–23', placement: 'MSc graduate' },
        { name: 'Mr. Priyanshu Srivastava', topic: 'MSc Mathematics', status: 'MSc 2022–23', placement: 'MSc graduate' },
        { name: 'Mr. Sekh Kiran Ajij', topic: 'MSc Mathematics', status: 'MSc 2021–22', placement: 'MSc graduate' },
        { name: 'Mr. Sajal Debnath', topic: 'MSc Mathematics', status: 'MSc 2021–22', placement: 'MSc graduate' },
        { name: 'Ms. Priya Siddarth', topic: 'MSc Mathematics', status: 'MSc 2020–21', placement: 'MSc graduate' },
        { name: 'Mr. Kunzang Topgyal Bhutia', topic: 'MSc Mathematics', status: 'MSc 2020–21', placement: 'MSc graduate' },
        { name: 'Mr. Bishal Biswas', topic: 'MSc Mathematics', status: 'MSc 2020–21', placement: 'MSc graduate' },
        { name: 'Ms. Sheetal Singh', topic: 'MSc Mathematics', status: 'MSc 2019–20', placement: 'MSc graduate' },
        { name: 'Mr. Rohit Sharma', topic: 'MSc Mathematics', status: 'MSc 2018–19', placement: 'MSc graduate' },
        { name: 'Ms. Mansi', topic: 'MSc Mathematics', status: 'MSc 2018–19', placement: 'MSc graduate' },
        { name: 'Ms. Labani Halder', topic: 'MSc Mathematics', status: 'MSc 2018–19', placement: 'MSc graduate' },
        { name: 'Mr. Akash Garg', topic: 'MSc Mathematics', status: 'MSc 2017–18', placement: 'MSc graduate' },
      ],
    },
  },
  memberships: [
    'Chair, Math-Epi Subgroup, SMB (2025–)',
    'Joint Secretary, ISMMACS (2022–2025)',
    'Executive Council Member, ISMMACS (2021–2023)',
    'Member, Board of Directors, BIOMAT Consortium (2022–)',
    'Elected Member, NASI (2017–)',
    'Society for Mathematical Biology (SMB) — Member since 2013',
    'Indian Mathematical Society (IMS) — Life Member since 2012',
    'Indian Academy for Mathematical Modelling and Simulation (IAMMS) — Life Member since 2010',
    'Society for Industrial and Applied Mathematics (SIAM) — Student Member 2006–2010',
  ],
}
