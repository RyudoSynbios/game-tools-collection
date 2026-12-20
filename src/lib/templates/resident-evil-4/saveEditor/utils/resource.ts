import type { Resource, ResourceGroups } from "$lib/types";

const itemTypes = [
  { index: 0x0, name: "Weapons" },
  { index: 0x1, name: "Weapon Parts" },
  { index: 0x2, name: "Ammo" },
  { index: 0x3, name: "Medicines" },
  { index: 0x4, name: "Special Items" },
  { index: 0x5, name: "Key Items" },
  { index: 0x6, name: "Treasures" },
  { index: 0x7, name: "Bottle Caps" },
  { index: 0x8, name: "Files" },
];

// prettier-ignore
export const itemList = [
  { index: 0x38, type: 0x0              , order: 0, name: "Combat Knife" },
  { index: 0x0d, type: 0x0              , order: 0, name: "Krauser's Knife" },
  { index: 0x23, type: 0x0              , order: 0, name: "Handgun" },
  { index: 0x24, type: 0x0              , order: 0, name: "Handgun w/ Silencer" },
  { index: 0x25, type: 0x0              , order: 0, name: "Red9" },
  { index: 0x26, type: 0x0              , order: 0, name: "Red9 w/ Stock" },
  { index: 0x21, type: 0x0              , order: 0, name: "Punisher" }, // TODO:
  { index: 0x40, type: 0x0              , order: 0, name: "Punisher" }, // TODO:
  { index: 0x22, type: 0x0              , order: 0, name: "Punisher w/ Silencer" },
  { index: 0x27, type: 0x0              , order: 0, name: "Blacktail" },
  { index: 0x28, type: 0x0              , order: 0, name: "Blacktail w/ Silencer" },
  { index: 0x03, type: 0x0              , order: 0, name: "Matilda" },
  { index: 0x29, type: 0x0              , order: 0, name: "Broken Butterfly" },
  { index: 0x2a, type: 0x0              , order: 0, name: "Killer7" },
  { index: 0x2b, type: 0x0              , order: 0, name: "Killer7 w/ Silencer" },
  { index: 0x37, type: 0x0              , order: 0, name: "Handcannon" },
  { index: 0x2c, type: 0x0              , order: 0, name: "Shotgun" },
  { index: 0x94, type: 0x0              , order: 0, name: "Riot Gun" },
  { index: 0x2d, type: 0x0              , order: 0, name: "Striker" },
  { index: 0x2e, type: 0x0              , order: 0, name: "Rifle" },
  { index: 0x6b, type: 0x0              , order: 0, name: "Rifle + Scope" },
  { index: 0x99, type: 0x0              , order: 0, name: "Rifle w/ Infrared Scope" },
  { index: 0x2f, type: 0x0              , order: 0, name: "Rifle (semi-auto)" },
  { index: 0x6c, type: 0x0              , order: 0, name: "Rifle (semi-auto) w/ Scope" },
  { index: 0x51, type: 0x0              , order: 0, name: "Rifle (semi-auto) w/ Infrared Scope" },
  { index: 0x30, type: 0x0              , order: 0, name: "TMP" },
  { index: 0x31, type: 0x0              , order: 0, name: "TMP w/ Silencer" },
  { index: 0x32, type: 0x0              , order: 0, name: "TMP w/ Stock" },
  { index: 0x33, type: 0x0              , order: 0, name: "TMP w/ Silencer & Stock" },
  { index: 0x3e, type: 0x0              , order: 0, name: "Custom TMP" },
  { index: 0x36, type: 0x0              , order: 0, name: "Mine Thrower" },
  { index: 0xab, type: 0x0              , order: 0, name: "Mine Thrower + Scope" },
  { index: 0x34, type: 0x0              , order: 0, name: "Chicago Typewriter" },
  { index: 0x35, type: 0x0              , order: 0, name: "Rocket Launcher" },
  { index: 0x17, type: 0x0              , order: 0, name: "Rocket Launcher (Special)" },
  { index: 0x6d, type: 0x0              , order: 0, name: "Infinite Launcher" },
  { index: 0x52, type: 0x0              , order: 0, name: "Krauser's Bow" },
  { index: 0x0e, type: 0x0              , order: 0, name: "Flash Grenade" },
  { index: 0x01, type: 0x0              , order: 0, name: "Hand Grenade" },
  { index: 0x02, type: 0x0              , order: 0, name: "Incendiary Grenade" },

  { index: 0x3f, type: 0x1              , order: 0, name: "Silencer (Handgun)" },
  { index: 0x44, type: 0x1              , order: 0, name: "Scope (Rifle)" },
  { index: 0x45, type: 0x1              , order: 0, name: "Scope (semi-auto rifle)" },
  { index: 0xaa, type: 0x1              , order: 0, name: "Scope (Mine Thrower)" },
  { index: 0xc5, type: 0x0              , order: 0, name: "Infrared Scope" },
  { index: 0x42, type: 0x1              , order: 0, name: "Stock (Red9)" },
  { index: 0x43, type: 0x1              , order: 0, name: "Stock (TMP)" },

  { index: 0x04, type: 0x2              , order: 0, name: "Handgun Ammo" },
  { index: 0x00, type: 0x2              , order: 0, name: "Magnum Ammo" },
  { index: 0x1a, type: 0x2              , order: 0, name: "Handcannon Ammo" },
  { index: 0x18, type: 0x2              , order: 0, name: "Shotgun Shells" },
  { index: 0x07, type: 0x2              , order: 0, name: "Rifle Ammo" },
  { index: 0xa0, type: 0x2              , order: 0, name: "Rifle Ammo (Infrared)" },
  { index: 0x20, type: 0x2              , order: 0, name: "TMP Ammo" },
  { index: 0x46, type: 0x0              , order: 0, name: "Mine-Darts" },
  { index: 0x47, type: 0x0              , order: 0, name: "Mine-Darts (Homing)" },
  { index: 0x6a, type: 0x2              , order: 0, name: "Chicago Typewriter Ammo" },
  { index: 0x72, type: 0x0              , order: 0, name: "Arrows" },

  { index: 0x06, type: 0x3              , order: 0, name: "Green Herb" },
  { index: 0x12, type: 0x3              , order: 0, name: "Green Herb (x2)" },
  { index: 0x13, type: 0x3              , order: 0, name: "Green Herb (x3)" },
  { index: 0x19, type: 0x3              , order: 0, name: "Red Herb" },
  { index: 0x1c, type: 0x3              , order: 0, name: "Yellow Herb" },
  { index: 0x14, type: 0x3              , order: 0, name: "Mixed Herbs (G+R)" },
  { index: 0x16, type: 0x3              , order: 0, name: "Mixed Herbs (G+Y)" },
  { index: 0xa8, type: 0x3              , order: 0, name: "Mixed Herbs (R+Y)" },
  { index: 0x15, type: 0x3              , order: 0, name: "Mixed Herbs (G+R+Y)" },
  { index: 0x05, type: 0x3              , order: 0, name: "First Aid Spray" },
  { index: 0x08, type: 0x3              , order: 0, name: "Chicken Egg" },
  { index: 0x09, type: 0x3              , order: 0, name: "Brown Chicken Egg" },
  { index: 0x0a, type: 0x3              , order: 0, name: "Gold Chicken Egg" },
  { index: 0x95, type: 0x3              , order: 0, name: "Black Bass" },
  { index: 0x97, type: 0x3              , order: 0, name: "Black Bass (L)" },

  { index: 0x7c, type: 0x4, subtype: 0x0, order: 0, name: "Attache Case S" },
  { index: 0x7d, type: 0x4, subtype: 0x0, order: 0, name: "Attache Case M" },
  { index: 0x7e, type: 0x4, subtype: 0x0, order: 0, name: "Attache Case L" },
  { index: 0x7f, type: 0x4, subtype: 0x0, order: 0, name: "Attache Case XL" },
  { index: 0x54, type: 0x4, subtype: 0x1, order: 0, name: "Treasure Map (Castle)" },
  { index: 0x55, type: 0x4, subtype: 0x1, order: 0, name: "Treasure Map (Island)" },
  { index: 0xa9, type: 0x4, subtype: 0x1, order: 0, name: "Treasure Map (Village)" },
  { index: 0xfe, type: 0x4, subtype: 0x2, order: 0, name: "Tactical Vest" },

  { index: 0xa4, type: 0x5              , order: 0, name: "Emblem (Right half)" },
  { index: 0xa5, type: 0x5              , order: 0, name: "Emblem (Left half)" },
  { index: 0xa6, type: 0x5              , order: 0, name: "Hexagonal Emblem" },
  { index: 0x3b, type: 0x5              , order: 0, name: "Insignia Key" },
  { index: 0x3c, type: 0x5              , order: 0, name: "Round Insignia" },
  { index: 0x8b, type: 0x5              , order: 0, name: "Old Key" },
  { index: 0x8c, type: 0x5              , order: 0, name: "Camp Key" },
  { index: 0x3d, type: 0x5              , order: 0, name: "False Eye" },
  { index: 0xc4, type: 0x5              , order: 0, name: "Platinum Sword" },
  { index: 0x80, type: 0x5              , order: 0, name: "Golden Sword" },
  { index: 0xa7, type: 0x5              , order: 0, name: "Castle Gate Key" },
  { index: 0xc3, type: 0x5              , order: 0, name: "Prison Key" },
  { index: 0xa3, type: 0x5              , order: 0, name: "Gallery Key" },
  { index: 0x1f, type: 0x5              , order: 0, name: "Goat Ornament" },
  { index: 0x1e, type: 0x5              , order: 0, name: "Lion Ornament" },
  { index: 0x39, type: 0x5              , order: 0, name: "Serpent Ornament" },
  { index: 0x69, type: 0x5              , order: 0, name: "Moonstone (Left half)" },
  { index: 0x3a, type: 0x5              , order: 0, name: "Moonstone (Right half)" },
  { index: 0x7a, type: 0x5              , order: 0, name: "Blue Moonstone" },
  { index: 0x1d, type: 0x5              , order: 0, name: "Stone Tablet" },
  { index: 0x0f, type: 0x5              , order: 0, name: "Salazar Family Insignia" },
  { index: 0x6e, type: 0x5              , order: 0, name: "King's Grail" },
  { index: 0x6f, type: 0x5              , order: 0, name: "Queen's Grail" },
  { index: 0x8d, type: 0x5              , order: 0, name: "Dynamite" },
  { index: 0x7b, type: 0x5              , order: 0, name: "Key to the Mine" },
  { index: 0x82, type: 0x5              , order: 0, name: "Stone of Sacrifice" },
  { index: 0x84, type: 0x5              , order: 0, name: "Freezer Card Key" },
  { index: 0x92, type: 0x5              , order: 0, name: "Waste Disposal Card Key" },
  { index: 0x83, type: 0x5              , order: 0, name: "Storage Room Card Key" },
  { index: 0x85, type: 0x5              , order: 0, name: "Piece of the Holy Beast, Panther" },
  { index: 0x87, type: 0x5              , order: 0, name: "Piece of the Holy Beast, Eagle" },
  { index: 0x86, type: 0x5              , order: 0, name: "Piece of the Holy Beast, Serpent" },
  { index: 0x74, type: 0x5              , order: 0, name: "Emergency Lock Card Key" },
  { index: 0x88, type: 0x5              , order: 0, name: "Jet-ski Key" },

  { index: 0x57, type: 0x6, subtype: 0x0, order: 0, name: "Spinel" },
  { index: 0x56, type: 0x6, subtype: 0x0, order: 0, name: "Velvet Blue" },
  { index: 0xa1, type: 0x6, subtype: 0x0, order: 0, name: "Emerald" },
  { index: 0x77, type: 0x6, subtype: 0x0, order: 0, name: "Ruby" },
  { index: 0x89, type: 0x6, subtype: 0x0, order: 0, name: "Dirty Pearl Pendant" },
  { index: 0x58, type: 0x6, subtype: 0x0, order: 0, name: "Pearl Pendant" },
  { index: 0x8a, type: 0x6, subtype: 0x0, order: 0, name: "Dirty Brass Pocket Watch" },
  { index: 0x59, type: 0x6, subtype: 0x0, order: 0, name: "Brass Pocket Watch" },
  { index: 0x5a, type: 0x6, subtype: 0x0, order: 0, name: "Elegant Headdress" },
  { index: 0x5b, type: 0x6, subtype: 0x0, order: 0, name: "Antique Pipe" },
  { index: 0x5c, type: 0x6, subtype: 0x0, order: 0, name: "Gold Bangle w/ Pearls" },
  { index: 0x5d, type: 0x6, subtype: 0x0, order: 0, name: "Amber Ring" },
  { index: 0x5f, type: 0x6, subtype: 0x1, order: 0, name: "Green Catseye" },
  { index: 0x60, type: 0x6, subtype: 0x1, order: 0, name: "Red Catseye" },
  { index: 0x61, type: 0x6, subtype: 0x1, order: 0, name: "Yellow Catseye" },
  { index: 0x5e, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein" },
  { index: 0x62, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (G)" },
  { index: 0x63, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (R)" },
  { index: 0x64, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (Y)" },
  { index: 0x65, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (G,R)" },
  { index: 0x66, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (G,Y)" },
  { index: 0x67, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (R,Y)" },
  { index: 0x68, type: 0x6, subtype: 0x2, order: 0, name: "Beerstein w/ (G,R,Y)" },
  { index: 0xb9, type: 0x6, subtype: 0x3, order: 0, name: "Green Eye" },
  { index: 0xba, type: 0x6, subtype: 0x3, order: 0, name: "Red Eye" },
  { index: 0xbb, type: 0x6, subtype: 0x3, order: 0, name: "Blue Eye" },
  { index: 0xb8, type: 0x6, subtype: 0x4, order: 0, name: "Butterfly Lamp" },
  { index: 0xbc, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (G)" },
  { index: 0xbd, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (R)" },
  { index: 0xbe, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (B)" },
  { index: 0xbf, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (G,R)" },
  { index: 0xc0, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (G,B)" },
  { index: 0xc1, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (R,B)" },
  { index: 0xc2, type: 0x6, subtype: 0x4, order: 0, name: "Butterefly Lamp w/ (R,G,B)" },
  { index: 0xc7, type: 0x6, subtype: 0x5, order: 0, name: "Green Gem" },
  { index: 0xc8, type: 0x6, subtype: 0x5, order: 0, name: "Red Gem" },
  { index: 0xc9, type: 0x6, subtype: 0x5, order: 0, name: "Purple Gem" },
  { index: 0xc6, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask" },
  { index: 0xca, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (G)" },
  { index: 0xcb, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (R)" },
  { index: 0xcc, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (P)" },
  { index: 0xcd, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (G,R)" },
  { index: 0xce, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (G,P)" },
  { index: 0xcf, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (R,P)" },
  { index: 0xd0, type: 0x6, subtype: 0x6, order: 0, name: "Elegant Mask w/ (R,G,P)" },
  { index: 0x8f, type: 0x6, subtype: 0x7, order: 0, name: "Gold Bangle" },
  { index: 0x98, type: 0x6, subtype: 0x7, order: 0, name: "Illuminados Pendant" },
  { index: 0x70, type: 0x6, subtype: 0x7, order: 0, name: "Staff of Royalty" },
  { index: 0x93, type: 0x6, subtype: 0x7, order: 0, name: "Elegant Chessboard" },
  { index: 0x90, type: 0x6, subtype: 0x7, order: 0, name: "Elegant Perfume Bottle" },
  { index: 0x91, type: 0x6, subtype: 0x7, order: 0, name: "Mirror w/ Pearls & Rubies" },
  { index: 0x96, type: 0x6, subtype: 0x7, order: 0, name: "Hourglass w/ gold decor" },
  { index: 0x9b, type: 0x6, subtype: 0x8, order: 0, name: "Crown Jewel" },
  { index: 0x9c, type: 0x6, subtype: 0x8, order: 0, name: "Royal Insignia" },
  { index: 0x9a, type: 0x6, subtype: 0x9, order: 0, name: "Crown" },
  { index: 0x9d, type: 0x6, subtype: 0x9, order: 0, name: "Crown with Jewels" },
  { index: 0x9e, type: 0x6, subtype: 0x9, order: 0, name: "Crown with an insignia" },
  { index: 0x9f, type: 0x6, subtype: 0x9, order: 0, name: "Salazar Family Crown" },
  { index: 0xd2, type: 0x6, subtype: 0xa, order: 0, name: "Green Stone of Judgment" },
  { index: 0xd3, type: 0x6, subtype: 0xa, order: 0, name: "Red Stone of Faith" },
  { index: 0xd4, type: 0x6, subtype: 0xa, order: 0, name: "Blue Stone of Treason" },
  { index: 0xd1, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx" },
  { index: 0xd5, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (G)" },
  { index: 0xd6, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (R)" },
  { index: 0xd7, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (B)" },
  { index: 0xd8, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (G,R)" },
  { index: 0xd9, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (G,B)" },
  { index: 0xda, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (R,B)" },
  { index: 0xdb, type: 0x6, subtype: 0xb, order: 0, name: "Golden Lynx w/ (G,R,B)" },

  { index: 0xa2, type: 0x7              , order: 0, name: "Bottle Caps" },
  { index: 0xdc, type: 0x7              , order: 0, name: "Leon w/ rocket launcher" },
  { index: 0xdd, type: 0x7              , order: 0, name: "Leon w/ shotgun" },
  { index: 0xde, type: 0x7              , order: 0, name: "Leon w/ handgun" },
  { index: 0xdf, type: 0x7              , order: 0, name: "Ashley Graham" },
  { index: 0xe0, type: 0x7              , order: 0, name: "Luis Sera" },
  { index: 0xf0, type: 0x7              , order: 0, name: "Ada Wong" },
  { index: 0xe1, type: 0x7              , order: 0, name: "Don Jose" },
  { index: 0xe2, type: 0x7              , order: 0, name: "Don Diego" },
  { index: 0xe3, type: 0x7              , order: 0, name: "Don Estéban" },
  { index: 0xe4, type: 0x7              , order: 0, name: "Don Manuel" },
  { index: 0xe5, type: 0x7              , order: 0, name: "Dr. Salvador" },
  { index: 0xf1, type: 0x7              , order: 0, name: "Bella Sisters" },
  { index: 0xe6, type: 0x7              , order: 0, name: "Merchant" },
  { index: 0xe7, type: 0x7              , order: 0, name: "Zealot w/ scythe" },
  { index: 0xe8, type: 0x7              , order: 0, name: "Zealot w/ shield" },
  { index: 0xe9, type: 0x7              , order: 0, name: "Zealot w/ bowgun" },
  { index: 0xea, type: 0x7              , order: 0, name: "Leader Zealot" },
  { index: 0xf2, type: 0x7              , order: 0, name: "Don Pedro" },
  { index: 0xeb, type: 0x7              , order: 0, name: "Soldier w/ dynamite" },
  { index: 0xec, type: 0x7              , order: 0, name: "Soldier w/ stun-rod" },
  { index: 0xed, type: 0x7              , order: 0, name: "Soldier w/ Hammer" },
  { index: 0xee, type: 0x7              , order: 0, name: "Isabel" },
  { index: 0xef, type: 0x7              , order: 0, name: "Maria" },
  { index: 0xf3, type: 0x7              , order: 0, name: "J.J." },

  { index: 0xac, type: 0x8, subtype: 0x0, order: 0, name: "Playing Manual 1" },
  { index: 0xad, type: 0x8, subtype: 0x0, order: 0, name: "Info on Ashley" },
  { index: 0xae, type: 0x8, subtype: 0x0, order: 0, name: "Playing Manual 2" },
  { index: 0xaf, type: 0x8, subtype: 0x0, order: 0, name: "Alert Order" },
  { index: 0xb0, type: 0x8, subtype: 0x0, order: 0, name: "About the Blue Medallions" },
  { index: 0xb1, type: 0x8, subtype: 0x0, order: 0, name: "Chief's Note" },
  { index: 0xb2, type: 0x8, subtype: 0x0, order: 0, name: "Closure of the Church" },
  { index: 0xb3, type: 0x8, subtype: 0x0, order: 0, name: "Anonymous Letter" },
  { index: 0xb4, type: 0x8, subtype: 0x0, order: 0, name: "Playing Manual 3" },
  { index: 0xb5, type: 0x8, subtype: 0x0, order: 0, name: "Sera and the 3rd Party" },
  { index: 0xb6, type: 0x8, subtype: 0x0, order: 0, name: "Two Routes" },
  { index: 0xb7, type: 0x8, subtype: 0x0, order: 0, name: "Village's Last Defense" },
  { index: 0x48, type: 0x8, subtype: 0x1, order: 0, name: "Capture Luis Sera" },
  { index: 0x49, type: 0x8, subtype: 0x1, order: 0, name: "Target Practice" },
  { index: 0x4a, type: 0x8, subtype: 0x1, order: 0, name: "Luis' Memo" },
  { index: 0x4b, type: 0x8, subtype: 0x1, order: 0, name: "Castellan Memo" },
  { index: 0x4d, type: 0x8, subtype: 0x1, order: 0, name: "Butler's Memo" },
  { index: 0x4e, type: 0x8, subtype: 0x1, order: 0, name: "Sample Retrieved" },
  { index: 0x4f, type: 0x8, subtype: 0x1, order: 0, name: "Ritual Preparation" },
  { index: 0x50, type: 0x8, subtype: 0x1, order: 0, name: "Luis' Memo 2" },
  { index: 0xf4, type: 0x8, subtype: 0x1, order: 0, name: "Letter from Ada" },
  { index: 0x4c, type: 0x8, subtype: 0x1, order: 0, name: "Female Intruder" },
  { index: 0xf5, type: 0x8, subtype: 0x2, order: 0, name: "Luis' Memo 3" },
  { index: 0xf6, type: 0x8, subtype: 0x2, order: 0, name: "Paper Airplane" },
  { index: 0xf7, type: 0x8, subtype: 0x2, order: 0, name: "Our Plan" },
  { index: 0xf8, type: 0x8, subtype: 0x2, order: 0, name: "Luis' Memo 4" },
  { index: 0xf9, type: 0x8, subtype: 0x2, order: 0, name: "Krauser's Note" },
  { index: 0xfa, type: 0x8, subtype: 0x2, order: 0, name: "Luis' Memo 5" },
  { index: 0xfb, type: 0x8, subtype: 0x2, order: 0, name: "Our Mission" },

  // ! { index: 0x0b, type: 0x0, order: 0, name: "aaa" },
  // { index: 0x0c, type: 0x0, order: 0, name: "Plaga Sample" },
  // ! { index: 0x10, type: 0x0, order: 0, name: "aaa" },
  // ! { index: 0x11, type: 0x0, order: 0, name: "aaa" },
  // { index: 0x1b, type: 0x0, order: 0, name: "Wristwatch" },
  // ! { index: 0x41, type: 0x0, order: 0, name: "aaa" },
  // ! { index: 0x53, type: 0x0, order: 0, name: "aaa" },
  // { index: 0x71, type: 0x0, order: 0, name: "Gold Bars" },
  // { index: 0x73, type: 0x0, order: 0, name: "Bonus Time" },
  // { index: 0x75, type: 0x0, order: 0, name: "Bonus Points" },
  // ! { index: 0x76, type: 0x0, order: 0, name: "aaa" },
  // { index: 0x78, type: 0x0, order: 0, name: "Treasure Box (S)" },
  // { index: 0x79, type: 0x0, order: 0, name: "Treasure Box (L)" },
  // { index: 0x81, type: 0x0, order: 0, name: "Guitar Case" },
  // ! { index: 0x8e, type: 0x0, order: 0, name: "aaa" },
  // ! { index: 0xfc, type: 0x0, order: 0, name: "aaa" },
  // ! { index: 0xfd, type: 0x0, order: 0, name: "aaa" },
  // ! { index: 0xff, type: 0x0, order: 0, name: "aaa" },
].sort((a, b) => a.order - b.order);

export const items: Resource = {};
export const itemsGroups: ResourceGroups = itemTypes
  .filter((type) => type.index <= 0x3)
  .map((type) => ({
    name: type.name,
    options: [],
  }));
export const itemsOrder: number[] = [0xffff];

itemList
  .filter((item) => item.type <= 0x3)
  .forEach((item) => {
    items[item.index] = item.name;
    itemsGroups[item.type].options.push(item.index);
    itemsOrder.push(item.index);
  });

export const locationList = [
  // # Village
  // 00000100 > Hunter's Lodge                 > -54312.06641 -377.0896606 -14754.25391 1.686769009
  // 00000113 > Farm                           > -42093.54297 18.26470947 -3000.666504 -1.634656429
  // 00000106 > Homestead Ruins                > 140529.1094 -9240.001953 -41242.95703 2.691137314       > Old House Front Room - Village Farm, Homestead Ruins & Abandoned Cabin
  // 00000104 > Valley Storage Building        > -10245.70996 -0.004272460938 5609.246582 0.4730554521
  // 00000105 > Village Chief's Manor          > 15624.19434 3151.530518 6243.74707 0.3062502444
  // 00000112 > Town Hall                      > -15906.2334 -0.001220703125 -15506.97656 -0.2949285209
  // 0000010E > Quarry Merchant Hideout        > -55231.65625 -13516.08398 30001.13867 -2.136284113
  // 0000010A > Lake: Entry Path Shack         > -67863.67969 99.9967041 28085.10156 1.372741699
  // 0000011B > Lake: South Dock Shack         > 128447.2109 -175.0002747 172504.3281 -0.2349474132
  // 0000011C > Two Gates Place                > 120319.1875 76.01812744 -41030.05859 -0.5906977654      > Merchant Shed - Village Farm, Homestead Ruins & Abandoned Cabin
  // 0000010F > Storage Building               > -2189.096191 -0.001220703125 38207.69141 -2.461964846
  // 0000010F > Gondola Exit Path              > 38698.57422 -31223.10547 -164005.0312 -1.560226321
  // # Castle
  // 00000200 > Entrance Courtyard             > 88129.3125 10118.08594 -62263.16016 2.643461943
  // 00000203 > Audience Hall                  > 3344.989014 2000.000366 -29383.64258 2.746753931
  // 00000204 > Hall of Rites                  > 964.887146 -0.000732421875 -30242.91016 2.657409906
  // 0000020A > Windowed Passage               > 1572.887695 11.56671143 -4096.29248 1.597109199
  // 0000020B > Courtyard Lounge               > 31605 3999.995605 9034.772461 1.585283756
  // 0000020F > Connecting Passage             > 86472.19531 5499.996094 44875.25 -0.28126055
  // 0000020D > Servant's Hallway              > -18601.10352 -0.00341796875 -212.9033051 -0.04430174083
  // 00000210 > Dragon Hall Access             > -3175.624023 0.001220703125 -11936.20801 -3.087867975
  // 00000211 > Main Gallery                   > 13196.90625 -0.07403564453 28176.00391 -1.414964318
  // 00000214 > Ballroom                       > 1001.975891 1505.127197 42366.64844 -0.1478150189       > Ballroom Merchant Room - Castle Bailey 3
  // 00000214 > Throne Room Crossing           > 1724.726929 5.13482666 -24614.9082 2.848390579          > Throne Room Crossing - Castle Bailey 3
  // 00000229 > Pit                            > -4056.85498 -16330.92188 3395.355469 -3.124613523
  // 00000220 > Mine Entrance                  > 3777.824219 0.00048828125 -6000.043457 2.222670078
  // 00000225 > Merchant Shack                 > -19312.20898 1499.99707 -1793.127075 1.353222847
  // 00000226 > Cathedral Entrance Passage     > -1887.347656 5000 12793.16992 2.427904129
  // 00000227 > Tower 5F                       > -2636.830811 39499.98438 18683.43945 -2.429738045
  // 0000022A > Docks                          > 34926.55859 -8500 -38358.75391 -1.374896288
  // # Island
  // 00000301 > Research Facility Approach     > 26220.64062 -6000.003906 -25115.12305 0.2761992812
  // 00000306 > Stairway Passage               > -3474.320312 0.5796508789 -1736.845337 -1.805726886
  // 0000030E > Cupboard                       > -1731.712036 -2173.422363 19081.58203 -0.2303834558
  // 00000312 > Waste Disposal                 > -9065.058594 -0.002990722656 27131.62305 -1.696997046
  // 00000315 > Altar Room                     > -13687.03711 76.73175049 -8277.351562 -1.570842624
  // 0000031A > Cave                           > 37610.85156 -3187.500977 8459.323242 -0.7376170158
  // 0000031D > Underground Passage            > 35638.75391 -12979.24023 -44584.42188 -3.078867912
  // 00000320 > Commando Base Entrance Path    > 28224.90625 6048.230469 62084.50781 3.132826328
  // 00000326 > Cell Wing                      > -5821.557617 3242.062256 -9036.394531 0.03621952981
  // 00000331 > Construction Site              > -37143.94531 6375.054688 37384.29688 -0.1101350859
  // # Chapters
  // 00000104 > 1-1 Chapter End                > -3442.602539 -0.003387451172 12338.32227 -1.580531478
  // 00000105 > 1-2 Chapter End                > 5847.858398 6344.184082 2087.891602 -0.7830321789
  // 0000011B > 1-3 Chapter End                > 125762.1484 -175.0049133 171957.0156 1.502873659
  //
  // 00000117 > 2-1 Chapter End                > 9155.970703 -2507 2885.091309 -0.4613400102
  // 0000011C > 2-2 Chapter End                > 107390.7031 4.123168945 -51286.23438 -1.941954494
  // 00000117 > 2-3 Chapter End                > 82727.50781 10118.08105 -51544.25 2.92999649
  //
  // 00000204 > 3-1 Chapter End                > 124.281311 -0.002197265625 -51745.47266 -2.656827688
  // 0000020B > 3-2 Chapter End                > 32128.60938 3999.997559 1743.325439 -2.864857674
  // 0000020F > 3-3 Chapter End                > -8693.65918 7999.99707 -9546.191406 0.8103544116
  // 00000206 > 3-4 Chapter End                > -129.0283203 8000.000977 8000.000977 1.288206577
  //
  // 00000220 > 4-1 Chapter End                > 1660.820435 1162.075806 7852.481445 -2.161247969
  // 00000225 > 4-2 Chapter End                > -31908.64648 1946.171143 -204.2736511 -2.835564613
  // 00000226 > 4-3 Chapter End                > -3506.69873 4999.999023 21664.85352 3.063234091
  // 00000300 > 4-4 Chapter End                > 28979.01758 -17000.00391 -41165.47656 -2.433803558
  //
  // 0000030C > 5-1 Chapter End                > 8137.395508 -0.001708984375 -2169.750244 1.570796371
  // 00000316 > 5-2 Chapter End                > 764.5604248 34.87072754 -3105.974609 -0.8609912395
  // 00000320 > 5-3 Chapter End                > 30090.39453 6048.237305 68741.3125 -2.815255165
  // 00000330 > 5-4 Chapter End                > 7806 -4649 7377 -1.659999967
  //
  // 00000333 > New Round                      > 36910.78125 4000 -6869.25 1.715162635
];

export const mercenariesStageList = [
  { index: 0x0, name: "Village" },
  { index: 0x1, name: "Castle" },
  { index: 0x2, name: "Island" },
  { index: 0x3, name: "Dock" },
];
