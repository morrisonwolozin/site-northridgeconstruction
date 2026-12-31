// assets/js/projects.js
// 8/30/2026
// Project data — controls grid display order, filter categories,
// hero images, GLightbo'x' galleries, and delivery page links.
// 08/26/2026
// me an' Claude.ai
// MAINTENANCE:
//   - Change 'priority' to reorder the grid (lower = earlier)
//   - Add images to 'gallery' array as photos become available
//   - Set 'featured: true' on up to 5 projects for hero slideshow
//   - Set 'delivery_url' when a cost study page e'x'ists
//   - 'type' drives filter buttons: 'current' | 'new-construction' | 'renovation'
//
// Image paths are relative to inde'x'.html (project root).
// All portfolio images live in assets/img/portfolio/
// Grid display is limited to 12 cards by default, but can be e'x'panded by changing the filter in the code below
  // ── Secondary — available for grid e'x'pansion ───────────────────
  // Set priority > 12 to keep out of default 12-card grid.
  // Reduce priority to promote into the main grid.

export const projects = [
  {
    id: 1,
    priority: 2,
    name: 'Net Zero Scandanavian Barn Apartment by Erik Durbas Designs of Union, ME',
    status: 'completed',
    type: 'new-construction',
    year: 2026,
    location: 'Camden, ME',
    conditioned_area: 1000,
    bedrooms: 1,
    bathrooms: 1,
    featured: true,
    drawing: 'assets/img/portfolio/scandanavian-barn-camden-hero.webp',
    delivery_url: './delivery/01-scandanavian-barn-camden-estimate.html',
    gallery: [
      {src: 'assets/img/portfolio/scandanavian-barn-camden-00.webp', caption: 'southwest elevation'},
      {src: 'assets/img/portfolio/scandanavian-barn-camden-01.webp', caption: 'northeast elevation'},
      {src: 'assets/img/portfolio/scandanavian-barn-camden-02.webp', caption: 'north elevation'},
      {src: 'assets/img/portfolio/scandanavian-barn-camden-03.webp', caption: 'kitchen 1'},
      {src: 'assets/img/portfolio/scandanavian-barn-camden-04.webp', caption: 'mechanical room 1'},
    ],
  },
  {
    id: 2,
    priority: 5,
    name: 'Modern Raised Bungalow',
    status: 'current',
    type: 'new-construction',
    year: 2026,
    location: 'Phillips, ME',
    conditioned_area: 2000,
    bedrooms: 2,
    bathrooms: 1,
    featured: false,
    drawing: 'assets/img/portfolio/modern-bungalow-phillips-hero.webp',
    delivery_url: null,
    gallery: [    
      {src: 'assets/img/portfolio/modern-bungalow-phillips-00.webp', caption: 'deck framing'},
      {src: 'assets/img/portfolio/modern-bungalow-phillips-01.webp', caption: 'framing'},],
  },
  {
    id: 3,
    priority: 4,
    name: 'Modernist Greek Revival Cottage',
    status: 'completed',
    type: 'new-construction',
    year: 2024,
    location: 'Belfast, ME',
    conditioned_area: 2275,
    bedrooms: 3,
    bathrooms: 2.5,
    featured: true,
    drawing: 'assets/img/portfolio/greek-revival-belfast-hero-bw.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/greek-revival-belfast-00.webp', caption: 'southeast elevation' },
      { src: 'assets/img/portfolio/greek-revival-belfast-01.webp', caption: 'south elevation' },
      { src: 'assets/img/portfolio/greek-revival-belfast-02.webp', caption: 'view towards harbor' },
      { src: 'assets/img/portfolio/greek-revival-belfast-03.webp', caption: 'living room' },
      { src: 'assets/img/portfolio/greek-revival-belfast-04.webp', caption: 'kitchen' },
      { src: 'assets/img/portfolio/greek-revival-belfast-05.webp', caption: 'second floor landing' },
      { src: 'assets/img/portfolio/greek-revival-belfast-06.webp', caption: 'bathrooms' },
    ],
  },
  {
    id: 4,
    priority: 13,
    name: 'Modern Raised Bungalow',
    status: 'completed',
    type: 'new-construction',
    year: 2024,
    location: 'Liberty, ME',
    conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/modern-colonial-liberty-hero-bw.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-colonial-liberty-00.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-colonial-liberty-01.webp', caption: '' },
    ],
  },
  {
    id: 5,
    priority: 7,
    name: 'A-Frame',
    type: 'new-construction',
    status: 'completed',
    year: 2024,
    location: 'Union, ME',
    conditioned_area: 1485,
    bedrooms: 2,
    bathrooms: 2,
    featured: false,
    drawing: 'assets/img/portfolio/modern-aframe-lincolnville-hero.webp',
    delivery_url: './delivery/05-aframe-union-estimate.html',
    gallery: [
      { src: 'assets/img/portfolio/modern-aframe-lincolnville-00.webp', caption: 'southwest elevation' },
      { src: 'assets/img/portfolio/modern-aframe-lincolnville-01.webp', caption: 'northeast elevation' },
      { src: 'assets/img/portfolio/modern-aframe-lincolnville-02.webp', caption: 'interior' },
    ],
  },
  {
    id: 6,
    priority: 13,
    name: 'Modern Colonial',
    type: 'new-construction',
        status: 'completed',
    year: 2025,
    location: 'Swanville, ME',
    conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/modern-bungalow-swanville-hero.webp',
    delivery_url: null,
    gallery: [

      { src: 'assets/img/portfolio/modern-bungalow-swanville-02.webp', caption: ' ' },
    ],
  },

  {
    id: 7,
    priority: 18,
    name: 'Pool Enclosure',
    type: 'new-construction',
    status: 'completed',
    year: 2025,
    location: 'Camden, ME',
    conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/pool-enclosure-camden-hero.webp',
    delivery_url: null,
    gallery: [ 
      { src: 'assets/img/portfolio/pool-enclosure-camden-01.webp', caption: 'Endless Pool' },
      { src: 'assets/img/portfolio/pool-enclosure-camden-02.webp', caption: 'Endless Pool ' },
    ],
  },
  {
    id: 8,
    priority: 3,
    name: 'Modern Ranch',
    type: 'new-construction',
    status: 'completed',
    year: 2023,
    location: 'Lincolnville, ME',
    conditioned_area: 2200,
    bedrooms: 3,
    bathrooms: 2,
    featured: true,
    drawing: 'assets/img/portfolio/modern-ranch-lincolnville-hero.webp',
    delivery_url: './delivery/08-modern-ranch-lincolnville-estimate.html',
    gallery: [
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-00.webp', caption: 'south elevation' },
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-01.webp', caption: 'east elevation' },
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-02.webp', caption: 'living room' },
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-03.webp', caption: 'kitchen' },
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-04.webp', caption: 'screen porch' },
      { src: 'assets/img/portfolio/modern-ranch-lincolnville-05.webp', caption: 'office above garage' },
    ],
  },
  {
    id: 9,
    priority: 6,
    name: 'Bungalow with ADU by Gunther Kragler, AIA',
    type: 'new-construction',
    status: 'completed',
    year: 2022,
    location: 'Lincolnville, ME',
        conditioned_area: 2180,
    bedrooms: 4,
    bathrooms: 3,
    featured: false,
    drawing: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-hero-bw.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-00.webp', caption: 'south elevation' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-01.webp', caption: 'alternate dwelling unit (ADU)' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-02.webp', caption: 'southwest elevation' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-03.webp', caption: 'drywall in progress' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-2-04.webp', caption: 'primary bedroom egress' },
    ],
  },
  {
    id: 10,
    priority: 18,
    name: 'Sauna',
    type: 'new-construction',
    status: 'completed',
    year: 2022,
    location: 'Camden, ME',
        conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/sauna-camden-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/sauna-camden-01.webp', caption: '' },
      { src: 'assets/img/portfolio/sauna-camden-02.webp', caption: '' },
    ],
  },
  {
    id: 11,
    priority: 12,
    name: 'Bungalow with ADU',
    type: 'new-construction',
    status: 'completed',
    year: 2020,
    location: 'Lincolnville, ME',
    conditioned_area: 950,
    bedrooms: 1,
    bathrooms: 1,
    featured: false,
    drawing: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-00.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-01.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-02.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-03.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-bungalow-adu-lincolnville-1-04.webp', caption: '' },
    ],
  },
  {
    id: 12,
    priority: 11,
    name: 'Colonial',
    type: 'new-construction',
    status: 'completed',
    year: 2021,
    location: 'Lincolnville, ME',
    conditioned_area: 3750,
    bedrooms: 3,
    bathrooms: 2.5,
    featured: true,
    drawing: 'assets/img/portfolio/modern-colonial-lincolnville-hero-bw.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-colonial-lincolnville-00.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-colonial-lincolnville-01.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-colonial-lincolnville-02.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-colonial-lincolnville-03.webp', caption: '' },
    ],
  },

  {
    id: 13,
    priority: 9,
    name: 'Duplex Renovation & Additions - Green and Healthy Maine Homes 2026 Award Winner',
    type: 'renovation',
    status: 'completed',
    year: 2025,
    location: 'Belfast, ME',
    conditioned_area: 1850,
    bedrooms: 4,
    bathrooms: 3,
    featured: false,
    drawing: 'assets/img/portfolio/renovation-addition-belfast-hero-bw.webp',
    delivery_url: 'https://358highstreet.com/project-cost',
    gallery: [ 
      { src: 'assets/img/portfolio/renovation-addition-belfast-00.webp', caption: 'north elevation, June, 2026' },
      { src: 'assets/img/portfolio/renovation-addition-belfast-01.webp', caption: 'north elevation, August 2026' },
      { src: 'assets/img/portfolio/renovation-addition-belfast-03.webp', caption: 'roof framing superstructure' },
      { src: 'assets/img/portfolio/renovation-addition-belfast-04.webp', caption: 'Apartment 1 entry addition' },
      { src: 'assets/img/portfolio/renovation-addition-belfast-05.webp', caption: 'Crawl Space 1 heat pump indoor unit' },
      { src: 'assets/img/portfolio/renovation-addition-belfast-02.webp', caption: 'solar system for Apartment 2' },
    ],
  },

  {
    id: 14,
    priority: 11,
    name: 'Modern Barn',
    type: 'new-construction',
    status: 'completed',
    year: 2019,
    location: 'Palermo, ME',
    conditioned_area: 1950,
    bedrooms: 3,
    bathrooms: 4,
    featured: false,
    drawing: 'assets/img/portfolio/modern-barn-palermo-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-barn-palermo-01.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-barn-palermo-02.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-barn-palermo-03.webp', caption: '' },
    ],
  },

  {
    id: 15,
    priority: 14,
    name: 'Barn',
    type: 'new-construction',
    status: 'completed',
    year: 2020,
    location: 'Somerville, ME',
    conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/modern-barn-somerville-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-barn-somerville-01.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-barn-somerville-02.webp', caption: '' },
    ],
  },

  {
    id: 16,
    priority: 10,
    name: 'Cottage by Gunther Kragler AIA',
    type: 'new-construction',
    status: 'completed',
    year: 2021,
    location: 'Northport, ME',
    conditioned_area: 1330,
    bedrooms: 2,
    bathrooms: 2,
    featured: false,
    drawing: 'assets/img/portfolio/modern-cottage-northport-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/modern-cottage-northport-01.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-cottage-northport-02.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-cottage-northport-03.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-cottage-northport-04.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-cottage-northport-05.webp', caption: '' },
      { src: 'assets/img/portfolio/modern-cottage-northport-06.webp', caption: '' },
    ],
  },

  {
    id: 17,
    priority: 17,
    name: 'Renovation & Addition',
    type: 'renovation',
    status: 'completed',
    year: 2018,
    location: 'Liberty, ME',
    conditioned_area: null,
    bedrooms: null,
    bathrooms: null,
    featured: false,
    drawing: 'assets/img/portfolio/renovation-addition-liberty-hero.webp',
    delivery_url: null,
    gallery: [
      { src: 'assets/img/portfolio/renovation-addition-liberty-01.webp', caption: '' },
      { src: 'assets/img/portfolio/renovation-addition-liberty-02.webp', caption: '' },
      { src: 'assets/img/portfolio/renovation-addition-liberty-03.webp', caption: '' },
    ],
  },
  {
    id: 18,
    priority: 1,
    name: 'Modern Raised Bungalow',
    type: 'new-construction',
    status: 'current',
    year: 2026,
    location: 'South Thomaston, ME',
    conditioned_area: 820,
    bedrooms: 1,
    bathrooms: 1,
    featured: true,
    drawing: 'assets/img/portfolio/modern-cottage-south-thomaston-hero.webp',
    delivery_url: './delivery/18-cottage-south-thomaston-estimate.html',
    gallery: [
      { src: 'assets/img/portfolio/modern-cottage-south-thomaston-00.webp', caption: 'framing and sheathing' },  
      { src: 'assets/img/portfolio/modern-cottage-south-thomaston-01.webp', caption: 'foundation awaiting heat tubing placement' },
    ],
  },
];

// ── Helpers ──────────────────────────────────────────────────────

// Projects sorted by priority
export const projectsSorted = [...projects].sort((a, b) => a.priority - b.priority);

// Top count for default grid display - set to display all for now 08/27/2026
export const projectsGrid = projectsSorted.filter(p => p.priority <= 12);

// Featured projects for hero slideshow (up to 5)
export const projectsFeatured = projectsSorted
  .filter(p => p.featured)
  .slice(0, 5);

// Filter by type
export function projectsByType(type) {
  return projectsSorted.filter(p => p.type === type);
}

// Projects with delivery pages
export function projectsWithDelivery() {
  return projectsSorted.filter(p => p.delivery_url);
}
