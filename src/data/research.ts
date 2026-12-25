export interface ResearchFigure {
  src: string;
  alt: string;
  /** Caption; may contain inline HTML such as <i> and <sub>. */
  caption: string;
  /** 'cover' fills a 16:10 frame (photos); the default shows the whole figure. */
  fit?: 'cover';
}

/**
 * One block of a project page, in reading order.
 * h: section heading · p: paragraph (inline HTML allowed) · fig: published figure ·
 * model: the interactive sketch for this project.
 */
export type StoryBlock =
  | { h: string; id: string }
  | { p: string }
  | { fig: ResearchFigure }
  | { model: true };

export interface Project {
  slug: string;
  hidden?: boolean;
  title: string;
  /** Two sentences: the question and what was done. Shown on cards and under the page title. */
  short: string;
  category: string;
  tags: string[];
  period: string;
  /** A real result or photograph: opens the project page and illustrates its card. */
  lead?: ResearchFigure;
  story: StoryBlock[];
  modelCaption: string;
  sources: { label: string; href: string }[];
  relatedPublications: string[];
}

export const projects: Project[] = [
  {
    slug: 'tailplane-aerodynamics',
    title: 'Multifidelity tailplane aerodynamics',
    short: 'How far can you trust a fast model once the control surface of a tail is pushed hard? We studied swept tails in the wind tunnel, with RANS and with a lifting-line code to find out.',
    category: 'Aerodynamics',
    tags: ['RANS', 'Lifting-Line', 'Wind Tunnel', 'MONNALISA'],
    period: 'Published · 2022–2026',
    lead: {
      src: '/images/research/tailplane-oilflow-aoa14.jpg',
      alt: 'Swept tailplane model coated in red oil in the wind tunnel, with streaks that trace the flow over its surface',
      caption: 'A swept tailplane in the wind tunnel at Politecnico di Milano, painted with oil to make the flow visible (<i>α</i> = 14°, <i>δ</i> = 34°). Where the streaks curl and pool, the air no longer follows the surface.',
      fit: 'cover',
    },
    story: [
      { h: 'Why tails are difficult', id: 'why' },
      { p: 'The tail is a small wing with a demanding job. It keeps the aircraft stable, trims it and gives the pilot control, so it has to keep working with its control surface deflected a long way, when part of the flow may already have separated. For conventional tails, designers can lean on decades of experience. For the unconventional ones now being considered to cut emissions, there is much less to go on.' },
      { p: 'Early in a design, nobody can afford a wind-tunnel test for every candidate shape. Fast models fill the gap, but they are built for air that stays attached. The MONNALISA project, funded by Clean Sky 2, set out to learn where they stop being reliable. Its result is an open-access database of swept tails that covers different planforms, sweep and dihedral angles, incidences and control deflections.' },
      { h: 'Three views of the same tail', id: 'three-views' },
      { p: 'We looked at the problem with three tools that see different things. The wind tunnel gives the real loads, but only a partial picture of the flow that causes them. RANS simulations give the whole flow field, at a much higher cost and with a turbulence model in the loop. The lifting-line code, DUST, treats the tail as a row of two-dimensional sections and answers quickly, which is what a designer needs.' },
      { model: true },
      { p: 'Deflecting the control surface adds camber, so the whole lift curve moves up or down. While the flow stays attached that is nearly all that happens, and the three tools tell the same story.' },
      { h: 'Where they part ways', id: 'part-ways' },
      { p: 'Push the deflection further and the air leaves the control surface while the fixed part of the tail is still working normally. From there, extra deflection buys less extra lift, and the load moves around the span. This happens before the tail as a whole has stalled, which is why it is easy to miss.' },
      { fig: {
        src: '/images/research/tailplane-coefficients.webp',
        alt: 'Lift, drag and pitching-moment coefficients against incidence for five control deflections, comparing wind tunnel, RANS and DUST lifting-line results',
        caption: 'Lift, drag and pitching moment against incidence, with the control deflection increasing from left to right. The lifting line (dashed) stays close in lift at small deflections, but drifts away in pitching moment (bottom row).',
      } },
      { p: 'The pitching moment gives the problem away first. Two methods can agree on how much lift there is and still disagree on where it acts, and for a tail the second question matters just as much. The lifting line has no way to represent flow that moves sideways from one section to the next. RANS follows the measured moment much more closely, although it tends to stall more suddenly than the real model.' },
      { fig: {
        src: '/images/research/tailplane-refplan-cl.webp',
        alt: 'RANS solution on the swept tailplane: local lift contribution in colour with skin-friction lines and arrows',
        caption: 'What the balance cannot show: a RANS solution coloured by how much each patch of surface contributes to lift, with lines tracing the flow at the wall (<i>α</i> = −12°, <i>δ</i> = 20°).',
      } },
      { h: 'My Contribution', id: 'my-contribution' },
      { p: 'I set up and ran the 3D RANS campaign and analysed the flow over the surface. I also split the computed loads between the fixed part and the control surface, so that a kink in the measured lift curve could be traced back to the region that caused it.' },
      { p: 'The practical outcome is a clearer idea of which tool to use when: the fast model for attached flow, and RANS or the tunnel once large deflections come into play. The journal paper has the full parameter space and the details of each method.' },
    ],
    modelCaption: 'Interactive sketch: scroll to deflect the control surface and watch the lift curve shift. The curves are illustrative; the measured ones are in the next figure.',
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
    short: 'Close to stall, good solvers can give different answers for the same aircraft. We took SU2 through two international workshops to see where it stands and what drives the differences.',
    category: 'High-Lift CFD',
    tags: ['SU2', 'HLPW-5', 'HiFi-CFD', 'SA-NEG-QCR2000-R'],
    period: 'Published · 2025–2026',
    lead: {
      src: '/images/research/hlpw5-flow-1.webp',
      alt: 'Skin-friction contours on a transport-aircraft wing in four panels, with black regions of separated flow growing at higher incidence',
      caption: 'Skin friction on a high-lift wing computed with SU2, with slats only (Case 2.2) and with slats and flaps (Case 2.3). The yellow lines mark where skin friction drops to zero: inside them, in black, the flow has separated. The two panels on the right are at higher incidence.',
    },
    story: [
      { h: 'The last few degrees before stall', id: 'before-stall' },
      { p: 'To land slowly, an aircraft opens its wing: slats come out at the front and flaps at the back, and the wing carries far more lift than in cruise. How much more, and at what angle it gives up, sets the approach speed. It is also one of the hardest things to compute. The gaps, brackets and wakes all interact, and near maximum lift a small numerical error can decide whether a region of flow stays attached.' },
      { model: true },
      { p: 'The AIAA High Lift Prediction Workshop exists for this reason. Many groups run the same aircraft on shared grids and compare results openly. We joined the fifth edition with the open-source solver SU2, in the group working with RANS on fixed grids.' },
      { h: 'First, check the equations', id: 'equations' },
      { p: 'When two codes disagree, the physics may not be to blame: they may simply not be solving the same equations. So we began with a companion exercise, the 2024 High-Fidelity CFD Verification Workshop, where everyone implements one precisely defined turbulence model and refines the grid until the answer settles.' },
      { p: 'On a simple Joukowski airfoil, SU2 converged to the expected total drag. Splitting that drag into pressure and friction was less reassuring, because each part kept a small offset that finer grids did not remove. The total alone would have hidden it.' },
      { h: 'Where you start from matters', id: 'starting-point' },
      { p: 'The most useful lesson came from the wing-body case. The usual way to save time is to start each fine-grid run from the solution on the coarser grid. But a coarse grid can predict stall where there should be none, and the finer run inherits that separated flow and struggles to get rid of it.' },
      { p: 'Starting instead from a simplified, first-order solution on the same grid avoids carrying the mistake forward. This “warm start” made convergence more reliable and brought the loads much closer to those of the other participants, with no change to the turbulence model.' },
      { h: 'Then, the aircraft', id: 'aircraft' },
      { p: 'With the tail and fairings added, SU2 falls in line with the other solvers for most of the lift curve. Near stall the group spreads out, and there is no common answer for the stall angle or the maximum lift. That spread is a result in itself: it shows how much of a stall prediction still depends on the solver.' },
      { fig: {
        src: '/images/research/hlpw5-tc21-coefficients.webp',
        alt: 'Lift, drag and pitching-moment coefficients against angle of attack for the CRM-HL-WBHV model, comparing SU2 grid levels with other workshop participants',
        caption: 'The aircraft without slats or flaps (test case 2.1). SU2 results on three grids and with two numerical schemes, against the other participants in grey. The curves run together at first and fan out near stall (AIAA SciTech 2025).',
      } },
      { fig: {
        src: '/images/research/hlpw5-flow-2.webp',
        alt: 'Pressure-coefficient contours on the same four wing solutions, with strong suction along the leading edge',
        caption: 'Pressure on the same four wings as in Fig. 1. With the flaps out, suction (blue and green) covers more of the wing, which is where the extra lift comes from.',
      } },
      { h: 'My Contribution', id: 'my-contribution' },
      { p: 'I prepared, ran and post-processed the SU2 submissions to both workshops, and I am the lead author of the AIAA SciTech 2025 paper. The paper has the grids, the numerical settings and the comparison case by case.' },
    ],
    modelCaption: 'Interactive sketch: the three-element 30P30N airfoil in a simple vortex model. Scroll to change incidence and see how slat, main wing and flap share the flow. A model like this cannot stall; predicting when the real wing does is the hard part.',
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
    short: 'Ice on a spinning blade grows until something gives. We built a method that predicts where it breaks and how much of it leaves at once.',
    category: 'Multiphysics',
    tags: ['Icing', 'Ice Shedding', 'Front-Tracking', 'NREL 5 MW'],
    period: 'Published · 2021–2025',
    lead: {
      src: '/images/research/icing-sae-iceshapes.png',
      alt: 'Computed ice shapes on the leading edge of five wind-turbine blade sections, with the largest horn on the section nearest the tip',
      caption: 'Ice on five sections of a wind-turbine blade after three hours of icing, from A near the tip to E at mid-span, drawn relative to the chord. Towards the tip the blade is thinner and faster, and the ice grows into a long horn (SAE Technical Paper, 2023).',
    },
    story: [
      { h: 'Growing the ice', id: 'growing' },
      { p: 'Ice changes the shape of a wing, and the new shape changes where the next droplets land. A simulation that ignores this loop drifts away from reality as the ice builds up, so we compute it in steps: solve the air flow, follow the droplets, freeze a thin layer, rebuild the grid and start again.' },
      { p: 'Rebuilding the grid is where three-dimensional simulations tend to break. Ice grows horns and hollows, fronts run into each other, and a mesh that is simply stretched to follow them ends up tangled. In PoliMIce, the icing toolkit developed at Politecnico di Milano, we describe the ice surface implicitly and generate a clean mesh around it at every step. The approach was tested on a stabiliser with a deflected elevator and on a swept wing, where the shapes could be compared with measured ones.' },
      { h: 'Deciding when it lets go', id: 'letting-go' },
      { p: 'On a rotor there is a second question: when does the ice come off? It is a tug of war. Rotation pulls the ice outwards, while two forces hold it back: its grip on the blade, and the strength of the ice itself. Shedding happens when the pull beats both at the same point along the span.' },
      { model: true },
      { p: 'The method looks for that point by slicing. It starts at the tip and moves inwards, adding up the forces on everything outboard of each cut. When a slice is able to break away, the search zooms in on it and cuts again, until the location is known to the millimetre.' },
      { fig: {
        src: '/images/research/icing-sae-fig3.webp',
        alt: 'Diagram of a rotating blade with its ice layer divided into a retained part, a finely sliced part and an outer part',
        caption: 'The search in one picture. The purple ice near the tip has been checked, the green ice stays on the blade, and the blue part in between is sliced again to find the exact break (SAE Technical Paper, 2023).',
      } },
      { p: 'We first built it for helicopter blades, where predicted shedding times and positions compared fairly well with rotor experiments, and then extended it to ice of any shape.' },
      { fig: {
        src: '/images/research/icing-sae-fig1.webp',
        alt: 'Three-dimensional mesh of an ice layer, with the inner face marked as adhesion elements and the cut face as cohesion elements',
        caption: 'A block of ice as the method sees it. The green inner face grips the blade, the blue cut face is where the ice has to crack, and the volume gives the mass being pulled outwards (SAE Technical Paper, 2023).',
      } },
      { h: 'Three hours of ice on a wind turbine', id: 'wind-turbine' },
      { p: 'We then applied it to a blade of the NREL 5 MW reference turbine after a three-hour icing event at −10 °C. The simulation puts 26.5 kg of ice on the blade, and none of it falls off by itself, because its grip on the surface is far stronger than the pull of rotation.' },
      { p: 'So we imitated a heating system, releasing the ice from the blade one strip at a time from the tip inwards. The ice leaves in two events, first about 14.4 kg and then 8.8 kg, and the remaining 3.3 kg only goes if the rest of the blade is heated too. Numbers like these help to decide how much of a blade is worth heating. They come with a caveat: measured values of ice adhesion vary widely, and the result depends on the one you choose.' },
      { h: 'My Contribution', id: 'my-contribution' },
      { p: 'I developed and verified the shedding algorithm, and I am the lead author of the rotorcraft and wind-turbine papers on it. I also worked with colleagues on the three-dimensional ice-growth technique. The papers cover the force model, the verification cases and the choice of ice properties.' },
    ],
    modelCaption: 'Interactive sketch: ice builds up on a leading edge. Scroll forward and a fragment breaks away and flies off.',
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
    short: 'Most RANS simulations assume the flow near the wall is turbulent from the very start. We gave SU2 a model that works out where it really becomes turbulent, and tested it from flat plates to swept wings.',
    category: 'Numerical Modelling',
    tags: ['γ–Reθ', 'SA & SST', 'Crossflow', 'SU2'],
    period: 'Published · 2023–2026',
    lead: {
      src: '/images/research/transition-sickle-cf-caseC.webp',
      alt: 'Skin friction on a sickle-shaped wing, blue where the flow is laminar and red where it turns turbulent, with white dots along the measured transition line',
      caption: 'Skin friction on the Sickle Wing computed with SU2 (lower surface on the left, upper surface on the right). The jump from blue to red is where the model says the flow turns turbulent; the white dots are where the experiment saw it (AIAA SciTech 2023).',
    },
    story: [
      { h: 'Why the switch matters', id: 'why' },
      { p: 'Air usually meets a wing in smooth, orderly layers and becomes turbulent somewhere further back. Before the switch, friction is low, but the flow separates easily. After it, friction rises and the flow clings to the surface better. Drag, stall and the small bubbles of separated flow found on low-speed airfoils all depend on where that switch happens.' },
      { p: 'A standard RANS simulation skips the question and treats the flow as turbulent everywhere. On a large wing that is often good enough. On a small or carefully shaped one, it can miss the physics that matters.' },
      { h: 'How the model decides', id: 'model' },
      { p: 'The Langtry–Menter model adds two quantities to the simulation. One, the intermittency <i>γ</i>, works like a dimmer: zero where the flow is laminar, one where it is fully turbulent. The other carries the threshold at which transition should begin, based on how disturbed the incoming air is. Both are computed from information available locally in each cell, which suits a parallel, unstructured solver such as SU2.' },
      { model: true },
      { p: 'I connected the model to the two turbulence closures most used in SU2, Spalart–Allmaras and SST, and then worked through test cases of increasing difficulty.' },
      { h: 'From a flat plate to an airfoil', id: 'airfoil' },
      { p: 'On flat plates the model finds the start of transition well in most conditions. It also showed a weakness: with Spalart–Allmaras and very disturbed incoming air, the flow gets stuck halfway and never becomes fully turbulent. That is useful to know before choosing a combination.' },
      { p: 'The Eppler E387 airfoil is a better test of why this matters. At low Reynolds number the flow separates while still laminar, turns turbulent and reattaches, leaving a bubble on the surface. A fully turbulent simulation does not see the bubble at all. With the transition model it appears, and the predicted lift follows the experiment even past stall. Drag improves too, although it is still too high at large angles.' },
      { fig: {
        src: '/images/research/transition-e387-polar-v2.svg',
        alt: 'Lift against drag for the Eppler E387 airfoil, comparing transition models, fully turbulent simulations and experiment',
        caption: 'Lift against drag for the Eppler E387. The simulations with a transition model sit closer to the experiment than the fully turbulent ones (AIAA SciTech 2023).',
      } },
      { h: 'Swept wings, a different route', id: 'swept' },
      { p: 'Sweep brings in another mechanism. Air drifts sideways inside the boundary layer, and that crossflow can trigger turbulence much earlier. The original model knows nothing about it and places transition too far back. An extension that accounts for crossflow and surface roughness brings the prediction closer to the measurements.' },
      { fig: {
        src: '/images/research/transition-spheroid-aoa15.webp',
        alt: 'Four maps of skin friction over an inclined spheroid, without and with the crossflow extension, each with circles along the measured transition line',
        caption: 'Skin friction over an inclined spheroid, unrolled onto a flat map (<i>α</i> = 15°). Black circles mark the measured transition line. Top: original model. Bottom: with the crossflow extension, the turbulent region (green and yellow) moves towards the line (AIAA SciTech 2023).',
      } },
      { p: 'It is not a complete success. On the underside of the spheroid the experiment is turbulent where the simulation stays laminar, possibly because the surface roughness had to be assumed. On the Sickle Wing, whose sweep increases in steps along the span, the agreement is good over most of the surface.' },
      { h: 'My Contribution', id: 'my-contribution' },
      { p: 'I wrote the implementation in SU2, including the couplings with both turbulence models and the crossflow extension, ran the validation campaign and am the lead author of the AIAA SciTech 2023 paper. The code is part of SU2, so anyone can use it, and I have kept working on its turbulence models since. The paper has the equations, the grids and every test case.' },
    ],
    modelCaption: 'Interactive sketch: a boundary layer growing along a flat plate, with the intermittency <i>γ</i> above it. Scroll to move the point where the flow becomes turbulent.',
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
    modelCaption: 'Schematic illustration of transonic compressibility effects, local supersonic pocket (M > 1), and shock-wave boundary-layer interaction.',
    story: [
      { p: 'In transonic and high-speed aerodynamic regimes, shock–boundary-layer interactions and high turbulent Mach numbers expose the limits of standard incompressible eddy-viscosity closures. Carried out in the context of the NATO AVT-390 research task group, this study evaluates how compressibility corrections and numerical modelling choices impact RANS predictions on the DLR LK6E2 airframe.' },
      { p: '3D RANS investigation of the DLR LK6E2 airframe across high-speed flight conditions documented within NATO AVT-390.' },
      { p: 'Quantitative assessment of turbulence compressibility corrections on shock location, boundary-layer separation, and integrated aerodynamic forces and moments.' },
      { p: 'Cross-comparison with public NATO AVT-390 benchmark datasets and multi-solver findings.' },
      { p: 'End-to-end RANS simulation campaigns and sensitivity analysis of compressibility corrections on the DLR LK6E2 configuration.' },
      { p: 'Sole authorship of the AIAA AVIATION 2026 paper on compressibility corrections and lead authorship of the AIAA AVIATION 2024 AVT-390 outlook paper.' },
      { p: 'Understanding where compressibility corrections improve—or distort—shock-induced separation and aerodynamic loads is critical for deploying RANS models reliably in high-speed aircraft design.' },
      { model: true },
    ],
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
