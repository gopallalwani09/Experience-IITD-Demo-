import ttLogo from '../assets/departments/tt-logo.png';
import cseLogo from '../assets/departments/cse-logo.png';
import bbLogo from '../assets/departments/bb-logo.png';
import cheLogo from '../assets/departments/che-logo.png';
import chemLogo from '../assets/departments/chem-logo.png';
import ttThermoAcousticImg from '../assets/departments/tt-thermo-acoustic.jpg';
import ttAbsspImg from '../assets/departments/tt-abssp.jpg';
import ttSitexImg from '../assets/departments/tt-sitex.jpg';
import ttLabProcessingImg from '../assets/departments/tt-lab-processing.jpg';
import ttInstronTestingImg from '../assets/departments/tt-instron-testing.jpg';
import ttPlasmaFacilityImg from '../assets/departments/tt-plasma-facility.jpg';

export const BRANCHES = [
  {
    shortName: 'che',
    code: 'CHE',
    name: 'Chemical Engineering',
    fullTitle: 'Department of Chemical Engineering',
    logo: cheLogo,
    website: 'https://chemical.iitd.ac.in/',
    websiteLabel: 'chemical.iitd.ac.in',
    heroDescription:
      'Growing alongside IIT Delhi since its inception in 1961, the Department of Chemical Engineering transforms molecular science into scalable real-world processes. From green catalysis and redox flow batteries to polymer nanocomposites and biopharmaceutical manufacturing, IITD Chemical Engineering trains students to solve global challenges in energy, materials, and sustainability.',
    description:
      'Focuses on process engineering, thermodynamics, transport phenomena, reaction engineering, and sustainable chemical systems.',
    highlights: [
      {
        title: 'Catalysis, Biomass Valorization & Green Hydrogen',
        faculty: 'Prof. K. K. Pant, Prof. Sreedevi Upadhyayula',
        summary:
          'Develops heterogeneous catalysts, zero-waste biorefineries, and methane catalytic decomposition pathways to produce clean hydrogen, carbon nanotubes, and renewable fuels.',
      },
      {
        title: 'Redox Flow Batteries, Fuel Cells & CO₂ Utilization',
        faculty: 'Prof. Suddhasatwa Basu, Prof. Anupam Shukla',
        summary:
          'Advances Vanadium Redox Flow Batteries, PEM fuel cells, next-generation Na-ion/Zn-ion storage, and electrochemical reactors converting CO₂ into value-added chemicals.',
      },
      {
        title: 'Biopharmaceutical Manufacturing & Process Analytical Tech',
        faculty: 'Prof. Anurag S. Rathore',
        summary:
          'Pioneers continuous bioprocessing, downstream bioseparations, and real-time Process Analytical Technology (PAT) for monoclonal antibody therapeutics and vaccine production.',
      },
    ],
  },
  {
    shortName: 'cse',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    fullTitle: 'Department of Computer Science and Engineering',
    logo: cseLogo,
    website: 'https://homecse.iitd.ac.in/',
    websiteLabel: 'homecse.iitd.ac.in',
    heroDescription:
      'At the forefront of computing since 1982, the Department of Computer Science and Engineering at IIT Delhi blends deep theoretical rigor with hands-on innovation. From pioneering research in AI and cybersecurity to a project-first student culture, IITD CSE is where next-generation technologists turn bold ideas into real-world impact.',
    description:
      'Covers algorithms, systems, artificial intelligence, machine learning, computer architecture, and software engineering.',
    highlights: [
      {
        title: 'Open Information Extraction & Human-AI Systems',
        faculty: 'Prof. Mausam',
        summary:
          'Builds large-scale natural language processing and open information extraction systems such as Open IE 5 and OREO to extract structured relational knowledge from web text, alongside decision-theoretic crowdsourcing frameworks including Sprout and Juggler.',
      },
      {
        title: 'Post-Quantum & IoT Network Security',
        faculty: 'Prof. Vireshwar Kumar, Prof. Rajendra Kumar',
        summary:
          'Investigates adversarial machine learning attacks in resource-constrained IoT and cyber-physical networks (MeitY-sponsored) alongside post-quantum cryptographic techniques to safeguard critical network infrastructure against future quantum threats (CRIS-sponsored).',
      },
      {
        title: 'ASSISTECH — Assistive Technologies for Visually Impaired',
        faculty: 'Prof. M. Balakrishnan',
        summary:
          'Develops affordable mobility and educational devices for visually impaired individuals through an interdisciplinary IIT Delhi group, pioneering innovations such as SmartCane, MAVI (Mobility Assistant for Visually Impaired), and accessible STEM document systems.',
      },
    ],
  },
  {
    shortName: 'ee',
    code: 'EE',
    name: 'Electrical Engineering',
    fullTitle: 'Department of Electrical Engineering',
    website: 'https://ee.iitd.ac.in/',
    websiteLabel: 'ee.iitd.ac.in',
    heroDescription:
      'Founded alongside IIT Delhi in 1961, the Department of Electrical Engineering spans the full spectrum from nanoscale semiconductor devices and VLSI chips to 6G wireless networks, robotics, and smart energy grids. With flexible transcript specializations across both the Delhi and Abu Dhabi campuses, EE1 empowers students to architect modern hardware and intelligent systems.',
    description:
      'Spans electronics, signal processing, communications, VLSI, control systems, and embedded hardware.',
    highlights: [
      {
        title: 'VLSI, Neuromorphic Hardware & Cryogenic Quantum CMOS',
        faculty:
          'Prof. Shouri Chatterjee, Prof. Jayadeva, Prof. Manan Suri, Dr. Abhisek Dixit',
        summary:
          'Advances analog/RF integrated circuits, non-volatile resistive and spintronic memories, neuromorphic computing chips, MEMS micro-sensors, and cryogenic CMOS electronics for silicon qubits.',
      },
      {
        title: '6G Wireless, Optical FiWi Networks & Signal Processing',
        faculty:
          'Prof. Shankar Prakriya, Prof. Manav Bhatnagar, Prof. Ranjan Bose, Prof. Subrat Kar',
        summary:
          'Researches massive MIMO, cognitive radio, non-orthogonal multiple access (NOMA), satellite and optical fiber-wireless access networks, and information-theoretic coding for next-generation communications.',
      },
      {
        title: 'Nonlinear Control, Cyber-Physical Systems & Autonomous Robotics',
        faculty:
          'Prof. Indra Narayan Kar, Prof. Shubhendu Bhasin, Dr. Arpan Chattopadhyay',
        summary:
          'Develops adaptive and reinforcement-learning control algorithms, multi-agent coordination, cyber-physical IoT networks, and vision-guided robotic manipulators.',
      },
    ],
  },
  {
    shortName: 'ene',
    code: 'ENE',
    name: 'Energy Engineering',
    fullTitle: 'Department of Energy Science and Engineering',
    website: 'https://dese.iitd.ac.in/',
    websiteLabel: 'dese.iitd.ac.in',
    heroDescription:
      'Tracing its legacy to the Centre for Energy Studies established in 1976 and elevated to a full-fledged department in 2021, DESE at IIT Delhi leads India’s clean-energy transition. Offering B.Tech programs across both IIT Delhi and Abu Dhabi, the department trains engineers in solar photovoltaics, advanced batteries, green fuels, plasma science, and smart grid decarbonization.',
    description:
      'Addresses renewable energy technologies, power generation, energy storage, smart grids, and sustainable energy policy.',
    highlights: [
      {
        title: 'High-Efficiency Solar Photovoltaics & Solar-Thermal Systems',
        faculty:
          'Prof. Vamsi K. Komarala, Prof. Supravat Karak, Prof. Dibakar Rakshit',
        summary:
          'Engineers silicon heterojunction, perovskite, and organic solar cells alongside solar-biomass hybrid collectors and thermal energy storage for net-zero buildings and industry.',
      },
      {
        title: 'Next-Generation Batteries, EV Storage & Smart Grids',
        faculty:
          'Prof. Ashu Verma, Assoc. Prof. Sumit K. Chattopadhyay, Assoc. Prof. Rahul Goyal',
        summary:
          'Develops lithium- and sodium-based battery chemistries, supercapacitors, state-of-charge diagnostics for electric vehicles, and renewable-integrated EPRES microgrids.',
      },
      {
        title: 'Clean Fuels, Hydrogen Combustion & Plasma Engineering',
        faculty:
          'Prof. Ramesh Narayanan, Prof. Rangan Banerjee, Prof. K. A. Subramanian',
        summary:
          'Advances hydrogen and biofuel internal combustion engines, emission abatement, energy systems policy modeling, and atmospheric-pressure low-temperature plasma technologies.',
      },
    ],
  },
  {
    shortName: 'bb',
    code: 'BB',
    name: 'Biotechnology and Biochemical Engineering',
    fullTitle: 'Department of Biochemical Engineering and Biotechnology',
    logo: bbLogo,
    website: 'https://beb.iitd.ac.in/',
    websiteLabel: 'beb.iitd.ac.in',
    heroDescription:
      'Tracing its roots to 1968 and formally established as the Biochemical Engineering Research Centre in 1974 before becoming a full-fledged department in 1993, DBEB at IIT Delhi bridges biological sciences with chemical engineering. From pioneering bioethanol process design in India to cutting-edge microfluidics, nanotherapeutics, and genomic diagnostics, DBEB equips students to engineer solutions across healthcare, sustainability, and industrial biotech.',
    description:
      'Integrates molecular biology, bioprocess engineering, bioinformatics, and biomedical applications.',
    highlights: [
      {
        title: 'Microfluidics, Vessel-on-a-Chip & Drug Screening',
        faculty: 'Dr. Jatin Panwar, Dr. Priti Sinha',
        summary:
          'Develops high-throughput microfluidic and vessel-on-a-chip platforms replicating dynamic human microvasculature for personalized cancer therapy, antibody screening, and cardiovascular drug discovery.',
      },
      {
        title: 'Translational Health, Genomics & Rapid Diagnostics',
        faculty:
          'Prof. Preeti Srivastava, Prof. Ravikrishnan Elangovan, Dr. Garima Rani',
        summary:
          'Combines functional genomics, nanopore sequencing, and automated microfluidic diagnostics for rapid pathogen detection, antimicrobial resistance research, and cancer fusion-event screening.',
      },
      {
        title: 'Protein Engineering & Nanoparticle Drug Delivery',
        faculty: 'Prof. Prashant Mishra, Dr. Auhin Kumar Maparu',
        summary:
          'Advances non-aqueous enzymology, targeted nanoparticle drug delivery systems, nanoengineered tissues, and AI-guided biomaterial design for precision therapeutics.',
      },
    ],
  },
  {
    shortName: 'chem',
    code: 'CHEM',
    name: 'Chemistry',
    fullTitle: 'Department of Chemistry',
    logo: chemLogo,
    website: 'https://chemistry.iitd.ac.in/',
    websiteLabel: 'chemistry.iitd.ac.in',
    heroDescription:
      'Established in September 1963, the Department of Chemistry at IIT Delhi bridges fundamental molecular science with modern engineering innovation. Offering the flagship 4-Year B.S. in Chemistry alongside pioneering research in catalysis, spectroscopy, solid-state nanomaterials, and machine-learning molecular simulations, the department empowers students to shape frontiers in energy, healthcare, and materials.',
    description:
      'Explores organic, inorganic, physical, and computational chemistry with strong foundations in molecular science.',
    highlights: [
      {
        title: 'Organic Synthesis, Photocatalysis & C–H Activation',
        faculty:
          'Prof. V. Haridas, Prof. Ravi P. Singh, Dr. Chinmoy K. Hazra, Dr. Sudipta Raha Roy',
        summary:
          'Designs asymmetric and transition-metal-free catalytic pathways, photoredox bond transformations, supramolecular peptide architectures, and bioactive small-molecule synthesis.',
      },
      {
        title: 'Organometallics, MOFs & Electrocatalysis',
        faculty:
          'Prof. Anil J. Elias, Prof. Kuntal Manna, Prof. Pravin P. Ingole, Dr. Biswarup Chakraborty',
        summary:
          'Advances main-group and organometallic complexes, porous Metal-Organic Frameworks (MOFs), polyoxometalates, and nano-electrocatalysts for clean energy harvesting and conversion.',
      },
      {
        title: 'Computational Chemistry, Spectroscopy & ML Potentials',
        faculty:
          'Prof. Hemant K. Kashyap, Prof. Pramit K. Chowdhury, Prof. Tarak Karmakar',
        summary:
          'Combines fluorescence and NMR spectroscopy of biophysical systems with enhanced molecular dynamics simulations and machine-learning interatomic potentials for ionic liquids and nanocrystals.',
      },
    ],
  },
  {
    shortName: 'ce',
    code: 'CE',
    name: 'Civil Engineering',
    fullTitle: 'Department of Civil and Environmental Engineering',
    website: 'https://civil.iitd.ac.in/',
    websiteLabel: 'civil.iitd.ac.in',
    heroDescription:
      'Established in 1961 alongside IIT Delhi, the Department of Civil and Environmental Engineering reimagines modern infrastructure through smart sensors, computational modeling, and climate resilience. From earthquake-resistant bridges and low-carbon concretes to AI-aided air quality and urban mobility systems, students engineer sustainable foundations for rapidly growing cities.',
    description:
      'Covers structural engineering, geotechnical systems, transportation, water resources, and environmental engineering.',
    highlights: [
      {
        title: 'Multi-Hazard Structural Resilience & Smart Concrete',
        faculty:
          'Prof. Vasant Matsagar, Prof. Suresh Bhalla, Prof. Shashank Bishnoi, Prof. D. R. Sahoo, Prof. N. M. Anoop Krishnan',
        summary:
          'Develops earthquake-, blast-, and fire-resilient structures, piezo-based Structural Health Monitoring (SHM), low-carbon LC3 cements, FRP composites, and engineered bamboo architecture.',
      },
      {
        title: 'Geotechnical Dynamics, Underground Tunnels & Slope Safety',
        faculty:
          'Prof. Bappaditya Manna, Prof. G. V. Ramana, Prof. J. T. Shahu, Prof. Prashanth Vangla',
        summary:
          'Investigates soil-structure seismic interaction, Himalayan landslide mitigation, geosynthetic reinforcement, underground cavern excavation, and sustainable waste-derived geomaterials.',
      },
      {
        title: 'Environmental Engineering, Air Quality & Smart Construction',
        faculty:
          'Prof. A. K. Mittal, Prof. Babu J. Alappat, Prof. Sri Harsha Kota, Prof. K. N. Jha',
        summary:
          'Tackles urban air pollution modeling, advanced water and wastewater bioremediation, remote-sensing geomatics, and simulation-driven construction project management.',
      },
    ],
  },
  {
    shortName: 'des',
    code: 'DES',
    name: 'Design',
    fullTitle: 'Department of Design',
    website: 'https://design.iitd.ac.in/',
    websiteLabel: 'design.iitd.ac.in',
    heroDescription:
      'Rooted in IIT Delhi’s industrial design heritage since 1994 and formally established as the Department of Design in 2017, DoD launched its transdisciplinary B.Tech in Design in 2025 to unite engineering depth with human empathy. Students craft intuitive products, Human-AI interfaces, visual systems, and sustainable social innovations inside collaborative prototyping studios.',
    description:
      'Blends human-centered product design, interaction design, visual communication, and industrial prototyping.',
    highlights: [
      {
        title: 'Human-Centered Product & Industrial Design',
        faculty:
          'Prof. P. V. Madhusudhan Rao, Prof. Jay Dhariwal, Prof. Sabyasachi Paldas',
        summary:
          'Translates ergonomics, sustainable materials, and rapid prototyping into assistive medical devices, consumer hardware, and craft-integrated industrial products.',
      },
      {
        title: 'Interaction Design, Emotion-Centred UX & Human-AI Systems',
        faculty:
          'Prof. Jyoti Kumar, Asst. Prof. Mritunjay Kumar, Asst. Prof. Nilakshi Yein',
        summary:
          'Explores cognitive ergonomics, phygital humanics, affective computing, and intuitive multi-modal interfaces for next-generation digital and autonomous experiences.',
      },
      {
        title: 'Design Theory, Visual Communication & Social Innovation',
        faculty:
          'Assoc. Prof. Srinivasan Venkataraman, Assoc. Prof. Pramod Khadilkar, Assoc. Prof. Subir Dey, Asst. Prof. Saurabh Tewari',
        summary:
          'Applies systematic design creativity, behavioral engineering for Base-of-the-Pyramid communities, typography, and visual storytelling to complex socio-technical challenges.',
      },
    ],
  },
  {
    shortName: 'ee3',
    code: 'EE3',
    name: 'Electrical Engineering (Power and Automation)',
    fullTitle: 'Electrical Engineering (Power and Automation)',
    website: 'https://ee.iitd.ac.in/',
    websiteLabel: 'ee.iitd.ac.in',
    heroDescription:
      'Housed within IIT Delhi’s Department of Electrical Engineering (est. 1961), the Power and Automation (EE3) stream trains engineers at the heart of smart grids, electric mobility, and industrial cyber-physical systems. Combining core electrical foundations with specialized power electronics, drives, and intelligent control, EE3 prepares graduates for clean-energy and high-tech careers alike.',
    description:
      'Specializes in power systems, electric drives, power electronics, industrial automation, and smart energy distribution.',
    highlights: [
      {
        title: 'Power Electronics, Electric Drives & EV Architectures',
        faculty:
          'Prof. Bhim Singh, Prof. M. Veerachary, Prof. Amit Kumar Jain, Prof. Anandarup Das',
        summary:
          'Designs high-power-density converters, multilevel inverters, vector-controlled EV motor drives, and fast-charging power electronics for electrified transportation and industry.',
      },
      {
        title: 'Smart Grids, HVDC, Microgrids & Renewable Integration',
        faculty:
          'Prof. Sukumar Mishra, Prof. Abhijit R. Abhyankar, Prof. B. K. Panigrahi, Prof. Nilanjan Senroy',
        summary:
          'Pioneers wide-area synchrophasor monitoring (WAMS), FACTS controllers, AI-assisted grid protection, and resilient solar/wind microgrid coordination.',
      },
      {
        title: 'Robust Control, Sliding-Mode Systems & Industrial Automation',
        faculty:
          'Prof. S. Janardhanan, Prof. Indra Narayan Kar, Dr. Subashish Datta, Dr. Deepak Patil',
        summary:
          'Develops discrete-time and sliding-mode controllers, multi-agent industrial automation, and optimized real-time feedback architectures for robotics and energy networks.',
      },
    ],
  },
  {
    shortName: 'ecm',
    code: 'ECM',
    name: 'Engineering and Computational Mechanics',
    fullTitle: 'Engineering and Computational Mechanics',
    website: 'https://am.iitd.ac.in/',
    websiteLabel: 'am.iitd.ac.in',
    heroDescription:
      'Offered by the Department of Applied Mechanics—one of IIT Delhi’s founding departments since 1961—Engineering and Computational Mechanics (AM1) fuses classical solid and fluid mechanics with scientific computing, Finite Element Methods, and AI. Students learn to simulate how aerospace structures, nanomaterials, and complex fluids behave under extreme physics.',
    description:
      'Combines solid and fluid mechanics with numerical methods, finite element analysis, and scientific computing.',
    highlights: [
      {
        title: 'Computational Solid Mechanics, Impact & Composite Structures',
        faculty: 'Prof. Puneet Mahajan, Prof. B. P. Patel',
        summary:
          'Uses Finite Element Methods (FEM) and Material Point Methods to model high-velocity impact, laminated aerospace composites, and nonlinear structural dynamics.',
      },
      {
        title: 'Computational Physics of Multi-Scale Flows & HPC',
        faculty: 'Dr. Prateek Gupta, Prof. B. P. Patel',
        summary:
          'Develops high-performance parallel solvers for compressible turbulence, fluid-structure interaction, shock waves, and coupled multi-physics transport phenomena.',
      },
      {
        title: 'Nanomechanics, Nonlinear Elasticity & Material Modeling',
        faculty: 'Prof. Ajeet Kumar, Dr. Ritwik Bandyopadhyay',
        summary:
          'Explores atomistic-to-continuum mechanics of nanostructures, biomechanics, crystal plasticity, and machine-learning-accelerated mechanics of advanced materials.',
      },
    ],
  },
  {
    shortName: 'ep',
    code: 'EP',
    name: 'Engineering Physics',
    fullTitle: 'Engineering Physics',
    website: 'https://physics.iitd.ac.in/',
    websiteLabel: 'physics.iitd.ac.in',
    heroDescription:
      'Anchored in the Department of Physics (established 1961), IIT Delhi’s B.Tech in Engineering Physics bridges fundamental physical law with frontier quantum, photonic, and nanoscale technologies. From spintronics and superconducting qubits to laser optics, plasma physics, and computational matter, EP equips students equally for deep-tech engineering and pioneering scientific research.',
    description:
      'Bridges fundamental physics and engineering through photonics, quantum technologies, nanotechnology, and condensed matter.',
    highlights: [
      {
        title: 'Spintronics, Nanomaterials & Quantum Matter',
        faculty:
          'Prof. Sujeet Chaudhary, Prof. Neeraj Khare, Prof. Santanu Ghosh, Prof. Rajendra S. Dhaka',
        summary:
          'Investigates magnetic topological thin films, spintronic memory devices, superconductivity, ion-matter interactions, and functional oxide nanomaterials for quantum sensors and energy.',
      },
      {
        title: 'Quantum Information, Optics, Lasers & Photonics',
        faculty: 'Optics, Photonics & Quantum Matter Research Groups',
        summary:
          'Explores coherent laser physics, nonlinear fiber optics, biophotonic imaging, and quantum computation and communication architectures at the nanoscale.',
      },
      {
        title: 'Plasma Physics, Statistical Mechanics & Computational Physics',
        faculty:
          'Prof. Amita Das, Prof. Varsha Banerjee, Prof. Saswata Bhattacharya',
        summary:
          'Models high-temperature fusion and dusty plasmas, non-equilibrium phase transitions, and first-principles DFT and machine-learning simulations of condensed matter systems.',
      },
    ],
  },
  {
    shortName: 'mat',
    code: 'MAT',
    name: 'Materials Engineering',
    fullTitle: 'Department of Materials Science and Engineering',
    website: 'https://mse.iitd.ac.in/',
    websiteLabel: 'mse.iitd.ac.in',
    heroDescription:
      'Formed on January 1, 2018 by uniting IIT Delhi’s polymer science and materials research groups, the Department of Materials Science and Engineering (DMSE) designs matter from the atomic scale upward. Across metals, ceramics, smart polymers, semiconductor hybrids, and AI-guided alloy discovery, students engineer the materials powering aerospace, clean energy, and med-tech.',
    description:
      'Studies structure-property relationships across metals, ceramics, polymers, nanomaterials, and electronic materials.',
    highlights: [
      {
        title: 'Physical Metallurgy, High-Entropy Alloys & Nanotribology',
        faculty:
          'Prof. Rajesh Prasad, Prof. Jayant Jain, Prof. R. Lakshmi Narayan, Prof. Nitya Nand Gosvami',
        summary:
          'Investigates phase transformations, severe plastic deformation, lightweight structural alloys, metal foams, and atomic-force nanotribology of ultra-hard surfaces.',
      },
      {
        title: 'Functional Polymers, Smart Hydrogels & Separation Membranes',
        faculty:
          'Prof. Leena Nebhani, Prof. Bhabani K. Satapathy, Prof. Sampa Saha, Prof. Bijay P. Tripathi',
        summary:
          'Synthesizes polymer brushes, stimuli-responsive drug-delivery hydrogels, tribological composites, and ion-exchange polymer electrolyte membranes for water and fuel cells.',
      },
      {
        title: 'Electronic Materials, Glass Physics & ML Discovery',
        faculty:
          'Prof. Josemon Jacob, Prof. Ankur Goswami, Prof. Nirat Ray, Prof. N. M. Anoop Krishnan',
        summary:
          'Combines conjugated organic electronics, optoelectronic hybrids, and thermoelectrics with atomistic simulations and machine learning for accelerated materials design.',
      },
    ],
  },
  {
    shortName: 'mnc',
    code: 'MNC',
    name: 'Mathematics and Computing',
    fullTitle: 'Mathematics and Computing',
    website: 'https://maths.iitd.ac.in/',
    websiteLabel: 'maths.iitd.ac.in',
    heroDescription:
      'Rooted in the Department of Mathematics established in 1961, Mathematics and Computing (MT1 & MT6) at IIT Delhi unites deep pure and applied mathematical rigor with theoretical computer science, stochastic modeling, and modern AI. Consistently among IIT Delhi’s most sought-after programs, MnC trains architects of algorithms, quantitative finance, cryptography, and scientific computation.',
    description:
      'Unites pure and applied mathematics with theoretical computer science, optimization, cryptography, and data science.',
    highlights: [
      {
        title: 'Algorithms, Graph Theory & Theoretical Computer Science',
        faculty:
          'Prof. B. S. Panda, Prof. Ashutosh Rai, Prof. Amitabha Tripathi',
        summary:
          'Advances parameterized and approximation graph algorithms, combinatorial optimization, Ramsey theory, and foundational complexity bounds for large-scale computation.',
      },
      {
        title: 'Stochastic Modeling, Optimization & Quantitative Finance',
        faculty:
          'Prof. S. Dharmaraja, Prof. Aparna Mehra, Prof. Ananta Kumar Majee',
        summary:
          'Develops queueing and stochastic process models, stochastic PDEs, and portfolio and fuzzy optimization frameworks powering modern finance, telecom networks, and risk analytics.',
      },
      {
        title: 'Numerical PDEs, Harmonic Analysis & Dynamical Systems',
        faculty:
          'Prof. Mani Mehra, Prof. Anima Nagar, Prof. Aparajita Dasgupta',
        summary:
          'Investigates wavelet-based numerical solvers for partial differential equations, pseudo-differential operators, topological dynamics, and high-precision scientific computing.',
      },
    ],
  },
  {
    shortName: 'me',
    code: 'ME',
    name: 'Mechanical Engineering',
    fullTitle: 'Department of Mechanical Engineering',
    website: 'https://mech.iitd.ac.in/',
    websiteLabel: 'mech.iitd.ac.in',
    heroDescription:
      'Tracing its origins to IIT Delhi’s founding in 1961, the Department of Mechanical Engineering (ME1) blends classical thermo-fluids and machine design with autonomous robotics, mechatronics, and intelligent systems. From surgical mechanisms and bipedal robots to micro-scale heat transfer and clean propulsion, students turn physical principles into working machines.',
    description:
      'Encompasses thermodynamics, robotics, manufacturing, machine design, fluid mechanics, and mechatronics.',
    highlights: [
      {
        title: 'Autonomous Robotics, Mechanisms & Mechatronics',
        faculty:
          'Prof. S. K. Saha, Prof. Sudipto Mukherjee, Prof. Jitendra Prasad Khatait, Prof. Rama Krishna K.',
        summary:
          'Builds compliant precision mechanisms, multi-body robotic manipulators, medical and assistive devices, and autonomous mechatronic platforms inside IITD’s Mechatronics Lab.',
      },
      {
        title: 'Thermal Sciences, Micro-Scale Heat Transfer & Clean Combustion',
        faculty:
          'Prof. Prabal Talukdar, Prof. Amit Gupta, Prof. B. Premachandran, Prof. Anjan Ray',
        summary:
          'Researches convective and radiative heat transfer, phase-change electronics cooling, turbulent CFD simulations, and low-emission energy propulsion systems.',
      },
      {
        title: 'Structural Dynamics, Vibro-Acoustics & System Health',
        faculty: 'Prof. Ashish K. Darpe, Mechanical Design & Dynamics Group',
        summary:
          'Applies rotor dynamics, vibration fault diagnostics, acoustic metamaterials, and finite-element structural synthesis to high-speed aerospace and industrial machinery.',
      },
    ],
  },
  {
    shortName: 'pie',
    code: 'PIE',
    name: 'Production and Industrial Engineering',
    fullTitle: 'Production and Industrial Engineering',
    website: 'https://mech.iitd.ac.in/',
    websiteLabel: 'mech.iitd.ac.in',
    heroDescription:
      'Delivered by IIT Delhi’s founding Department of Mechanical Engineering (est. 1961), Production and Industrial Engineering (ME2) bridges precision manufacturing—from 3D metal printing and laser micromachining—with Operations Research, supply-chain analytics, and Industry 4.0 automation. Graduates lead smart factories, quantitative operations, and high-tech product engineering.',
    description:
      'Focuses on advanced manufacturing, operations research, supply chain optimization, quality engineering, and Industry 4.0.',
    highlights: [
      {
        title: 'Additive Manufacturing, 3D Printing & Micro-Fabrication',
        faculty: 'Prof. P. M. Pandey, Prof. S. Aravindan',
        summary:
          'Pioneers metal and polymer 3D printing, biocompatible scaffold fabrication, laser-assisted micro/nano-machining, and functional surface engineering.',
      },
      {
        title: 'Operations Research, Logistics & Public Systems Optimization',
        faculty: 'Prof. Nomesh B. Bolia, Industrial Engineering & IEOR Group',
        summary:
          'Designs mathematical programming, stochastic simulation, and data-driven decision models for national supply chains, healthcare logistics, and urban operations.',
      },
      {
        title: 'Smart Manufacturing, Non-Traditional Machining & Quality 4.0',
        faculty:
          'Manufacturing Technologies Group · Dept. of Mechanical Engineering',
        summary:
          'Advances ultrasonic and EDM precision forming, intelligent CNC tool-condition monitoring, digital-twin factory scheduling, and sustainable zero-defect production.',
      },
    ],
  },
  {
    shortName: 'tt',
    code: 'TT',
    name: 'Textile Technology',
    fullTitle: 'Department of Textile and Fibre Engineering',
    logo: ttLogo,
    website: 'https://textile.iitd.ac.in',
    websiteLabel: 'textile.iitd.ac.in',
    heroDescription:
      'Established in 1961, the Department of Textile and Fibre Engineering at IIT Delhi is a pioneer in textile education and research, spanning polymers and fibres, yarns, fabrics, nonwovens, and textile chemical processing.',
    description:
      'Covers technical textiles, polymer fibers, composite materials, smart wearables, and sustainable textile processing.',
    highlights: [
      {
        title: 'Thermo-acoustic Insulation Textiles for Automotive',
        faculty: 'Prof. Apurba Das',
        summary:
          'Researches ceramic and natural fibrous materials for thermal and acoustic attenuation in automotive exhausts and passenger compartments, using hybrid knitted and nonwoven structures with glass-roving waste filler and a patented exhaust-simulation acoustic test setup.',
      },
      {
        title: 'ABSSP (Soft Body Armour Development)',
        faculty: 'Prof. Abhijit Majumdar, Prof. Bhupendra Singh Butola',
        summary:
          'Develops lightweight BIS Level 1 and NIJ Level IIIA soft body armour with DRDO support using woven aramids, UHMWPE UD laminates, and nanomaterial-modified shear thickening fluids (STFs), achieving 430 m/s bullet protection at 3.7 kg/m² areal density with four Indian patents.',
      },
      {
        title: 'SITEX 05 (Design and Development of Extreme Heat Protective Clothing for Defense Application)',
        faculty: 'Prof. Apurba Das',
        summary:
          'Engineers a lightweight (~2.2 kg) modular four-layer protective jacket combining an aramid woven outer shell, PTFE-laminated meta-aramid moisture barrier, multi-density meta-aramid thermal liner, and cotton twill face fabric, delivering an NFPA TPP rating of 38 cal/cm²·sec.',
      },
    ],
    photos: [
      {
        src: ttThermoAcousticImg,
        caption: 'Thermo-acoustic Insulation Textiles for Automotive',
      },
      {
        src: ttAbsspImg,
        caption: 'ABSSP — Soft Body Armour Development',
      },
      {
        src: ttSitexImg,
        caption: 'SITEX 05 — Extreme Heat Protective Clothing',
      },
      {
        src: ttLabProcessingImg,
        caption: 'Textile Chemical Processing Laboratory',
      },
      {
        src: ttInstronTestingImg,
        caption: 'Instron Universal Mechanical Testing Facility',
      },
      {
        src: ttPlasmaFacilityImg,
        caption: 'Atmospheric Plasma Fabric Treatment Facility',
      },
    ],
  },
];
