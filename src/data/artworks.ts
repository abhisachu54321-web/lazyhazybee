export interface Artwork {
  id: string; title: string; medium: string; year: number; description: string;
  thumbSrc: string; fullSrc: string; width: number; height: number;
  position: [number, number, number]; rotation: [number, number, number];
  frame: 'black' | 'oak' | 'white';
}

// Dimensions and positions in metres. Positions refer to each frame's centre.
export const artworks: Artwork[] = [
  { id: '01', title: 'Quiet Study', medium: 'Pencil sketch', year: 2021, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/01.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/01.svg', // REPLACE WITH REAL ARTWORK
    width: 0.73, height: 0.93, position: [-1.7350, 1.57, 3.8000], rotation: [0, 1.570796, 0], frame: 'oak' },
  { id: '02', title: 'A Familiar Face', medium: 'Portrait', year: 2022, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/02.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/02.svg', // REPLACE WITH REAL ARTWORK
    width: 0.72, height: 0.91, position: [1.7350, 1.55, 3.6000], rotation: [0, -1.570796, 0], frame: 'black' },
  { id: '03', title: 'Amber Fields', medium: 'Acrylic painting', year: 2020, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/03.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/03.svg', // REPLACE WITH REAL ARTWORK
    width: 0.99, height: 0.69, position: [-1.7350, 1.53, 1.5000], rotation: [0, 1.570796, 0], frame: 'white' },
  { id: '04', title: 'Blue Distance', medium: 'Landscape painting', year: 2023, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/04.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/04.svg', // REPLACE WITH REAL ARTWORK
    width: 1.03, height: 0.71, position: [1.7350, 1.6, 0.2000], rotation: [0, -1.570796, 0], frame: 'oak' },
  { id: '05', title: 'Little Wanderer', medium: 'Bird drawing', year: 2021, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/05.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/05.svg', // REPLACE WITH REAL ARTWORK
    width: 0.7, height: 0.78, position: [-1.7350, 1.6, -2.5000], rotation: [0, 1.570796, 0], frame: 'black' },
  { id: '06', title: 'After the Rain', medium: 'Digital art', year: 2024, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/06.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/06.svg', // REPLACE WITH REAL ARTWORK
    width: 0.84, height: 0.84, position: [1.7350, 1.52, -3.5000], rotation: [0, -1.570796, 0], frame: 'white' },
  { id: '07', title: 'Hands in Light', medium: 'Pencil sketch', year: 2022, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/07.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/07.svg', // REPLACE WITH REAL ARTWORK
    width: 0.74, height: 0.98, position: [-1.7350, 1.54, -6.4000], rotation: [0, 1.570796, 0], frame: 'oak' },
  { id: '08', title: 'The Golden Hour', medium: 'Acrylic painting', year: 2023, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/08.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/08.svg', // REPLACE WITH REAL ARTWORK
    width: 0.95, height: 0.73, position: [1.7350, 1.57, -7.4000], rotation: [0, -1.570796, 0], frame: 'black' },
  { id: '09', title: 'Still Becoming', medium: 'Portrait', year: 2021, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/09.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/09.svg', // REPLACE WITH REAL ARTWORK
    width: 0.67, height: 0.89, position: [-1.7350, 1.58, -10.0000], rotation: [0, 1.570796, 0], frame: 'white' },
  { id: '10', title: 'Soft Horizon', medium: 'Landscape painting', year: 2020, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/10.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/10.svg', // REPLACE WITH REAL ARTWORK
    width: 1.05, height: 0.72, position: [1.7350, 1.53, -10.6000], rotation: [0, -1.570796, 0], frame: 'oak' },
  { id: '11', title: 'Winged Thought', medium: 'Imaginative drawing', year: 2024, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/11.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/11.svg', // REPLACE WITH REAL ARTWORK
    width: 0.92, height: 0.92, position: [4.9850, 1.58, -16.0000], rotation: [0, -1.570796, 0], frame: 'black' },
  { id: '12', title: 'Small Worlds', medium: 'Digital art', year: 2024, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/12.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/12.svg', // REPLACE WITH REAL ARTWORK
    width: 0.9, height: 0.9, position: [4.9850, 1.53, -20.0000], rotation: [0, -1.570796, 0], frame: 'white' },
  { id: '13', title: 'Garden Memory', medium: 'Acrylic painting', year: 2023, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/13.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/13.svg', // REPLACE WITH REAL ARTWORK
    width: 0.34, height: 0.42, position: [-4.1782, 1.56, -23.8706], rotation: [0, 0.408407, 0], frame: 'oak' },
  { id: '14', title: 'Moonlit Visitor', medium: 'Bird drawing', year: 2022, description: 'A locally generated placeholder, awaiting the original artwork.',
    thumbSrc: '/artworks/14.svg', // REPLACE WITH REAL ARTWORK
    fullSrc: '/artworks/14.svg', // REPLACE WITH REAL ARTWORK
    width: 0.34, height: 0.42, position: [-4.8520, 1.56, -23.2194], rotation: [0, 1.128407, 0], frame: 'black' },
];
