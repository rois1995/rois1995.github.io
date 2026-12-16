import openalexData from './publications.openalex.json';

export type PublicationType = 'Journal' | 'Conference' | 'Technical report' | 'Book chapter';

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi?: string;
  citations?: number;
  openAlexId?: string;
}

export interface ConferenceTalk {
  year: number;
  event: string;
  title: string;
  role: 'Conference Presentation' | 'Workshop Contribution' | 'Invited Seminar';
  topic: string;
  location?: string;
}

export interface PublicationsMeta {
  syncedAt: string;
  authorId: string;
  orcid: string;
  citedByCount: number;
  worksCount: number;
}

const curatedPublications: Publication[] = [
  {title:'Multifidelity Numerical–Experimental Database for Tailplane Aerodynamics',authors:'A. Rausa, G. Gori, A. Zanotti, G. Gibertini, A. Guardone, F. Auteri',venue:'AIAA Journal · 64(9), 5292–5303',year:2026,type:'Journal',doi:'10.2514/1.J066373'},
  {title:'The Influence of Compressibility Corrections on RANS Computations on the DLR LK6E2 Airframe',authors:'A. Rausa',venue:'AIAA AVIATION 2026 Forum · Paper 4727',year:2026,type:'Conference',doi:'10.2514/6.2026-4727'},
  {title:'SU2 Results for the Fifth High Lift Prediction Workshop',authors:'A. Rausa, A. Guardone, N. Beishuizen',venue:'AIAA SciTech 2025 Forum · Paper 0276',year:2025,type:'Conference',doi:'10.2514/6.2025-0276'},
  {title:'Three-Dimensional Front-Tracking Technique for Multistep Simulations of Aircraft Icing',authors:'A. Donizetti, T. Bellosta, A. Rausa, B. Re, A. Guardone',venue:'Journal of Aircraft · 62(2), 328–340',year:2025,type:'Journal',doi:'10.2514/1.C037933'},
  {title:'AVT-390: Outlook on Innovative Simulation Technologies Arising From Analyses of the DLR LK6E2 Airframe',authors:'A. Rausa, A. Guardone',venue:'AIAA AVIATION 2024 Forum · Paper 4241',year:2024,type:'Conference',doi:'10.2514/6.2024-4241'},
  {title:'Level-set mass-conservative front-tracking technique for multistep simulations of in-flight ice accretion',authors:'A. Donizetti, T. Bellosta, A. Rausa, B. Re, A. Guardone',venue:'Journal of Aircraft',year:2023,type:'Journal'},
  {title:'Implementation of Gamma–ReTheta Transition Model within SU2: Model Validation and Verification',authors:'A. Rausa, A. Guardone, F. Auteri',venue:'AIAA SciTech 2023 Forum · Paper 1570',year:2023,type:'Conference'},
  {title:'Multi-step ice accretion on complex three-dimensional geometries',authors:'A. Donizetti, T. Bellosta, M. Gallia, A. Rausa, A. Guardone',venue:'Materials Research Proceedings · 37, 184–188',year:2023,type:'Conference'},
  {title:'Multi-Physics Simulations of Ice Shedding from Wind Turbines',authors:'A. Rausa, F. Caccia, A. Guardone',venue:'SAE Technical Paper',year:2023,type:'Technical report'},
  {title:'A Comprehensive Numerical Model for Numerical Simulation of Ice Accretion and Electro-Thermal Ice Protection System',authors:'M. Gallia, A. Rausa, A. Martuffo, A. Guardone',venue:'SAE Technical Paper',year:2023,type:'Technical report'},
  {title:'Bayesian calibration of a low order aerodynamic model for the design of unconventional tail empennages',authors:'G. Gori, T. Davoli, A. Rausa, A. Zanotti, F. Auteri, A. Guardone',venue:'AIAA AVIATION 2023 Forum · Paper 4422',year:2023,type:'Conference'},
  {title:'Infrared Thermography Measurements over a Tail-Plane Model of a Large Passenger Aircraft',authors:'A. Zanotti, A. Rausa, D. Grassi, L. Riccobene, G. Gibertini, A. Guardone, F. Auteri',venue:'Journal of Physics: Conference Series · 2293, 012014',year:2022,type:'Conference'},
  {title:'MONNALISA: Modelling nonlinear aerodynamics of lifting surfaces',authors:'F. Auteri et al.',venue:'AIAA AVIATION 2022 Forum · Paper 4149',year:2022,type:'Conference'},
  {title:'Multi-fidelity assessment of the aerodynamic performances of unconventional aircraft tail configurations',authors:'A. Rausa, G. Gori, A. Guardone, A. Zanotti, F. Auteri',venue:'AIAA AVIATION 2022 Forum · Paper 3902',year:2022,type:'Conference'},
  {title:'A Novel Method for Robust and Efficient Prediction of Ice Shedding from Rotorcraft Blades',authors:'A. Rausa, M. Morelli, A. Guardone',venue:'Journal of Computational and Applied Mathematics · 391, 113452',year:2021,type:'Journal'},
  {title:'Multi-physics simulation of in-flight ice shedding',authors:'A. Rausa, A. Guardone',venue:'Journal of Physics: Conference Series · 1730, 012024',year:2021,type:'Conference'}
];

const normTitle = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
const normDoi = (d?: string) => (d ? d.toLowerCase().trim() : '');

function mergePublications(curated: Publication[], synced: Publication[]): Publication[] {
  const byTitle = new Map<string, Publication>();
  const byDoi = new Map<string, string>();

  for (const pub of curated) {
    const tKey = normTitle(pub.title);
    byTitle.set(tKey, { ...pub });
    const dKey = normDoi(pub.doi);
    if (dKey) byDoi.set(dKey, tKey);
  }

  for (const pub of synced) {
    const tKey = normTitle(pub.title);
    const dKey = normDoi(pub.doi);
    const existingKey = (dKey && byDoi.get(dKey)) || (byTitle.has(tKey) ? tKey : undefined);
    if (existingKey) {
      const prev = byTitle.get(existingKey)!;
      byTitle.set(existingKey, {
        ...prev,
        doi: prev.doi || pub.doi,
        citations: pub.citations ?? prev.citations,
        openAlexId: pub.openAlexId || prev.openAlexId,
      });
    } else {
      byTitle.set(tKey, { ...pub });
      if (dKey) byDoi.set(dKey, tKey);
    }
  }

  return Array.from(byTitle.values()).sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return a.title.localeCompare(b.title);
  });
}

const syncedList = (openalexData.publications || []) as Publication[];

export const publications: Publication[] = mergePublications(curatedPublications, syncedList);

export const publicationsMeta: PublicationsMeta = {
  syncedAt: openalexData.syncedAt,
  authorId: openalexData.authorId,
  orcid: openalexData.orcid,
  citedByCount: openalexData.citedByCount,
  worksCount: publications.length,
};

export const conferenceTalks: ConferenceTalk[] = [
  {
    year: 2026,
    event: 'SU2 Conference 2026 · Best Presentation Award',
    title: 'Improving Output Correctness and Parallel I/O Performance in SU2',
    role: 'Conference Presentation',
    topic: 'SU2 · Parallel I/O · MPI scalability & output verification',
  },
  {
    year: 2026,
    event: 'AIAA AVIATION 2026 Forum',
    title: 'The Influence of Compressibility Corrections on RANS Computations on the DLR LK6E2 Airframe',
    role: 'Conference Presentation',
    topic: 'Compressibility corrections · RANS · DLR LK6E2',
  },
  {
    year: 2025,
    event: 'AIAA SciTech 2025 Forum · 5th High Lift Prediction Workshop (HLPW-5)',
    title: 'SU2 Results for the Fifth High Lift Prediction Workshop',
    role: 'Workshop Contribution',
    topic: 'High-lift aerodynamics · SU2 · Grid & model sensitivity',
  },
  {
    year: 2024,
    event: 'AIAA AVIATION 2024 Forum · NATO AVT-390 Session',
    title: 'AVT-390: Outlook on Innovative Simulation Technologies Arising From Analyses of the DLR LK6E2 Airframe',
    role: 'Workshop Contribution',
    topic: 'NATO AVT-390 · High-speed aerodynamics · RANS/CFD',
  },
  {
    year: 2023,
    event: 'AIAA SciTech 2023 Forum',
    title: 'Implementation of Gamma–ReTheta Transition Model within SU2: Model Validation and Verification',
    role: 'Conference Presentation',
    topic: 'Laminar–turbulent transition · γ–Reθ · SU2',
  },
  {
    year: 2023,
    event: 'AIAA AVIATION 2023 Forum',
    title: 'Bayesian Calibration of a Low Order Aerodynamic Model for Unconventional Tail Empennages',
    role: 'Conference Presentation',
    topic: 'Multifidelity aerodynamics · Bayesian calibration',
  },
  {
    year: 2022,
    event: 'AIAA AVIATION 2022 Forum',
    title: 'Multi-Fidelity Assessment of the Aerodynamic Performances of Unconventional Aircraft Tail Configurations',
    role: 'Conference Presentation',
    topic: 'Tailplane aerodynamics · Wind-tunnel & CFD comparison',
  },
];
