// Single source of truth for the portfolio's content.
// Every fact here comes from Pramod Kumar's CVs, cover letter, academic site,
// or the published record (PubMed / PMC / Crossref). Edit here, not in pages.

export const person = {
  name: 'Pramod Kumar, Ph.D.',
  shortName: 'Pramod Kumar',
  role: 'Structural Biologist & Protein Scientist',
  current: 'Scientist III, University of Alabama at Birmingham',
  location: 'Birmingham, Alabama area',
  workAuth: 'U.S. Permanent Resident (no sponsorship required)',
  email: 'pramodkbr@gmail.com',
  // Leave empty to hide. Fill in before deploying.
  phone: '',
  linkedin: '',
  academicSite: 'https://sites.google.com/view/kumarpramod/home',
  bibliography: 'https://www.ncbi.nlm.nih.gov/myncbi/pramod.kumar.3/bibliography/public/',
  summary:
    'More than ten years of hands-on experience taking difficult proteins from construct design to high-resolution structure. I produce and reconstitute membrane receptors, transcription-factor assemblies and nuclear-transport complexes, solve their structures by single-particle cryo-EM and X-ray crystallography, and test structural hypotheses with molecular dynamics and AI-based structure prediction.',
  targetRoles: ['Scientist', 'Scientist III', 'Senior Scientist', 'Staff Scientist'],
};

export const nav = [
  { href: '', label: 'Home' },
  { href: 'about', label: 'About' },
  { href: 'expertise', label: 'Expertise' },
  { href: 'research', label: 'Research' },
  { href: 'publications', label: 'Publications' },
  { href: 'capabilities', label: 'Capabilities' },
  { href: 'experience', label: 'Experience' },
  { href: 'cv', label: 'CV' },
  { href: 'contact', label: 'Contact' },
];

export const highlights = [
  { value: '10+', label: 'years of protein production and structure determination' },
  { value: '2', label: 'structure methods used end to end: cryo-EM and X-ray crystallography' },
  { value: '5', label: 'PDB entries in the papers listed here (6V03, 6V0B, 7L6Q, 7L6U, 5WXU)' },
  { value: '2', label: 'first-author PNAS papers on lipid-dependent ion-channel structure' },
];

export const areas = [
  {
    id: 'membrane',
    title: 'Membrane protein structural biology',
    short: 'Lipid-dependent function of pentameric ligand-gated ion channels.',
    body:
      'How the lipid environment shapes the structure and gating of pentameric ligand-gated ion channels, a receptor family that includes neurological drug targets. Work in nanodiscs and native membrane fragments, with MD simulations of the protein–lipid interface.',
    industry:
      'Membrane-protein sample preparation in nanodiscs and detergent-free polymers, ligand-bound receptor structures, and structural reasoning about lipid effects on receptor pharmacology.',
    methods: ['Cryo-EM', 'Nanodiscs (MSP, SMA, DIBMA)', 'NAMD MD (collaborative)'],
    project: 'pentameric-channels',
  },
  {
    id: 'transcription',
    title: 'Transcriptional regulation and protein–DNA recognition',
    short: 'Transcription factors, coactivators and epigenetic regulators.',
    body:
      'Production and reconstitution of transcription-factor assemblies, including POU-family (Oct) factors and the coactivator IκBζ, and structural studies of transcription factors and epigenetic regulators relevant to cancer biology, including an industry drug-discovery collaboration.',
    industry:
      'Reconstitution of multi-protein regulatory complexes, interaction mapping, and experience supporting target assessment inside an industry collaboration.',
    methods: ['Complex reconstitution', 'Pulldown & gel filtration', 'Cryo-EM'],
    project: 'transcription-factors',
  },
  {
    id: 'transport',
    title: 'Nuclear transport and STAT signaling',
    short: 'How importin-α recognizes activated STAT1.',
    body:
      'How cytokine-activated STAT1 is recognized by importin-α5 and released in the nucleus. Cryo-EM structures of STAT1–importin and CAS–Ran–importin complexes, combined with AI-based structure prediction and GROMACS simulations.',
    industry:
      'Mechanistic structural biology of the JAK–STAT axis, a pathway of interest in immunology and oncology, and integration of experimental and predicted structures.',
    methods: ['Cryo-EM', 'ColabFold / Boltz', 'GROMACS MD'],
    project: 'stat1-import',
  },
];

export const strengths = [
  {
    title: 'Protein production for difficult targets',
    body:
      'Construct design, cloning and expression in E. coli, Sf9 insect and HEK cells; multistep purification on ÄKTA; reconstitution of membrane proteins and multi-protein complexes.',
  },
  {
    title: 'Two routes to a structure',
    body:
      'Crystallization through synchrotron data collection and refinement, and single-particle cryo-EM through 3D reconstruction, so the method can follow the target.',
  },
  {
    title: 'Structure plus computation',
    body:
      'AI-based structure prediction (ColabFold, Boltz, AlphaFold2, RoseTTAFold) cross-checked against cryo-EM maps and molecular dynamics.',
  },
  {
    title: 'Collaboration and mentoring',
    body:
      'Structural work inside an industry drug-discovery collaboration (Treeline Biosciences), NIH grant writing, and mentoring of junior scientists.',
  },
];

export type Project = {
  slug: string;
  title: string;
  where: string;
  years: string;
  question: string;
  role: string;
  approach: string[];
  outcome: string[];
  relevance: string;
  skills: string[];
  refs: string[];
  status?: string;
};

export const projects: Project[] = [
  {
    slug: 'stat1-import',
    title: 'How activated STAT1 enters the nucleus',
    where: 'University of Alabama at Birmingham, with the University of Nottingham',
    years: '2024 – present',
    question:
      'Cytokine signaling depends on phosphorylated STAT1 reaching the nucleus. How does importin-α5 recognize activated STAT1, and what releases it once inside?',
    role: 'First author. Protein production, complex assembly, cryo-EM structure determination and computational modeling.',
    approach: [
      'Expressed and purified STAT1, importin-α, CAS and Ran, and assembled complexes by size-exclusion chromatography with quality control at each step.',
      'Determined cryo-EM structures of phosphorylated STAT1–importin-α and CAS–Ran–importin-α complexes; improved particle picking across datasets with Topaz in CryoSPARC.',
      'Built an AI-based heterotrimer prediction pipeline (ColabFold, Boltz) and checked candidate models against the cryo-EM data with GROMACS simulations.',
    ],
    outcome: [
      'Structures show a 2:1 STAT1–importin-α5 complex in which importin binds the STAT1 DNA-binding surface, a site that overlaps where the Ebola virus protein VP24 binds.',
      'Ran-GTP alone does not release STAT1; the exportin CAS is also needed, because CAS and STAT1 compete for the same importin-α5 surface.',
      'Preprint on bioRxiv (2026); Best Poster Award, UAB Integrative Structural Biology Symposium.',
    ],
    relevance:
      'A mechanistic view of a JAK–STAT pathway step relevant to immunology and oncology, and a working pipeline that combines experimental and predicted structures.',
    skills: ['Cryo-EM', 'Complex assembly', 'SEC', 'ColabFold / Boltz', 'GROMACS'],
    refs: ['stat1-2026'],
  },
  {
    slug: 'pentameric-channels',
    title: 'Lipids and the gating of a pentameric ion channel',
    where: 'University of Illinois Urbana-Champaign',
    years: '2016 – 2021',
    question:
      'The bacterial channel ELIC, a model for neurotransmitter-gated receptors, is sensitive to its lipid environment. What does the lipid–protein interface look like, and how does it control function?',
    role: 'First author on both papers. Membrane-protein production, nanodisc reconstitution and cryo-EM structure determination; MD in collaboration with the Tajkhorshid group.',
    approach: [
      'Reconstituted ELIC into lipid nanodiscs (MSP) and detergent-free polymer discs (SMA, DIBMA), and set up these workflows for cryo-EM sample preparation.',
      'Solved structures with and without agonist in phosphatidylcholine-only bilayers, and from E. coli inner-membrane fragments prepared without detergent.',
      'Combined the structures with NAMD simulations to interpret protein–lipid contacts.',
    ],
    outcome: [
      'Agonist-free and agonist-bound structures at 4.1 Å and 3.3 Å showed a closed pore in both, pointing to uncoupling of binding from gating in PC-only membranes (PNAS 2020; PDB 6V0B, 6V03).',
      'A 2.5 Å structure from native membranes revealed tightly bound cardiolipin and phosphatidylglycerol; adding cardiolipin back restored channel activity (PNAS 2021; PDB 7L6Q, 7L6U).',
    ],
    relevance:
      'Receptor structures in a defined lipid context, and practical membrane-protein sample preparation for cryo-EM, both directly useful for ion-channel and membrane-target programs.',
    skills: ['Membrane proteins', 'Nanodiscs', 'Cryo-EM', 'NAMD (collaborative)'],
    refs: ['pnas-2021', 'pnas-2020'],
  },
  {
    slug: 'transcription-factors',
    title: 'Transcription-factor complexes and coactivators',
    where: 'Cold Spring Harbor Laboratory',
    years: '2021 – 2023',
    question:
      'How do coactivators such as IκBζ engage transcription factors at immune and cancer-associated genes, and can these assemblies be studied structurally?',
    role: 'Research Investigator. Protein production, complex reconstitution and structural studies; contributing author on the Molecular Cell paper.',
    approach: [
      'Produced and purified Oct-family (POU) transcription factors and IκBζ, and reconstituted complexes by pulldown and gel filtration.',
      'Led structural studies of transcription factors and epigenetic regulators relevant to cancer biology in a structure-guided drug-discovery collaboration with Treeline Biosciences.',
    ],
    outcome: [
      'Contributed to the finding that IκBζ is a dual-use coactivator that binds POU factors such as OCT1 and OCT2 through a short OCA-like peptide, as well as NF-κB (Molecular Cell 2024).',
      'Supported target assessment and hit-finding efforts within the industry collaboration.',
    ],
    relevance:
      'Hands-on experience producing regulatory protein complexes and working to the timelines and needs of an industry partner.',
    skills: ['Protein purification', 'Complex reconstitution', 'Cryo-EM', 'Industry collaboration'],
    refs: ['molcell-2024'],
  },
  {
    slug: 'crystallography',
    title: 'Crystal structures of protein–ligand complexes',
    where: 'IIT Roorkee (Ph.D.) and Purdue University',
    years: '2009 – 2016',
    question:
      'Ph.D. and early postdoctoral work: solving X-ray structures of pharmacologically and biologically relevant proteins and their ligand complexes.',
    role: 'Full crystallography workflow, from purification to refined model.',
    approach: [
      'Sparse-matrix screening, optimization trays and sitting-drop vapor diffusion, including nanoliter drops on a Mosquito robot; cryoprotection, loop mounting and cryo-freezing.',
      'Synchrotron data collection at ESRF (BM14) and the Advanced Photon Source; data processing, phasing and refinement.',
      'At Purdue, purified and crystallized the KdpD–KdpE bacterial two-component signaling complex and set up an APS data-collection pipeline.',
    ],
    outcome: [
      '1.70 Å structure of Wrightia tinctoria 11S globulin bound to auxin, revealing a hormone-sequestering function (Scientific Reports 2017; PDB 5WXU).',
      'Structural studies of FmtA, an esterase from Staphylococcus aureus (Journal of Molecular Biology 2019).',
      'CSIR and UGC research fellowships during the Ph.D.',
    ],
    relevance:
      'A foundation in crystallography of protein–ligand complexes, the workhorse method of structure-based drug design.',
    skills: ['Crystallization', 'Synchrotron data collection', 'CCP4 / Phenix', 'Ligand complexes'],
    refs: ['scirep-2017', 'jmb-2019'],
  },
];

export const directions = {
  title: 'Current research directions',
  note: 'Proposed work, not yet published.',
  items: [
    'How the α7 nicotinic acetylcholine receptor recruits JAK2 to restrain NF-κB signaling, independent of its channel function, studied by cryo-EM in native-lipid nanodiscs.',
    'The structurally undefined interface through which IκBζ engages NF-κB and POU transcription factors.',
  ],
};

export type Pub = {
  id: string;
  authors: string;
  title: string;
  venue: string;
  year: number;
  doi: string;
  pdb?: string[];
  firstAuthor?: boolean;
  status?: string;
  summary: string;
};

export const publications: Pub[] = [
  {
    id: 'stat1-2026',
    authors:
      'Kumar P, Cavey JR, Yang R, White O, Begitt A, He L, Suinn SS, Bellis NF, Lokareddy RK, Vinkemeier U, Cingolani G',
    title: 'Cytokine-induced nuclear translocation of STAT1 via a non-transferable NLS',
    venue: 'bioRxiv',
    year: 2026,
    doi: '10.64898/2026.09.28.754937',
    firstAuthor: true,
    status: 'Preprint. Accepted at Nature Communications.',
    summary:
      'Cryo-EM structures of STAT1–importin-α5 and evidence that CAS, not Ran-GTP alone, releases STAT1 in the nucleus.',
  },
  {
    id: 'molcell-2024',
    authors: 'Alpsoy A, Wu XS, Pal S, Klingbeil O, Kumar P, El Demerdash O, Nalbant B, Vakoc CR',
    title: 'IκBζ is a dual-use coactivator of NF-κB and POU transcription factors',
    venue: 'Molecular Cell 84(6):1149–1157.e7',
    year: 2024,
    doi: '10.1016/j.molcel.2024.01.007',
    summary: 'IκBζ binds POU factors such as OCT1 and OCT2 through an OCA-like peptide to activate immune genes.',
  },
  {
    id: 'pnas-2021',
    authors: 'Kumar P, Cymes GD, Grosman C',
    title: 'Structure and function at the lipid–protein interface of a pentameric ligand-gated ion channel',
    venue: 'PNAS 118(23):e2100164118',
    year: 2021,
    doi: '10.1073/pnas.2100164118',
    pdb: ['7L6Q', '7L6U'],
    firstAuthor: true,
    summary: 'A 2.5 Å structure from native membranes shows bound cardiolipin and phosphatidylglycerol that support channel activity.',
  },
  {
    id: 'pnas-2020',
    authors: 'Kumar P, Wang Y, Zhang Z, Zhao Z, Cymes GD, Tajkhorshid E, Grosman C',
    title:
      'Cryo-EM structures of a lipid-sensitive pentameric ligand-gated ion channel embedded in a phosphatidylcholine-only bilayer',
    venue: 'PNAS 117(3):1788–1798',
    year: 2020,
    doi: '10.1073/pnas.1906823117',
    pdb: ['6V0B', '6V03'],
    firstAuthor: true,
    summary: 'Unliganded and agonist-bound ELIC structures in PC-only nanodiscs, combined with MD simulations.',
  },
  {
    id: 'jmb-2019',
    authors: 'Dalal V, Kumar P, Rakhaminov G, Qamar A, Fan X, Hunter H, Tomar S, Golemi-Kotra D, Kumar P',
    title: 'Repurposing an ancient protein core structure: structural studies on FmtA, a novel esterase of Staphylococcus aureus',
    venue: 'Journal of Molecular Biology 431(17):3107–3123',
    year: 2019,
    doi: '10.1016/j.jmb.2019.06.019',
    summary: 'Crystal structures of FmtA, an esterase from S. aureus.',
  },
  {
    id: 'scirep-2017',
    authors:
      'Kumar P, Kesari P, Dhindwal S, Choudhary AK, Katiki M, Neetu, Verma A, Ambatipudi K, Tomar S, Sharma AK, Mishra G, Kumar P',
    title:
      'A novel function for globulin in sequestering plant hormone: crystal structure of Wrightia tinctoria 11S globulin in complex with auxin',
    venue: 'Scientific Reports 7:4705',
    year: 2017,
    doi: '10.1038/s41598-017-04518-7',
    pdb: ['5WXU'],
    firstAuthor: true,
    summary: 'A 1.70 Å crystal structure of a seed globulin bound to the plant hormone auxin.',
  },
];

export type Tier = { level: string; meaning: string; items: { group: string; list: string }[] };

export const capabilityTiers: Tier[] = [
  {
    level: 'Independent',
    meaning: 'I plan and run this myself and have trained others in it.',
    items: [
      { group: 'Molecular biology', list: 'Construct design, molecular cloning, vector design' },
      { group: 'Expression', list: 'E. coli, Sf9 insect cells (baculovirus), HEK mammalian cells' },
      { group: 'Purification', list: 'Affinity, ion-exchange and size-exclusion chromatography on ÄKTA/FPLC; soluble and membrane proteins' },
      { group: 'Complex reconstitution', list: 'Multi-protein assembly by SEC and pulldown; nanodiscs (MSP) and polymer discs (SMA, DIBMA)' },
      { group: 'Crystallography', list: 'Sparse-matrix screening and optimization, sitting-drop vapor diffusion, Mosquito robot, cryoprotection and mounting, synchrotron data collection (ESRF, APS)' },
      { group: 'X-ray software', list: 'CCP4, Phenix, XDS, DIALS, xia2, ISOLDE' },
      { group: 'Cryo-EM processing', list: 'CryoSPARC, RELION, Topaz particle picking, CTFFind4' },
      { group: 'Structure prediction', list: 'ColabFold, Boltz, AlphaFold2, RoseTTAFold' },
      { group: 'Molecular dynamics', list: 'GROMACS setup, simulation and analysis for model validation' },
      { group: 'Computing', list: 'Python (NumPy, pandas, matplotlib), Bash, Linux HPC, GPU computing' },
    ],
  },
  {
    level: 'Hands-on, project use',
    meaning: 'I have run this at the bench or keyboard on my own projects, without making it a specialty.',
    items: [
      { group: 'Biophysics', list: 'BLI, ITC, EMSA, circular dichroism' },
      { group: 'Visualization and MD', list: 'NAMD and VMD' },
    ],
  },
  {
    level: 'Collaborative',
    meaning: 'I contributed to this as part of a team led by, or shared with, specialists.',
    items: [
      { group: 'Membrane MD', list: 'NAMD simulations of protein–lipid systems with the Tajkhorshid computational biophysics group (UIUC)' },
      { group: 'Drug discovery', list: 'Structural studies supporting target assessment and hit finding with Treeline Biosciences' },
      { group: 'Funding', list: 'Authored NIH grant applications' },
    ],
  },
  {
    level: 'Building now',
    meaning: 'Limited or no hands-on experience yet; actively learning.',
    items: [
      { group: 'GPU-accelerated MD', list: 'Accepted to the 64th Hands-on Workshop on Computational Biophysics, Auburn University (NAMD 3, VMD 2, GPU computing), June 2026' },
      { group: 'Computational chemistry', list: 'Virtual docking and free-energy methods are not yet part of my toolkit' },
    ],
  },
];

export const experience = [
  {
    role: 'Scientist III, Structural Biology',
    org: 'University of Alabama at Birmingham, with the University of Nottingham',
    place: 'Birmingham, AL',
    years: 'Jan 2024 – present',
    points: [
      'Determined cryo-EM structures of nuclear-transport complexes: phosphorylated STAT1–importin-α and CAS–Ran–importin-α.',
      'Built and validated an AI-based heterotrimer prediction pipeline (ColabFold, Boltz), cross-checked against cryo-EM data with GROMACS MD.',
      'Expressed, purified and assembled STAT1, importin-α, CAS and Ran complexes; optimized Topaz particle picking in CryoSPARC.',
      'Authored NIH grant applications; mentor junior scientists in cryo-EM, protein production and AI-assisted structural analysis.',
    ],
  },
  {
    role: 'Research Investigator',
    org: 'Cold Spring Harbor Laboratory',
    place: 'Cold Spring Harbor, NY',
    years: '2021 – 2023',
    points: [
      'Led structural studies of transcription factors and epigenetic regulators relevant to cancer biology in a structure-guided drug-discovery collaboration with Treeline Biosciences.',
      'Produced Oct-family (POU) transcription factors and IκBζ and reconstituted complexes, contributing to a 2024 Molecular Cell paper.',
    ],
  },
  {
    role: 'Adjunct Instructor',
    org: 'SUNY Old Westbury',
    place: 'Old Westbury, NY',
    years: '2022 – 2023',
    points: ['Designed and taught Biochemistry and Molecular Biology; mentored undergraduates in research methods.'],
  },
  {
    role: 'Postdoctoral Research Associate',
    org: 'University of Illinois Urbana-Champaign',
    place: 'Urbana, IL',
    years: '2016 – 2021',
    points: [
      'Solved cryo-EM structures of a pentameric ligand-gated ion channel in lipid nanodiscs; two first-author PNAS papers.',
      'Established MSP, SMA and DIBMA nanodisc workflows for membrane-protein cryo-EM.',
      'Integrated NAMD simulations with cryo-EM structures in collaboration with the Tajkhorshid group.',
    ],
  },
  {
    role: 'Postdoctoral Fellow',
    org: 'Purdue University',
    place: 'West Lafayette, IN',
    years: '2015 – 2016',
    points: [
      'Purified and crystallized the KdpD–KdpE two-component signaling complex.',
      'Set up a synchrotron data-collection pipeline at the Advanced Photon Source.',
    ],
  },
  {
    role: 'Graduate Researcher (Ph.D.)',
    org: 'Indian Institute of Technology Roorkee',
    place: 'Roorkee, India',
    years: '2009 – 2014',
    points: [
      'Solved X-ray structures of proteins and protein–ligand complexes, including a 1.70 Å globulin–auxin complex (PDB 5WXU).',
      'Collected diffraction data at ESRF (BM14); CSIR and UGC research fellowships.',
    ],
  },
];

export const education = [
  { degree: 'Ph.D., Structural Biology and Biochemistry', org: 'Indian Institute of Technology Roorkee', years: '2009 – 2014' },
  { degree: 'M.Sc., Biological Sciences', org: 'Guru Nanak Dev University', years: '2004 – 2006' },
];

export const honors = [
  'Best Poster Award, Integrative Structural Biology Symposium, UAB',
  'High-resolution pentameric ligand-gated ion channel structure featured as Story of the Month, June 2019',
  'CSIR and UGC Junior and Senior Research Fellowships, India',
  'Accepted, 64th Hands-on Workshop on Computational Biophysics, Auburn University, June 2026',
];
