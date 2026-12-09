/**
 * Designed & Developed by Sahil Sheikh
 * Instagram: https://www.instagram.com/sahil_sheikh78
 * WhatsApp: +91 9264920211 (https://wa.me/919264920211)
 * Rights & Copyright (c) 2026 VoometDesign. All Rights Reserved.
 */

export type ProjectCategory = "HOTELS" | "RESIDENTIAL" | "COMMERCIAL" | "EDUCATION";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  image: string;
  gallery?: string[];
  offset: boolean;
  description: string;
}

export const portfolioProjects: ProjectItem[] = [
  {
    "id": "01",
    "title": "GOLDEN ORCHID",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/golden-orchid/01.jpg",
    "gallery": [
      "/Work/projects/golden-orchid/01.jpg",
      "/Work/projects/golden-orchid/02.jpg",
      "/Work/projects/golden-orchid/03.jpg",
      "/Work/projects/golden-orchid/04.jpg",
      "/Work/projects/golden-orchid/05.jpg",
      "/Work/projects/golden-orchid/06.jpg",
      "/Work/projects/golden-orchid/07.jpg",
      "/Work/projects/golden-orchid/08.jpg",
      "/Work/projects/golden-orchid/09.jpg",
      "/Work/projects/golden-orchid/10.jpg"
    ],
    "offset": false,
    "description": "Bespoke hospitality suite interiors for Golden Orchid featuring damask wall panelling, slatted timber partitions, custom millwork, bay-window seating, and warm layered illumination."
  },
  {
    "id": "02",
    "title": "RAGHU HOSPITALITY",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/raghu-hospitality/01.jpg",
    "gallery": [
      "/Work/projects/raghu-hospitality/01.jpg",
      "/Work/projects/raghu-hospitality/02.jpg",
      "/Work/projects/raghu-hospitality/03.jpg",
      "/Work/projects/raghu-hospitality/04.jpg",
      "/Work/projects/raghu-hospitality/05.jpg",
      "/Work/projects/raghu-hospitality/06.jpg",
      "/Work/projects/raghu-hospitality/07.jpg",
      "/Work/projects/raghu-hospitality/08.jpg",
      "/Work/projects/raghu-hospitality/09.jpg"
    ],
    "offset": true,
    "description": "Warm minimalist hospitality suites for Raghu Hospitality featuring oak platform joinery, backlit full-length mirrors, matte-black wardrobe bays, and sunlit linen drapery."
  },
  {
    "id": "03",
    "title": "RAGHU HOTEL",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/raghu-hotel/01.jpg",
    "gallery": [
      "/Work/projects/raghu-hotel/01.jpg",
      "/Work/projects/raghu-hotel/02.jpg",
      "/Work/projects/raghu-hotel/03.jpg",
      "/Work/projects/raghu-hotel/04.jpg",
      "/Work/projects/raghu-hotel/05.jpg",
      "/Work/projects/raghu-hotel/06.jpg",
      "/Work/projects/raghu-hotel/07.jpg",
      "/Work/projects/raghu-hotel/08.jpg"
    ],
    "offset": false,
    "description": "Contemporary boutique hotel rooms for Raghu Hotel pairing backlit stone feature walls and walnut vertical fluting with geometric wall millwork and bespoke wardrobe consoles."
  },
  {
    "id": "04",
    "title": "OAK & CANE SUITES",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/oak-cane-suites/01.jpg",
    "gallery": [
      "/Work/projects/oak-cane-suites/01.jpg",
      "/Work/projects/oak-cane-suites/02.jpg",
      "/Work/projects/oak-cane-suites/03.jpg",
      "/Work/projects/oak-cane-suites/04.jpg",
      "/Work/projects/oak-cane-suites/05.jpg",
      "/Work/projects/oak-cane-suites/06.jpg",
      "/Work/projects/oak-cane-suites/07.jpg",
      "/Work/projects/oak-cane-suites/08.jpg"
    ],
    "offset": true,
    "description": "Hospitality suite concept showcasing vertical oak slats, woven rattan cabinetry, slate flooring, sculptural relief artwork, and open steel-framed wardrobe storage."
  },
  {
    "id": "05",
    "title": "GOLDEN ORCHID SUITE",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/golden-orchid-suite/01.jpg",
    "gallery": [
      "/Work/projects/golden-orchid-suite/01.jpg",
      "/Work/projects/golden-orchid-suite/02.jpg",
      "/Work/projects/golden-orchid-suite/03.jpg",
      "/Work/projects/golden-orchid-suite/04.jpg",
      "/Work/projects/golden-orchid-suite/05.jpg",
      "/Work/projects/golden-orchid-suite/06.jpg",
      "/Work/projects/golden-orchid-suite/07.jpg",
      "/Work/projects/golden-orchid-suite/08.jpg",
      "/Work/projects/golden-orchid-suite/09.jpg"
    ],
    "offset": false,
    "description": "Signature luxury suite for Golden Orchid pairing classical wainscoting, deep crimson velvet upholstery, fluted glass partition doors, and warm brass-and-crystal chandeliers."
  },
  {
    "id": "06",
    "title": "SAPPHIRE HOTEL SUITE",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/sapphire-hotel-suite/01.jpg",
    "gallery": [
      "/Work/projects/sapphire-hotel-suite/01.jpg",
      "/Work/projects/sapphire-hotel-suite/02.jpg",
      "/Work/projects/sapphire-hotel-suite/03.jpg",
      "/Work/projects/sapphire-hotel-suite/04.jpg",
      "/Work/projects/sapphire-hotel-suite/05.jpg",
      "/Work/projects/sapphire-hotel-suite/06.jpg",
      "/Work/projects/sapphire-hotel-suite/07.jpg",
      "/Work/projects/sapphire-hotel-suite/08.jpg",
      "/Work/projects/sapphire-hotel-suite/09.jpg"
    ],
    "offset": true,
    "description": "Boutique hotel suite edition blending midnight navy velvet upholstery, backlit architectural wall moulding, fluted glass partitions, and sculptural brushed-brass lighting."
  },
  {
    "id": "07",
    "title": "ROSETTA HOTEL",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/rosetta-hotel/01.jpg",
    "gallery": [
      "/Work/projects/rosetta-hotel/01.jpg",
      "/Work/projects/rosetta-hotel/02.jpg",
      "/Work/projects/rosetta-hotel/03.jpg",
      "/Work/projects/rosetta-hotel/04.jpg",
      "/Work/projects/rosetta-hotel/05.jpg",
      "/Work/projects/rosetta-hotel/06.jpg",
      "/Work/projects/rosetta-hotel/07.jpg",
      "/Work/projects/rosetta-hotel/08.jpg",
      "/Work/projects/rosetta-hotel/09.jpg",
      "/Work/projects/rosetta-hotel/10.jpg"
    ],
    "offset": false,
    "description": "Architectural hospitality suites for Rosetta Hotel showcasing diagonal backlit rosewood panelling, lacquered ceiling coffers, wetbar pantry joinery, and slatted spatial dividers."
  },
  {
    "id": "08",
    "title": "ROSETTA (OPTION)",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/projects/rosetta-option/01.jpg",
    "gallery": [
      "/Work/projects/rosetta-option/01.jpg",
      "/Work/projects/rosetta-option/02.jpg",
      "/Work/projects/rosetta-option/03.jpg",
      "/Work/projects/rosetta-option/04.jpg",
      "/Work/projects/rosetta-option/05.jpg",
      "/Work/projects/rosetta-option/06.jpg",
      "/Work/projects/rosetta-option/07.jpg"
    ],
    "offset": true,
    "description": "Coastal suite concept for Rosetta featuring backlit travertine feature walls, slotted timber portal framing, ocean-view breakfast bar, and fluted glass pantry cabinetry."
  },
  {
    "id": "09",
    "title": "HOSPITALITY INTERIORS 01",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/1.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "10",
    "title": "HOSPITALITY INTERIORS 02",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/2.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "11",
    "title": "HOSPITALITY INTERIORS 03",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/3.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "12",
    "title": "HOSPITALITY INTERIORS 04",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/4.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "13",
    "title": "HOSPITALITY INTERIORS 05",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/5.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "14",
    "title": "HOSPITALITY INTERIORS 06",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/6.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "15",
    "title": "HOSPITALITY INTERIORS 07",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/7.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "16",
    "title": "HOSPITALITY INTERIORS 08",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/8.png",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "17",
    "title": "HOSPITALITY INTERIORS 09",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/9.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "18",
    "title": "HOSPITALITY INTERIORS 10",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/11.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "19",
    "title": "HOSPITALITY INTERIORS 11",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/12.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "20",
    "title": "HOSPITALITY INTERIORS 12",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/13.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "21",
    "title": "HOSPITALITY INTERIORS 13",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/14.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "22",
    "title": "HOSPITALITY INTERIORS 14",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/15.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "23",
    "title": "HOSPITALITY INTERIORS 15",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/16.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "24",
    "title": "HOSPITALITY INTERIORS 16",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/17.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "25",
    "title": "HOSPITALITY INTERIORS 17",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/18.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "26",
    "title": "HOSPITALITY INTERIORS 18",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/19.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "27",
    "title": "HOSPITALITY INTERIORS 19",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/20.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "28",
    "title": "HOSPITALITY INTERIORS 20",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/21.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "29",
    "title": "HOSPITALITY INTERIORS 21",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/22.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "30",
    "title": "HOSPITALITY INTERIORS 22",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/23.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "31",
    "title": "HOSPITALITY INTERIORS 23",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/24.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "32",
    "title": "HOSPITALITY INTERIORS 24",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/25.png",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "33",
    "title": "HOSPITALITY INTERIORS 25",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/26.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "34",
    "title": "HOSPITALITY INTERIORS 26",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/27.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "35",
    "title": "HOSPITALITY INTERIORS 27",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/28.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "36",
    "title": "HOSPITALITY INTERIORS 28",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/29.png",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "37",
    "title": "HOSPITALITY INTERIORS 29",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/31.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "38",
    "title": "HOSPITALITY INTERIORS 30",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/33.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "39",
    "title": "HOSPITALITY INTERIORS 31",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/34.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "40",
    "title": "HOSPITALITY INTERIORS 32",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/35.png",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "41",
    "title": "HOSPITALITY INTERIORS 33",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/36.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "42",
    "title": "HOSPITALITY INTERIORS 34",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/37.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "43",
    "title": "HOSPITALITY INTERIORS 35",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/38.png",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "44",
    "title": "HOSPITALITY INTERIORS 36",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/39.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "45",
    "title": "HOSPITALITY INTERIORS 37",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/40.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "46",
    "title": "HOSPITALITY INTERIORS 38",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/41.jpg",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "47",
    "title": "HOSPITALITY INTERIORS 39",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/42.jpg",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "48",
    "title": "HOSPITALITY INTERIORS 40",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/43.png",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "49",
    "title": "HOSPITALITY INTERIORS 41",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h1.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "50",
    "title": "HOSPITALITY INTERIORS 42",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h2.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "51",
    "title": "HOSPITALITY INTERIORS 43",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h3.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "52",
    "title": "HOSPITALITY INTERIORS 44",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h4.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "53",
    "title": "HOSPITALITY INTERIORS 45",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h5.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "54",
    "title": "HOSPITALITY INTERIORS 46",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h7.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "55",
    "title": "HOSPITALITY INTERIORS 47",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h8.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "56",
    "title": "HOSPITALITY INTERIORS 48",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h9.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "57",
    "title": "HOSPITALITY INTERIORS 49",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h10.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "58",
    "title": "HOSPITALITY INTERIORS 50",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h11.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "59",
    "title": "HOSPITALITY INTERIORS 51",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h12.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "60",
    "title": "HOSPITALITY INTERIORS 52",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h13.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "61",
    "title": "HOSPITALITY INTERIORS 53",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h14.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "62",
    "title": "HOSPITALITY INTERIORS 54",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h15.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "63",
    "title": "HOSPITALITY INTERIORS 55",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h16.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "64",
    "title": "HOSPITALITY INTERIORS 56",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h17.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "65",
    "title": "HOSPITALITY INTERIORS 57",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h18.webp",
    "offset": false,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "66",
    "title": "HOSPITALITY INTERIORS 58",
    "category": "HOTELS",
    "location": "Hospitality \u00b7 Bengaluru",
    "image": "/Work/hospitality/h19.webp",
    "offset": true,
    "description": "Bespoke hospitality interiors crafted with warm ambient lighting, custom joinery, and enduring finishes."
  },
  {
    "id": "67",
    "title": "RESIDENTIAL LIVING 01",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r1.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "68",
    "title": "RESIDENTIAL LIVING 02",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r2.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "69",
    "title": "RESIDENTIAL LIVING 03",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r3.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "70",
    "title": "RESIDENTIAL LIVING 04",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r4.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "71",
    "title": "RESIDENTIAL LIVING 05",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r5.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "72",
    "title": "RESIDENTIAL LIVING 06",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r6.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "73",
    "title": "RESIDENTIAL LIVING 07",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r7.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "74",
    "title": "RESIDENTIAL LIVING 08",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r8.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "75",
    "title": "RESIDENTIAL LIVING 09",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r9.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "76",
    "title": "RESIDENTIAL LIVING 10",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r10.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "77",
    "title": "RESIDENTIAL LIVING 11",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r11.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "78",
    "title": "RESIDENTIAL LIVING 12",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r12.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "79",
    "title": "RESIDENTIAL LIVING 13",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r13.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "80",
    "title": "RESIDENTIAL LIVING 14",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r14.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "81",
    "title": "RESIDENTIAL LIVING 15",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r15.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "82",
    "title": "RESIDENTIAL LIVING 16",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r16.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "83",
    "title": "RESIDENTIAL LIVING 17",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r17.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "84",
    "title": "RESIDENTIAL LIVING 18",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r18.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "85",
    "title": "RESIDENTIAL LIVING 19",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r19.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "86",
    "title": "RESIDENTIAL LIVING 20",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r20.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "87",
    "title": "RESIDENTIAL LIVING 21",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r21.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "88",
    "title": "RESIDENTIAL LIVING 22",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r22.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "89",
    "title": "RESIDENTIAL LIVING 23",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r23.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "90",
    "title": "RESIDENTIAL LIVING 24",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r24.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "91",
    "title": "RESIDENTIAL LIVING 25",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r25.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "92",
    "title": "RESIDENTIAL LIVING 26",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r26.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "93",
    "title": "RESIDENTIAL LIVING 27",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r27.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "94",
    "title": "RESIDENTIAL LIVING 28",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r28.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "95",
    "title": "RESIDENTIAL LIVING 29",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r29.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "96",
    "title": "RESIDENTIAL LIVING 30",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r30.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "97",
    "title": "RESIDENTIAL LIVING 31",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r31.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "98",
    "title": "RESIDENTIAL LIVING 32",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r32.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "99",
    "title": "RESIDENTIAL LIVING 33",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r33.webp",
    "offset": false,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "100",
    "title": "RESIDENTIAL LIVING 34",
    "category": "RESIDENTIAL",
    "location": "Residential \u00b7 Bengaluru",
    "image": "/Work/resedential/r34.webp",
    "offset": true,
    "description": "Thoughtfully detailed private residence blending warm natural materials, custom millwork, and quiet elegance."
  },
  {
    "id": "101",
    "title": "ACADEMIC SPACES 01",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e1.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "102",
    "title": "ACADEMIC SPACES 02",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e2.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "103",
    "title": "ACADEMIC SPACES 03",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e3.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "104",
    "title": "ACADEMIC SPACES 04",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e4.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "105",
    "title": "ACADEMIC SPACES 05",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e5.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "106",
    "title": "ACADEMIC SPACES 06",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e6.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "107",
    "title": "ACADEMIC SPACES 07",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e7.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "108",
    "title": "ACADEMIC SPACES 08",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e8.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "109",
    "title": "ACADEMIC SPACES 09",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e9.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "110",
    "title": "ACADEMIC SPACES 10",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e10.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "111",
    "title": "ACADEMIC SPACES 11",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e11.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "112",
    "title": "ACADEMIC SPACES 12",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e12.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "113",
    "title": "ACADEMIC SPACES 13",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e13.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "114",
    "title": "ACADEMIC SPACES 14",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e14.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "115",
    "title": "ACADEMIC SPACES 15",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e17.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "116",
    "title": "ACADEMIC SPACES 16",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e18.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "117",
    "title": "ACADEMIC SPACES 17",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e19.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "118",
    "title": "ACADEMIC SPACES 18",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e20.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "119",
    "title": "ACADEMIC SPACES 19",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e21.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "120",
    "title": "ACADEMIC SPACES 20",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e22.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "121",
    "title": "ACADEMIC SPACES 21",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e24.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "122",
    "title": "ACADEMIC SPACES 22",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e25.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "123",
    "title": "ACADEMIC SPACES 23",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e26.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "124",
    "title": "ACADEMIC SPACES 24",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e28.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "125",
    "title": "ACADEMIC SPACES 25",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e29.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "126",
    "title": "ACADEMIC SPACES 26",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e30.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "127",
    "title": "ACADEMIC SPACES 27",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e31.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "128",
    "title": "ACADEMIC SPACES 28",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e32.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "129",
    "title": "ACADEMIC SPACES 29",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e33.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "130",
    "title": "ACADEMIC SPACES 30",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e39.webp",
    "offset": true,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "131",
    "title": "ACADEMIC SPACES 31",
    "category": "EDUCATION",
    "location": "Education \u00b7 Bengaluru",
    "image": "/Work/education/e40.webp",
    "offset": false,
    "description": "Purpose-built learning environments designed for clarity, durability, and collaborative engagement."
  },
  {
    "id": "132",
    "title": "COMMERCIAL WORKSPACE 01",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/1.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "133",
    "title": "COMMERCIAL WORKSPACE 02",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/2.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "134",
    "title": "COMMERCIAL WORKSPACE 03",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/3.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "135",
    "title": "COMMERCIAL WORKSPACE 04",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/4.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "136",
    "title": "COMMERCIAL WORKSPACE 05",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/5.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "137",
    "title": "COMMERCIAL WORKSPACE 06",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/6.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "138",
    "title": "COMMERCIAL WORKSPACE 07",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/7.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "139",
    "title": "COMMERCIAL WORKSPACE 08",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/9.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "140",
    "title": "COMMERCIAL WORKSPACE 09",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/10.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "141",
    "title": "COMMERCIAL WORKSPACE 10",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/11.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "142",
    "title": "COMMERCIAL WORKSPACE 11",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/12.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "143",
    "title": "COMMERCIAL WORKSPACE 12",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/14.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "144",
    "title": "COMMERCIAL WORKSPACE 13",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/15.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "145",
    "title": "COMMERCIAL WORKSPACE 14",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/16.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "146",
    "title": "COMMERCIAL WORKSPACE 15",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/22.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "147",
    "title": "COMMERCIAL WORKSPACE 16",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/26.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "148",
    "title": "COMMERCIAL WORKSPACE 17",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/29.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "149",
    "title": "COMMERCIAL WORKSPACE 18",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/32.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "150",
    "title": "COMMERCIAL WORKSPACE 19",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/36.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "151",
    "title": "COMMERCIAL WORKSPACE 20",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/40.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "152",
    "title": "COMMERCIAL WORKSPACE 21",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/54.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "153",
    "title": "COMMERCIAL WORKSPACE 22",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/56.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "154",
    "title": "COMMERCIAL WORKSPACE 23",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/60.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "155",
    "title": "COMMERCIAL WORKSPACE 24",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/63.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "156",
    "title": "COMMERCIAL WORKSPACE 25",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/68.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "157",
    "title": "COMMERCIAL WORKSPACE 26",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/76.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "158",
    "title": "COMMERCIAL WORKSPACE 27",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/117.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "159",
    "title": "COMMERCIAL WORKSPACE 28",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/120.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "160",
    "title": "COMMERCIAL WORKSPACE 29",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/121.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "161",
    "title": "COMMERCIAL WORKSPACE 30",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/124.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "162",
    "title": "COMMERCIAL WORKSPACE 31",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/126.webp",
    "offset": true,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  },
  {
    "id": "163",
    "title": "COMMERCIAL WORKSPACE 32",
    "category": "COMMERCIAL",
    "location": "Commercial \u00b7 Bengaluru",
    "image": "/Work/commercial/128.webp",
    "offset": false,
    "description": "Contemporary commercial interiors engineered for spatial flow, brand presence, and everyday performance."
  }
];
