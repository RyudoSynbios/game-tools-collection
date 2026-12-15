import type { Resource, ResourceGroups } from "$lib/types";

export const characterLevels = [
  // Alis
  [
    0, 20, 50, 100, 230, 330, 450, 600, 800, 1050, 1300, 1700, 2200, 2800, 3500,
    4100, 5000, 6000, 7200, 8500, 10000, 12000, 14500, 17500, 23000, 30000,
    38000, 45000, 52000, 63000,
  ],
  // Myau
  [
    0, 50, 120, 220, 350, 680, 950, 1150, 1400, 1700, 2100, 2600, 3200, 3900,
    4500, 5200, 6100, 7000, 8200, 9500, 10500, 13000, 15000, 18000, 22000,
    30000, 36000, 42000, 50000, 60000,
  ],
  // Odin
  [
    0, 80, 160, 250, 350, 480, 630, 850, 1100, 1400, 1800, 2300, 3000, 3800,
    4100, 5000, 6000, 7400, 9000, 10500, 12000, 13500, 15500, 17500, 20000,
    28000, 35000, 41000, 50000, 60000,
  ],
  // Noah
  [
    0, 70, 150, 250, 380, 520, 700, 800, 900, 1100, 1400, 1900, 2500, 3300,
    4200, 5300, 6500, 8800, 10000, 12000, 14000, 15800, 18000, 19500, 21000,
    25000, 30000, 38000, 45000, 50000,
  ],
];

export const characterSpellList = [
  {
    battle: ["Heal", "Bye ", "Chat", "Fire", "Rope"],
    menu: ["Heal", "Fly"],
  },
  {
    battle: ["Cure", "Terror", "Wall", "Help"],
    menu: ["Cure", "Trap", "Exit"],
  },
  {
    battle: [],
    menu: [],
  },
  {
    battle: ["Fire", "Telepathy", "Wind", "Protect", "Thunder"],
    menu: ["Cure", "Exit", "Trap", "Open", "Rise"],
  },
];

export const itemTypes = [
  { index: 0x0, name: "Weapons" },
  { index: 0x1, name: "Armor" },
  { index: 0x2, name: "Shields" },
  { index: 0x3, name: "Medicine" },
  { index: 0x4, name: "Tools" },
  { index: 0x5, name: "Vehicles" },
  { index: 0x6, name: "Key Items" },
  { index: 0x7, name: "Miscellaneous" },
];

export const itemList = [
  { index: 0x01, type: 0x0, name: "Wood Cane" },
  { index: 0x02, type: 0x0, name: "Short Sword" },
  { index: 0x03, type: 0x0, name: "Iron Sword" },
  { index: 0x04, type: 0x0, name: "Wand" },
  { index: 0x05, type: 0x0, name: "Iron Fang" },
  { index: 0x06, type: 0x0, name: "Iron Axe" },
  { index: 0x07, type: 0x0, name: "Titanium Sword" },
  { index: 0x08, type: 0x0, name: "Ceramic Sword" },
  { index: 0x09, type: 0x0, name: "Needle Gun" },
  { index: 0x0a, type: 0x0, name: "Silver Fang" },
  { index: 0x0b, type: 0x0, name: "Heat Gun" },
  { index: 0x0c, type: 0x0, name: "Light Saber" },
  { index: 0x0d, type: 0x0, name: "Laser Gun" },
  { index: 0x0e, type: 0x0, name: "Laconian Sword" },
  { index: 0x0f, type: 0x0, name: "Laconian Axe" },
  { index: 0x10, type: 0x1, name: "Leather Armor" },
  { index: 0x11, type: 0x1, name: "White Mantle" },
  { index: 0x12, type: 0x1, name: "Light Suit" },
  { index: 0x13, type: 0x1, name: "Iron Armor" },
  { index: 0x14, type: 0x1, name: "Thick Fur" },
  { index: 0x15, type: 0x1, name: "Zirconian Armor" },
  { index: 0x16, type: 0x1, name: "Diamond Armor" },
  { index: 0x17, type: 0x1, name: "Laconian Armor" },
  { index: 0x18, type: 0x1, name: "Frad Mantle" },
  { index: 0x19, type: 0x2, name: "Leather Shield" },
  { index: 0x1a, type: 0x2, name: "Bronze Shield" },
  { index: 0x1b, type: 0x2, name: "Iron Shield" },
  { index: 0x1c, type: 0x2, name: "Ceramic Shield" },
  { index: 0x1d, type: 0x2, name: "Gloves" },
  { index: 0x1e, type: 0x2, name: "Laser Shield" },
  { index: 0x1f, type: 0x2, name: "Mirror Shield" },
  { index: 0x20, type: 0x2, name: "Laconian Shield" },
  { index: 0x21, type: 0x5, name: "Land Rover" },
  { index: 0x22, type: 0x5, name: "Hovercraft" },
  { index: 0x23, type: 0x5, name: "Ice Digger" },
  { index: 0x24, type: 0x3, name: "Cola" },
  { index: 0x25, type: 0x3, name: "Burger" },
  { index: 0x26, type: 0x4, name: "Flute" },
  { index: 0x27, type: 0x4, name: "Flash" },
  { index: 0x28, type: 0x4, name: "Escaper" },
  { index: 0x29, type: 0x4, name: "Transfer" },
  { index: 0x2a, type: 0x4, name: "Magic Hat" },
  { index: 0x2b, type: 0x4, name: "Alsulin" },
  { index: 0x2c, type: 0x4, name: "Polymetryl" },
  { index: 0x2d, type: 0x4, name: "Dungeon Key" },
  { index: 0x2e, type: 0x4, name: "Sphere" },
  { index: 0x2f, type: 0x6, name: "Torch" },
  { index: 0x30, type: 0x6, name: "Prism" },
  { index: 0x31, type: 0x6, name: "Nuts" },
  { index: 0x32, type: 0x4, name: "Hapsby" },
  { index: 0x33, type: 0x6, name: "Roadpass" },
  { index: 0x34, type: 0x6, name: "Passport" },
  { index: 0x35, type: 0x6, name: "Compass" },
  { index: 0x36, type: 0x6, name: "Cake" },
  { index: 0x37, type: 0x6, name: "Letter" },
  { index: 0x38, type: 0x6, name: "Laconian Pot" },
  { index: 0x39, type: 0x6, name: "Magic Lamp" },
  { index: 0x3a, type: 0x6, name: "Amber Eye" },
  { index: 0x3b, type: 0x6, name: "Gas Shield" },
  { index: 0x3c, type: 0x6, name: "Crystal" },
  { index: 0x3d, type: 0x7, name: "Master System" },
  { index: 0x3e, type: 0x6, name: "Miracle Key" },
  { index: 0x3f, type: 0x7, name: "Zillion" },
  { index: 0x40, type: 0x7, name: "Secrets" },
];

export const armors: Resource = {};
export const items: Resource = {};
export const shields: Resource = {};
export const weapons: Resource = {};

export const itemsGroups: ResourceGroups = itemTypes.map((type) => ({
  name: type.name,
  options: [],
}));

itemList.forEach((item) => {
  items[item.index] = item.name;
  itemsGroups[item.type].options.push(item.index);

  switch (item.type) {
    case 0x0:
      weapons[item.index] = item.name;
      break;
    case 0x1:
      armors[item.index] = item.name;
      break;
    case 0x2:
      shields[item.index] = item.name;
      break;
  }
});

export const planetList = [
  { index: 0x0, name: "Palma" },
  { index: 0x1, name: "Motavia" },
  { index: 0x2, name: "Dezoris" },
];

// prettier-ignore
export const locationList = [
  { index: 0x00, planet: 0x0                  , coordinates: [ 77, 51], tileset: 0x0, name: "World Map" },
  { index: 0x01, planet: 0x1                  , coordinates: [ 92, 33], tileset: 0x1, name: "World Map" },
  { index: 0x02, planet: 0x2                  , coordinates: [ 36, 85], tileset: 0x2, name: "World Map" },
  { index: 0x04, planet: 0x0, churchIndex: 0x1, coordinates: [ 99, 33], tileset: 0x4, name: "Camineet" },
  { index: 0x05, planet: 0x0                  , coordinates: [ 36, 23], tileset: 0x4, name: "Palma's Spaceport" },
  { index: 0x06, planet: 0x0                  , coordinates: [ 28, 85], tileset: 0x4, name: "Parolit" },
  { index: 0x07, planet: 0x0, churchIndex: 0x2, coordinates: [ 34, 35], tileset: 0x5, name: "Gothic" },
  { index: 0x08, planet: 0x0                  , coordinates: [ 65, 25], tileset: 0x5, name: "Eppi" },
  { index: 0x09, planet: 0x0, churchIndex: 0x3, coordinates: [ 94, 19], tileset: 0x5, name: "Loar" },
  { index: 0x0a, planet: 0x0                  , coordinates: [ 17, 81], tileset: 0x5, name: "Abion" },
  { index: 0x0b, planet: 0x0                  , coordinates: [ 65, 65], tileset: 0x5, name: "Bortevo" },
  { index: 0x0c, planet: 0x0                  , coordinates: [ 24, 22], tileset: 0x6, name: "Drasgow" },
  { index: 0x0d, planet: 0x0                  , coordinates: [ 76, 65], tileset: 0x6, name: "Scion" },
  { index: 0x0e, planet: 0x1, churchIndex: 0x4, coordinates: [ 17, 35], tileset: 0x7, name: "Paseo" },
  { index: 0x0f, planet: 0x1, churchIndex: 0x5, coordinates: [ 59, 11], tileset: 0x7, name: "Uzo" },
  { index: 0x10, planet: 0x1                  , coordinates: [ 22, 57], tileset: 0x7, name: "Motavia's Spaceport" },
  { index: 0x11, planet: 0x1, churchIndex: 0x6, coordinates: [ 74, 73], tileset: 0x7, name: "Casba" },
  { index: 0x12, planet: 0x1                  , coordinates: [114, 67], tileset: 0x7, name: "Sopia" },
  { index: 0x13, planet: 0x2                  , coordinates: [ 19, 18], tileset: 0x8, name: "Skure (Outside)" },
  { index: 0x14, planet: 0x2                  , coordinates: [ 49, 19], tileset: 0x8, name: "Twintown (Outside)" },
  { index: 0x15, planet: 0x2, churchIndex: 0x8, coordinates: [ 89, 34], tileset: 0x9, name: "Skure" },
  { index: 0x16, planet: 0x2, churchIndex: 0x7, coordinates: [ 36, 11], tileset: 0x9, name: "Twintown" },
  { index: 0x17, planet: 0x0                  , coordinates: [ 23, 34], tileset: 0xa, name: "Air Castle" },
];

export const churches: Resource = {};
export const locations: Resource = {};

export const churchesGroups: ResourceGroups = planetList.map((planet) => ({
  name: planet.name,
  options: [],
}));
export const locationsGroups: ResourceGroups = planetList.map((planet) => ({
  name: planet.name,
  options: [],
}));

locationList.forEach((location) => {
  locations[location.index] = location.name;
  locationsGroups[location.planet].options.push(location.index);

  if (location.churchIndex) {
    churches[location.churchIndex] = location.name;
    churchesGroups[location.planet].options.push(location.churchIndex);
  }
});
