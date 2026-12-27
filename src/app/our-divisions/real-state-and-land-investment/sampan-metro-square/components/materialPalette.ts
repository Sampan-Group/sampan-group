/**
 * Shared architectural material colour palette for Sampan Metro Square
 * 3D apartment models. Reuse across all future apartment units.
 */
export const APARTMENT_PALETTE = {
  // Architectural surfaces
  interiorWalls: 0xf5f2eb,
  interiorWallsHex: "#F5F2EB",
  livingFloor: 0xd6cfc3,
  livingFloorHex: "#D6CFC3",
  livingFloorGroutHex: "#C7BFB2",
  bedroomFloor: 0xc5ad8b,
  bedroomFloorHex: "#C5AD8B",

  // Joinery & openings
  woodenFurniture: 0xb3926d,
  doors: 0x917052,
  windowFrames: 0x414642,

  // Soft furnishings
  sofaUpholstery: 0xc5b9a9,
  bedding: 0xfaf8f4,
  accentCushions: 0x8c9e87,
} as const;
