export interface ResearchGalleryFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  hidden?: boolean;
  title: string;
  short: string;
  category: string;
  tags: string[];
  period: string;
  introduction: string;
  scope: string[];
  contribution: string[];
  takeaway: string;
  imageTopic: string;
  imageCode: string;
  imageCaption: string;
  imageSrc?: string;
  imageAlt?: string;
  gallery?: ResearchGalleryFigure[];
  sources: { label: string; href: string }[];
  relatedPublications: string[];
}

export const projects: Project[] = [
  {
    slug: 'tailplane-aerodynamics',
    title: 'Multifidelity tailplane aerodynamics',
    short: 'Wind-tunnel tests, nonlinear lifting-line predictions and 3D RANS on swept tailplanes with full-span control surfaces, including large deflections before stall.',
    category: 'Aerodynamics',
    tags: ['RANS', 'Lifting-Line', 'Wind Tunnel', 'MONNALISA'],
    period: 'Published · 2022–2026',
    introduction:
      'Within the MONNALISA project, this research investigates positively and negatively swept tailplanes (with zero and 45° dihedral) equipped with a full-span trailing-edge control surface. Wind-tunnel force and moment measurements are systematically compared against a nonlinear lifting-line model (DUST) and 3D RANS simulations (Spalart–Allmaras coupled with the Bas–Cakmakcioglu transition model) across attached flow, control-surface separation, main-surface stall, and post-stall regimes.',
    scope: [
      'Cross-fidelity comparison of wind-tunnel measurements, nonlinear lifting-line predictions, and 3D RANS across incidence and control-surface deflections (δ = 0° to −34°).',
      'Characterization of abrupt pre-stall nonlinearities in C_L and C_M,y triggered by large control-surface deflections prior to global stall.',
      'Geometric sensitivity study comparing positive sweep, negative sweep, and dihedral angle (Γ = 0°, 45°) via load decomposition between fixed surface and deflected elevator.',
    ],
    contribution: [
      'Setup and execution of 3D RANS campaigns and surface-flow topology analyses (skin-friction lines and sectional lift/moment densities).',
      'Load-decomposition workflow linking measured nonlinearities in integrated coefficients to localized separation and 3D spanwise load redistribution.',
      'Co-development of the multi-fidelity numerical–experimental database published in AIAA Journal (2026) and AIAA AVIATION proceedings.',
    ],
    takeaway:
      'While reduced-order lifting-line models capture attached and weakly nonlinear lift trends, large control-surface deflections induce 3D separation and spanwise load redistribution that strongly alter pitching moment and control effectiveness—requiring high-fidelity RANS and wind-tunnel data to bound model validity.',
    imageTopic: 'Swept tailplane with full-span control surface and multifidelity lift comparison',
    imageCode: '01 · TAILPLANE',
    imageCaption: 'Swept tailplane with a full-span control surface (left) and lift curve against incidence (right); the dashed line is the δ = 0° reference. Scroll to deflect the flap between −35° and +35°.',
    gallery: [
      {
        src: '/images/research/tailplane-oilflow-aoa14.jpg',
        alt: 'Wind-tunnel surface oil-flow visualization on the swept tailplane at alpha 14 degrees and delta 34 degrees',
        caption: 'Wind-tunnel surface oil-flow visualization on the swept tailplane at α = 14°, δ = 34°, the measured deflection closest to maximum lift; the streaks over the control surface mark the onset of separation (AIAA Journal, 2026).',
      },
      {
        src: '/images/research/tailplane-coefficients.webp',
        alt: 'Lift, drag and pitching-moment coefficients against incidence for control deflections from 0 to 35 degrees, comparing wind tunnel, RANS and DUST lifting-line results',
        caption: 'Lift, drag and pitching-moment coefficients against incidence for δ = 0°, 10°, 20°, 30° and 34°/35°, comparing wind-tunnel measurements with 3D RANS and DUST lifting-line predictions (AIAA Journal, 2026).',
      },
      {
        src: '/images/research/tailplane-refplan-cl.webp',
        alt: 'RANS suction-side lift-coefficient density with skin-friction lines on the reference swept tailplane at alpha -12 degrees and delta 20 degrees',
        caption: 'RANS suction-side lift-coefficient density and skin-friction lines on the reference swept tailplane at α = −12°, δ = 20°, with a labelled C_L scale from −1.00 to 1.00 (AIAA Journal, 2026).',
      },
    ],
    sources: [
      { label: 'AIAA Journal (2026) · DOI 10.2514/1.J066373', href: 'https://doi.org/10.2514/1.J066373' },
      { label: 'Multi-fidelity tailplane repository', href: 'https://github.com/rois1995/multi-fidelity-swept-tailplane' },
    ],
    relatedPublications: [
      'Multifidelity Numerical–Experimental Database for Tailplane Aerodynamics (AIAA Journal, 2026)',
      'Bayesian calibration of a low order aerodynamic model for the design of unconventional tail empennages (AIAA AVIATION 2023)',
      'Multi-fidelity assessment of the aerodynamic performances of unconventional aircraft tail configurations (AIAA AVIATION 2022)',
    ],
  },
  {
    slug: 'high-lift-prediction',
    title: 'High-lift prediction & CFD verification',
    short: 'SU2 fixed-grid RANS predictions for the 5th AIAA High Lift Prediction Workshop and the HiFi-CFD 2024 code-verification benchmark.',
    category: 'High-Lift CFD',
    tags: ['SU2', 'HLPW-5', 'HiFi-CFD', 'SA-NEG-QCR2000-R'],
    period: 'Published · 2025–2026',
    introduction:
      'Predicting maximum lift (C_L,max), near-stall convergence, and configuration-change trends on high-lift aircraft remains one of the toughest challenges in applied RANS CFD. This work evaluates the open-source SU2 vertex-based median-dual finite-volume solver within both the Fifth AIAA High Lift Prediction Workshop (HLPW-5, Fixed-Grid RANS TFG) and the 2024 High-Fidelity CFD Verification Workshop (HiFi-CFD), isolating numerical discretisation effects from turbulence-model behaviour.',
    scope: [
      'Fixed-grid RANS simulations of high-lift configurations across mesh-refinement families to quantify grid sensitivity near C_L,max and post-stall.',
      'Code-verification benchmark on the SA-NEG-QCR2000-R turbulence model (Spalart–Allmaras with negative ν̃ continuation, Quadratic Constitutive Relation, and rotation corrections) for HiFi-CFD 2024.',
      'Cross-solver comparison of SU2 against experimental wind-tunnel data and other state-of-the-art CFD codes on shared verification and high-lift test cases.',
    ],
    contribution: [
      'Preparation, execution, and post-processing of the SU2 workshop submissions for HLPW-5 and HiFi-CFD 2024.',
      'Verification of turbulence-model implementation consistency (SA-NEG-QCR2000-R) and assessment of solver convergence near separated, near-stall conditions.',
      'Lead authorship of the AIAA SciTech 2025 paper and follow-up Journal of Aircraft manuscript.',
    ],
    takeaway:
      'Pairing formal code verification (HiFi-CFD) with complex high-lift validation (HLPW-5) exposes which discrepancies stem from solver numerics versus physical turbulence modelling—strengthening SU2 reliability on large industrial-grade meshes.',
    imageTopic: 'Interactive 30P30N multi-element high-lift airfoil solved via coupled lumped-vortex method',
    imageCode: '02 · HIGH-LIFT',
    imageCaption: 'The 30P30N three-element airfoil in a coupled lumped-vortex solution. Scroll to change incidence; the slat and flap wakes follow the potential flow.',
    gallery: [
      {
        src: '/images/research/hlpw5-flow-1.webp',
        alt: 'SU2 high-lift flow-field solution from the Fifth AIAA High Lift Prediction Workshop',
        caption: 'SU2 RANS flow-field solution for the HLPW-5 high-lift benchmark, illustrating aerodynamic loading and multi-element flow interaction.',
      },
      {
        src: '/images/research/hlpw5-flow-2.webp',
        alt: 'SU2 surface-flow topology and near-stall separation patterns for HLPW-5',
        caption: 'Surface-flow topology and near-stall separation structures computed with SU2 under the SA-NEG-QCR2000-R formulation.',
      },
      {
        src: '/images/research/hlpw5-tc21-coefficients.webp',
        alt: 'Lift, drag and pitching-moment coefficients against angle of attack for test case 2.1 (CRM-HL-WBHV), comparing SU2 grid levels with other workshop participants',
        caption: 'Test case 2.1 (CRM-HL-WBHV): C_L, C_D and C_M against angle of attack from the three SU2 grid levels (R005.1 coarse to fine, R005.2 coarse to fine) compared with the other HLPW-5 participants (AIAA SciTech 2025, Fig. 11).',
      },
      {
        src: '/images/research/hlpw5-flow-4.webp',
        alt: 'SU2 numerical visualization for the HLPW-5 and HiFi-CFD verification study',
        caption: 'Numerical flow visualization from the combined HLPW-5 and HiFi-CFD 2024 verification study using SU2.',
      },
    ],
    sources: [
      { label: 'AIAA SciTech 2025 · Paper 0276', href: 'https://doi.org/10.2514/6.2025-0276' },
      { label: 'SU2 open-source repository', href: 'https://github.com/su2code/SU2' },
    ],
    relatedPublications: [
      'SU2 Results for the Fifth High Lift Prediction Workshop (AIAA SciTech 2025)',
    ],
  },
  {
    slug: 'aircraft-icing',
    title: 'Aircraft & wind-turbine icing and shedding',
    short: 'Multi-step 3D front-tracking ice accretion in PoliMIce and a coupled aerodynamic–structural model for ice shedding on rotorcraft and wind-turbine blades.',
    category: 'Multiphysics',
    tags: ['Icing', 'Ice Shedding', 'Front-Tracking', 'NREL 5 MW'],
    period: 'Published · 2021–2025',
    introduction:
      'In-flight and cold-climate icing degrades aerodynamic performance while accumulating ice mass on rotating blades. On rotorcraft and wind turbines, growing centrifugal loads eventually overcome ice–blade adhesion and internal ice cohesion, shedding hazardous fragments and inducing aeroelastic imbalance. This research combines mass-conservative 3D level-set front-tracking for multi-step ice accretion with an iterative aerodynamic–structural shedding framework.',
    scope: [
      '3D mass-conservative level-set front-tracking for multi-step ice accretion on complex aerospace geometries within the PoliMIce toolkit (Journal of Aircraft, 2025).',
      'Quasi-3D multi-step ice shedding analysis on the NREL 5 MW reference wind turbine (SAE Technical Paper, 2023), slicing accreted ice along blade-normal planes into structural chunks.',
      'Preliminary modelling of electro-thermal Ice Protection Systems (IPS) that reduce the adhesive contact surface to promote controlled, lower-mass shedding.',
    ],
    contribution: [
      'Development and verification of the iterative ice-cutting and adhesive/cohesive failure algorithm for rotating blades.',
      'Co-development of geometric and numerical workflows for 3D multi-step front-tracking ice accretion and shedding.',
      'Lead and co-authorship of papers in Journal of Aircraft, Journal of Computational and Applied Mathematics, and SAE Technical Papers.',
    ],
    takeaway:
      'Coupling accurate multi-step ice-shape evolution with iterative structural fracture modelling provides a robust, computationally tractable tool for safety assessment and future optimization of de-icing systems on both aircraft and wind turbines.',
    imageTopic: 'Multi-step leading-edge ice accretion fronts and coupled ice shedding',
    imageCode: '03 · ICING',
    imageCaption: 'Ice growing on a blade leading edge; scroll forward to shed the fragment, which leaves along a free-flight trajectory.',
    gallery: [
      {
        src: '/images/research/icing-sae-fig1.webp',
        alt: 'Multi-physics ice shedding simulation setup on the NREL 5 MW reference wind turbine blade',
        caption: 'Quasi-3D multi-step ice accretion and blade-chunk segmentation setup for the NREL 5 MW reference wind-turbine shedding study (SAE Technical Paper, 2023).',
      },
      {
        src: '/images/research/icing-sae-fig3.webp',
        alt: 'Post-shedding wind-turbine ice distribution showing detached and retained regions',
        caption: 'Wind-turbine ice shedding solution illustrating regions of zero adhesive force after iterative cutting and residual ice retained on the blade (SAE Technical Paper, 2023).',
      },
      {
        src: '/images/research/icing-sae-iceshapes.png',
        alt: 'Non-dimensional ice shapes accreted on blade sections A to E compared with reference airfoil profiles',
        caption: 'Non-dimensional ice shapes obtained on blade sections A–E compared with the NACA 64₃-618 and DU reference profiles (SAE Technical Paper, 2023, Fig. 8).',
      },
    ],
    sources: [
      { label: 'Journal of Aircraft (2025) · DOI 10.2514/1.C037933', href: 'https://doi.org/10.2514/1.C037933' },
      { label: 'All icing publications', href: '/publications/' },
    ],
    relatedPublications: [
      'Three-Dimensional Front-Tracking Technique for Multistep Simulations of Aircraft Icing (Journal of Aircraft, 2025)',
      'Multi-Physics Simulations of Ice Shedding from Wind Turbines (SAE Technical Paper, 2023)',
      'A Novel Method for Robust and Efficient Prediction of Ice Shedding from Rotorcraft Blades (JCAM, 2021)',
    ],
  },
  {
    slug: 'turbulence-transition',
    title: 'Turbulence & laminar–turbulent transition',
    short: 'The Langtry–Menter γ–Reθ transition model implemented in SU2 with Spalart–Allmaras and SST couplings, validated on flat plates, the Eppler E387 airfoil and 3D swept wings.',
    category: 'Numerical Modelling',
    tags: ['γ–Reθ', 'SA & SST', 'Crossflow', 'SU2'],
    period: 'Published · 2023–2026',
    introduction:
      'Accurate laminar–turbulent transition modelling is essential for predicting drag, laminar separation bubbles (LSBs), and 3D crossflow-induced transition. This work implements and validates the two-equation correlation-based Langtry–Menter (LM) γ–Reθ transition model inside the open-source SU2 solver, coupling the intermittency (γ) and momentum-thickness Reynolds number (Rẽθt) transport equations with both Spalart–Allmaras (SA) and Menter SST turbulence closures—including stationary crossflow (CF) extensions.',
    scope: [
      'Zero-pressure-gradient (ZPG) flat-plate validation spanning natural transition (Schubauer & Klebanoff) and bypass transition (ERCOFTAC T3 series), benchmarked against the Bas–Cakmakcioglu (BC) model.',
      '2D Eppler E387 airfoil analysis capturing Laminar Separation Bubbles (LSBs) via surface skin-friction (c_f) and pressure (−c_p) distributions across multiple angles of attack.',
      '3D crossflow-dominated transition validation on the DFVLR/DLR Prolate Spheroid and the TU Braunschweig Sickle Wing, plus SA robustness and scalar-convection improvements in SU2 (PRs #1810, #2014, #2352, #2956, #2957).',
    ],
    contribution: [
      'Full source-code implementation of the γ–Reθ transport equations, SA/SST transition couplings, and crossflow correlations in SU2 (PR #1810).',
      'Systematic mesh-convergence and validation campaign across 2D flat-plate, Eppler E387 LSB, and 3D Prolate Spheroid / Sickle Wing benchmarks.',
      'Lead authorship of the AIAA SciTech 2023 paper and multiple merged turbulence/transition pull requests in SU2.',
    ],
    takeaway:
      'Providing a verified γ–Reθ implementation coupled to both SA and SST—with 3D crossflow capability—directly inside SU2 enables reproducible transition-sensitive CFD studies from canonical airfoils to complex 3D swept wings.',
    imageTopic: 'Laminar-to-turbulent boundary-layer velocity profiles and γ–Reθ transition ramp',
    imageCode: '04 · TRANSITION',
    imageCaption: 'Boundary-layer growth along a flat plate and the intermittency curve γ(x) drawn from the leading edge. Scroll to move the transition front toward x_tr/L = 0.50.',
    gallery: [
      {
        src: '/images/research/transition-e387-polar-v2.svg',
        alt: '2D Eppler E387 drag polar (CL vs CD) comparing SU2 transition models with L2Roe scheme',
        caption: '2D Eppler E387 drag polar (C_L–C_D, L2Roe scheme) comparing SU2 Langtry–Menter γ–Reθ (SA and SST) and Bas–Cakmakcioglu transition models against fully turbulent simulations and experimental data (AIAA SciTech 2023).',
      },
      {
        src: '/images/research/transition-sph_154.webp',
        alt: '3D Prolate Spheroid skin-friction and crossflow transition visualization computed with SU2',
        caption: 'Skin-friction coefficient distribution on the 3D DFVLR/DLR Prolate Spheroid (Ultra-Fine mesh) computed with SU2 γ–Reθ + crossflow extensions (AIAA SciTech 2023, Fig. 11).',
      },
      {
        src: '/images/research/transition-sickle-cf-caseC.webp',
        alt: 'Sickle-wing skin-friction coefficient distribution for Case C computed with the SU2 SA-LM2015 transition model, with markers along the experimental transition line',
        caption: 'Sickle-wing skin-friction coefficient distribution for Case C from the SA-LM2015 model, with markers along the experimental transition line; the left half is the lower surface and the right half the upper surface (AIAA SciTech 2023, Fig. 19a).',
      },
    ],
    sources: [
      { label: 'SU2 transition PR #1810', href: 'https://github.com/su2code/SU2/pull/1810' },
      { label: 'SU2_Transition repository', href: 'https://github.com/rois1995/SU2_Transition' },
    ],
    relatedPublications: [
      'Implementation of Gamma–ReTheta Transition Model within SU2: Model Validation and Verification (AIAA SciTech 2023)',
    ],
  },
  {
    slug: 'compressibility-effects',
    hidden: true,
    title: 'Compressibility corrections in high-speed RANS',
    short: 'Assessment of turbulence compressibility corrections and innovative RANS simulation technologies on the DLR LK6E2 airframe within NATO AVT-390.',
    category: 'High-Speed Aerodynamics',
    tags: ['RANS', 'Compressibility', 'DLR LK6E2', 'NATO AVT-390'],
    period: 'Published · 2024–2026',
    introduction:
      'In transonic and high-speed aerodynamic regimes, shock–boundary-layer interactions and high turbulent Mach numbers expose the limits of standard incompressible eddy-viscosity closures. Carried out in the context of the NATO AVT-390 research task group, this study evaluates how compressibility corrections and numerical modelling choices impact RANS predictions on the DLR LK6E2 airframe.',
    scope: [
      '3D RANS investigation of the DLR LK6E2 airframe across high-speed flight conditions documented within NATO AVT-390.',
      'Quantitative assessment of turbulence compressibility corrections on shock location, boundary-layer separation, and integrated aerodynamic forces and moments.',
      'Cross-comparison with public NATO AVT-390 benchmark datasets and multi-solver findings.',
    ],
    contribution: [
      'End-to-end RANS simulation campaigns and sensitivity analysis of compressibility corrections on the DLR LK6E2 configuration.',
      'Sole authorship of the AIAA AVIATION 2026 paper on compressibility corrections and lead authorship of the AIAA AVIATION 2024 AVT-390 outlook paper.',
    ],
    takeaway:
      'Understanding where compressibility corrections improve—or distort—shock-induced separation and aerodynamic loads is critical for deploying RANS models reliably in high-speed aircraft design.',
    imageTopic: 'Transonic compressibility effects, supersonic pocket (M > 1), and shock-wave boundary-layer interaction',
    imageCode: '05 · COMPRESSIBILITY',
    imageCaption: 'Schematic illustration of transonic compressibility effects, local supersonic pocket (M > 1), and shock-wave boundary-layer interaction.',
    sources: [
      { label: 'AIAA AVIATION 2026 · DOI 10.2514/6.2026-4727', href: 'https://doi.org/10.2514/6.2026-4727' },
      { label: 'AIAA AVIATION 2024 · DOI 10.2514/6.2024-4241', href: 'https://doi.org/10.2514/6.2024-4241' },
    ],
    relatedPublications: [
      'The Influence of Compressibility Corrections on RANS Computations on the DLR LK6E2 Airframe (AIAA AVIATION 2026)',
      'AVT-390: Outlook on Innovative Simulation Technologies Arising From Analyses of the DLR LK6E2 Airframe (AIAA AVIATION 2024)',
    ],
  },
];

export const visibleProjects: Project[] = projects.filter((p) => !p.hidden);
