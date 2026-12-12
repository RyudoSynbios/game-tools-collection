import { getPokemonList } from "$lib/utils/pokemon/pokemon";

import type { Resource } from "$lib/types";

const itemTypes = [
  // { index: 0x0, name: "Poké Balls" },
  // { index: 0x1, name: "Medicine" },
  // { index: 0x2, name: "Berries" },
  // { index: 0x3, name: "Apricorns" },
  // { index: 0x4, name: "Battle Items" },
  // { index: 0x5, name: "Vitamins" },
  // { index: 0x6, name: "Evolution Items" },
  // { index: 0x7, name: "Held Items" },
  // { index: 0x8, name: "Mails" },
  // { index: 0x9, name: "Miscellaneous" },
  // { index: 0xa, name: "Key Items" },
  // { index: 0xb, name: "TMs" },
  // { index: 0xc, name: "HMs" },
];

export const itemList = [
  // { index: 0x01, location: 0x1, type: 0x0, order:  11, name: "Master Ball" },
  // # { index: 0x000, name: "-" },
  // { index: 0x001, name: "MASTER BALL" },
  // { index: 0x002, name: "ULTRA BALL" },
  // { index: 0x003, name: "GREAT BALL" },
  // { index: 0x004, name: "POKé BALL" },
  // { index: 0x005, name: "SAFARI BALL" },
  // { index: 0x006, name: "NET BALL" },
  // { index: 0x007, name: "DIVE BALL" },
  // { index: 0x008, name: "NEST BALL" },
  // { index: 0x009, name: "REPEAT BALL" },
  // { index: 0x00a, name: "TIMER BALL" },
  // { index: 0x00b, name: "LUXURY BALL" },
  // { index: 0x00c, name: "PREMIER BALL" },
  // { index: 0x00d, name: "POTION" },
  // { index: 0x00e, name: "ANTIDOTE" },
  // { index: 0x00f, name: "BURN HEAL" },
  // { index: 0x010, name: "ICE HEAL" },
  // { index: 0x011, name: "AWAKENING" },
  // { index: 0x012, name: "PARLYZ HEAL" },
  // { index: 0x013, name: "FULL RESTORE" },
  // { index: 0x014, name: "MAX POTION" },
  // { index: 0x015, name: "HYPER POTION" },
  // { index: 0x016, name: "SUPER POTION" },
  // { index: 0x017, name: "FULL HEAL" },
  // { index: 0x018, name: "REVIVE" },
  // { index: 0x019, name: "MAX REVIVE" },
  // { index: 0x01a, name: "FRESH WATER" },
  // { index: 0x01b, name: "SODA POP" },
  // { index: 0x01c, name: "LEMONADE" },
  // { index: 0x01d, name: "MOOMOO MILK" },
  // { index: 0x01e, name: "ENERGYPOWDER" },
  // { index: 0x01f, name: "ENERGY ROOT" },
  // { index: 0x020, name: "HEAL POWDER" },
  // { index: 0x021, name: "REVIVAL HERB" },
  // { index: 0x022, name: "ETHER" },
  // { index: 0x023, name: "MAX ETHER" },
  // { index: 0x024, name: "ELIXIR" },
  // { index: 0x025, name: "MAX ELIXIR" },
  // { index: 0x026, name: "LAVA COOKIE" },
  // { index: 0x027, name: "BLUE FLUTE" },
  // { index: 0x028, name: "YELLOW FLUTE" },
  // { index: 0x029, name: "RED FLUTE" },
  // { index: 0x02a, name: "BLACK FLUTE" },
  // { index: 0x02b, name: "WHITE FLUTE" },
  // { index: 0x02c, name: "BERRY JUICE" },
  // { index: 0x02d, name: "SACRED ASH" },
  // { index: 0x02e, name: "SHOAL SALT" },
  // { index: 0x02f, name: "SHOAL SHELL" },
  // { index: 0x030, name: "RED SHARD" },
  // { index: 0x031, name: "BLUE SHARD" },
  // { index: 0x032, name: "YELLOW SHARD" },
  // { index: 0x033, name: "GREEN SHARD" },
  // { index: 0x03f, name: "HP UP" },
  // { index: 0x040, name: "PROTEIN" },
  // { index: 0x041, name: "IRON" },
  // { index: 0x042, name: "CARBOS" },
  // { index: 0x043, name: "CALCIUM" },
  // { index: 0x044, name: "RARE CANDY" },
  // { index: 0x045, name: "PP UP" },
  // { index: 0x046, name: "ZINC" },
  // { index: 0x047, name: "PP MAX" },
  // { index: 0x049, name: "GUARD SPEC" },
  // { index: 0x04a, name: "DIRE HIT" },
  // { index: 0x04b, name: "X ATTACK" },
  // { index: 0x04c, name: "X DEFEND" },
  // { index: 0x04d, name: "X SPEED" },
  // { index: 0x04e, name: "X ACCURACY" },
  // { index: 0x04f, name: "X SPECIAL" },
  // { index: 0x050, name: "POKé DOLL" },
  // { index: 0x051, name: "FLUFFY TAIL" },
  // { index: 0x053, name: "SUPER REPEL" },
  // { index: 0x054, name: "MAX REPEL" },
  // { index: 0x055, name: "ESCAPE ROPE" },
  // { index: 0x056, name: "REPEL" },
  // { index: 0x05d, name: "SUN STONE" },
  // { index: 0x05e, name: "MOON STONE" },
  // { index: 0x05f, name: "FIRE STONE" },
  // { index: 0x060, name: "THUNDERSTONE" },
  // { index: 0x061, name: "WATER STONE" },
  // { index: 0x062, name: "LEAF STONE" },
  // { index: 0x067, name: "TINYMUSHROOM" },
  // { index: 0x068, name: "BIG MUSHROOM" },
  // { index: 0x06a, name: "PEARL" },
  // { index: 0x06b, name: "BIG PEARL" },
  // { index: 0x06c, name: "STARDUST" },
  // { index: 0x06d, name: "STAR PIECE" },
  // { index: 0x06e, name: "NUGGET" },
  // { index: 0x06f, name: "HEART SCALE" },
  // { index: 0x085, name: "CHERI BERRY" },
  // { index: 0x086, name: "CHESTO BERRY" },
  // { index: 0x087, name: "PECHA BERRY" },
  // { index: 0x088, name: "RAWST BERRY" },
  // { index: 0x089, name: "ASPEAR BERRY" },
  // { index: 0x08a, name: "LEPPA BERRY" },
  // { index: 0x08b, name: "ORAN BERRY" },
  // { index: 0x08c, name: "PERSIM BERRY" },
  // { index: 0x08d, name: "LUM BERRY" },
  // { index: 0x08e, name: "SITRUS BERRY" },
  // { index: 0x08f, name: "FIGY BERRY" },
  // { index: 0x090, name: "WIKI BERRY" },
  // { index: 0x091, name: "MAGO BERRY" },
  // { index: 0x092, name: "AGUAV BERRY" },
  // { index: 0x093, name: "IAPAPA BERRY" },
  // { index: 0x094, name: "RAZZ BERRY" },
  // { index: 0x095, name: "BLUK BERRY" },
  // { index: 0x096, name: "NANAB BERRY" },
  // { index: 0x097, name: "WEPEAR BERRY" },
  // { index: 0x098, name: "PINAP BERRY" },
  // { index: 0x099, name: "POMEG BERRY" },
  // { index: 0x09a, name: "KELPSY BERRY" },
  // { index: 0x09b, name: "QUALOT BERRY" },
  // { index: 0x09c, name: "HONDEW BERRY" },
  // { index: 0x09d, name: "GREPA BERRY" },
  // { index: 0x09e, name: "TAMATO BERRY" },
  // { index: 0x09f, name: "CORNN BERRY" },
  // { index: 0x0a0, name: "MAGOST BERRY" },
  // { index: 0x0a1, name: "RABUTA BERRY" },
  // { index: 0x0a2, name: "NOMEL BERRY" },
  // { index: 0x0a3, name: "SPELON BERRY" },
  // { index: 0x0a4, name: "PAMTRE BERRY" },
  // { index: 0x0a5, name: "WATMEL BERRY" },
  // { index: 0x0a6, name: "DURIN BERRY" },
  // { index: 0x0a7, name: "BELUE BERRY" },
  // { index: 0x0a8, name: "LIECHI BERRY" },
  // { index: 0x0a9, name: "GANLON BERRY" },
  // { index: 0x0aa, name: "SALAC BERRY" },
  // { index: 0x0ab, name: "PETAYA BERRY" },
  // { index: 0x0ac, name: "APICOT BERRY" },
  // { index: 0x0ad, name: "LANSAT BERRY" },
  // { index: 0x0ae, name: "STARF BERRY" },
  // { index: 0x0b3, name: "BRIGHTPOWDER" },
  // { index: 0x0b4, name: "WHITE HERB" },
  // { index: 0x0b5, name: "MACHO BRACE" },
  // { index: 0x0b6, name: "EXP. SHARE" },
  // { index: 0x0b7, name: "QUICK CLAW" },
  // { index: 0x0b8, name: "SOOTHE BELL" },
  // { index: 0x0b9, name: "MENTAL HERB" },
  // { index: 0x0ba, name: "CHOICE BAND" },
  // { index: 0x0bb, name: "KING'S ROCK" },
  // { index: 0x0bc, name: "SILVERPOWDER" },
  // { index: 0x0bd, name: "AMULET COIN" },
  // { index: 0x0be, name: "CLEANSE TAG" },
  // { index: 0x0bf, name: "SOUL DEW" },
  // { index: 0x0c0, name: "DEEPSEATOOTH" },
  // { index: 0x0c1, name: "DEEPSEASCALE" },
  // { index: 0x0c2, name: "SMOKE BALL" },
  // { index: 0x0c3, name: "EVERSTONE" },
  // { index: 0x0c4, name: "FOCUS BAND" },
  // { index: 0x0c5, name: "LUCKY EGG" },
  // { index: 0x0c6, name: "SCOPE LENS" },
  // { index: 0x0c7, name: "METAL COAT" },
  // { index: 0x0c8, name: "LEFTOVERS" },
  // { index: 0x0c9, name: "DRAGON SCALE" },
  // { index: 0x0ca, name: "LIGHT BALL" },
  // { index: 0x0cb, name: "SOFT SAND" },
  // { index: 0x0cc, name: "HARD STONE" },
  // { index: 0x0cd, name: "MIRACLE SEED" },
  // { index: 0x0ce, name: "BLACKGLASSES" },
  // { index: 0x0cf, name: "BLACK BELT" },
  // { index: 0x0d0, name: "MAGNET" },
  // { index: 0x0d1, name: "MYSTIC WATER" },
  // { index: 0x0d2, name: "SHARP BEAK" },
  // { index: 0x0d3, name: "POISON BARB" },
  // { index: 0x0d4, name: "NEVERMELTICE" },
  // { index: 0x0d5, name: "SPELL TAG" },
  // { index: 0x0d6, name: "TWISTEDSPOON" },
  // { index: 0x0d7, name: "CHARCOAL" },
  // { index: 0x0d8, name: "DRAGON FANG" },
  // { index: 0x0d9, name: "SILK SCARF" },
  // { index: 0x0da, name: "UP-GRADE" },
  // { index: 0x0db, name: "SHELL BELL" },
  // { index: 0x0dc, name: "SEA INCENSE" },
  // { index: 0x0dd, name: "LAX INCENSE" },
  // { index: 0x0de, name: "LUCKY PUNCH" },
  // { index: 0x0df, name: "METAL POWDER" },
  // { index: 0x0e0, name: "THICK CLUB" },
  // { index: 0x0e1, name: "STICK" },
  // { index: 0x0fe, name: "RED SCARF" },
  // { index: 0x0ff, name: "BLUE SCARF" },
  // { index: 0x101, name: "PINK SCARF" },
  // { index: 0x102, name: "GREEN SCARF" },
  // { index: 0x103, name: "YELLOW SCARF" },
  // { index: 0x121, name: "TM01" },
  // { index: 0x122, name: "TM02" },
  // { index: 0x123, name: "TM03" },
  // { index: 0x124, name: "TM04" },
  // { index: 0x125, name: "TM05" },
  // { index: 0x126, name: "TM06" },
  // { index: 0x127, name: "TM07" },
  // { index: 0x128, name: "TM08" },
  // { index: 0x129, name: "TM09" },
  // { index: 0x12a, name: "TM10" },
  // { index: 0x12b, name: "TM11" },
  // { index: 0x12c, name: "TM12" },
  // { index: 0x12d, name: "TM13" },
  // { index: 0x12e, name: "TM14" },
  // { index: 0x12f, name: "TM15" },
  // { index: 0x130, name: "TM16" },
  // { index: 0x131, name: "TM17" },
  // { index: 0x132, name: "TM18" },
  // { index: 0x133, name: "TM19" },
  // { index: 0x134, name: "TM20" },
  // { index: 0x135, name: "TM21" },
  // { index: 0x136, name: "TM22" },
  // { index: 0x137, name: "TM23" },
  // { index: 0x138, name: "TM24" },
  // { index: 0x139, name: "TM25" },
  // { index: 0x13a, name: "TM26" },
  // { index: 0x13b, name: "TM27" },
  // { index: 0x13c, name: "TM28" },
  // { index: 0x13d, name: "TM29" },
  // { index: 0x13e, name: "TM30" },
  // { index: 0x13f, name: "TM31" },
  // { index: 0x140, name: "TM32" },
  // { index: 0x141, name: "TM33" },
  // { index: 0x142, name: "TM34" },
  // { index: 0x143, name: "TM35" },
  // { index: 0x144, name: "TM36" },
  // { index: 0x145, name: "TM37" },
  // { index: 0x146, name: "TM38" },
  // { index: 0x147, name: "TM39" },
  // { index: 0x148, name: "TM40" },
  // { index: 0x149, name: "TM41" },
  // { index: 0x14a, name: "TM42" },
  // { index: 0x14b, name: "TM43" },
  // { index: 0x14c, name: "TM44" },
  // { index: 0x14d, name: "TM45" },
  // { index: 0x14e, name: "TM46" },
  // { index: 0x14f, name: "TM47" },
  // { index: 0x150, name: "TM48" },
  // { index: 0x151, name: "TM49" },
  // { index: 0x152, name: "TM50" },
  // { index: 0x1f4, name: "JAIL KEY" },
  // { index: 0x1f5, name: "ELEVATOR KEY" },
  // { index: 0x1f6, name: "SMALL TABLET" },
  // { index: 0x1f7, name: "F-DISK" },
  // { index: 0x1f8, name: "R-DISK" },
  // { index: 0x1f9, name: "L-DISK" },
  // { index: 0x1fa, name: "D-DISK" },
  // { index: 0x1fb, name: "U-DISK" },
  // { index: 0x1fc, name: "SUBWAY KEY" },
  // { index: 0x1fd, name: "MAINGATE KEY" },
  // { index: 0x1fe, name: "CARD KEY" },
  // { index: 0x1ff, name: "DOWN ST. KEY" },
  // { index: 0x200, name: "DNA SAMPLE" },
  // { index: 0x201, name: "DNA SAMPLE" },
  // { index: 0x202, name: "DNA SAMPLE" },
  // { index: 0x203, name: "DNA SAMPLE" },
  // { index: 0x204, name: "DNA SAMPLE" },
  // { index: 0x205, name: "DNA SAMPLE" },
  // { index: 0x206, name: "DNA SAMPLE" },
  // { index: 0x207, name: "DNA SAMPLE" },
  // { index: 0x208, name: "DNA SAMPLE" },
  // { index: 0x209, name: "DNA SAMPLE" },
  // { index: 0x20a, name: "DNA SAMPLE" },
  // { index: 0x20b, name: "DNA SAMPLE" },
  // { index: 0x20c, name: "DNA SAMPLE" },
  // { index: 0x20d, name: "DNA SAMPLE" },
  // { index: 0x20e, name: "DNA SAMPLE" },
  // { index: 0x20f, name: "DNA SAMPLE" },
  // { index: 0x210, name: "DNA SAMPLE" },
  // { index: 0x211, name: "DNA SAMPLE" },
  // { index: 0x212, name: "DATA ROM" },
  // { index: 0x213, name: "STEEL TEETH" },
  // { index: 0x214, name: "GEAR" },
  // { index: 0x215, name: "RED ID BADGE" },
  // { index: 0x216, name: "GRN ID BADGE" },
  // { index: 0x217, name: "BLU ID BADGE" },
  // { index: 0x218, name: "YLW ID BADGE" },
  // { index: 0x219, name: "TIME FLUTE" },
  // { index: 0x21a, name: "EIN FILE S" },
  // { index: 0x21b, name: "EIN FILE H" },
  // { index: 0x21c, name: "EIN FILE C" },
  // { index: 0x21d, name: "EIN FILE P" },
  // { index: 0x21e, name: "COLOGNE CASE" },
  // { index: 0x21f, name: "JOY SCENT" },
  // { index: 0x220, name: "EXCITE SCENT" },
  // { index: 0x221, name: "VIVID SCENT" },
  // { index: 0x222, name: "POWERUP PART" },
  // { index: 0x223, name: "EIN FILE F" },
].sort((a, b) => a.order - b.order);

// export const bagItems: Resource = {};
// export const items: Resource = {};
// export const keyItems: Resource = {};
// export const mails: Resource = {};
// export const pokeballs: Resource = {};

// export const bagItemsGroups: ResourceGroups = itemTypes.map((type) => ({
//   name: type.name,
//   options: [],
// }));
// export const itemsGroups: ResourceGroups = itemTypes.map((type) => ({
//   name: type.name,
//   options: [],
// }));

// export const bagItemsOrder: number[] = [0x0];
// export const itemsOrder: number[] = [0x0];
// export const keyItemsOrder: number[] = [0x0];
// export const pokeballsOrder: number[] = [0x0];

// itemList.forEach((item) => {
//   items[item.index] = item.name;
//   itemsGroups[item.type].options.push(item.index);
//   itemsOrder.push(item.index);

//   if (item.type === 0x8) {
//     mails[item.index] = item.name;
//   }

//   switch (item.location) {
//     case 0x0:
//       bagItems[item.index] = item.name;
//       bagItemsOrder.push(item.index);
//       bagItemsGroups[item.type].options.push(item.index);
//       break;
//     case 0x1:
//       pokeballs[item.index] = item.name;
//       pokeballsOrder.push(item.index);
//       break;
//     case 0x2:
//       keyItems[item.index] = item.name;
//       keyItemsOrder.push(item.index);
//       break;
//   }
// });

const pokemonNames = getPokemonList(3);

// prettier-ignore
export const pokemonList = [
  { index: 0x001, name: pokemonNames[0]   },
  { index: 0x002, name: pokemonNames[1]   },
  { index: 0x003, name: pokemonNames[2]   },
  { index: 0x004, name: pokemonNames[3]   },
  { index: 0x005, name: pokemonNames[4]   },
  { index: 0x006, name: pokemonNames[5]   },
  { index: 0x007, name: pokemonNames[6]   },
  { index: 0x008, name: pokemonNames[7]   },
  { index: 0x009, name: pokemonNames[8]   },
  { index: 0x00a, name: pokemonNames[9]   },
  { index: 0x00b, name: pokemonNames[10]  },
  { index: 0x00c, name: pokemonNames[11]  },
  { index: 0x00d, name: pokemonNames[12]  },
  { index: 0x00e, name: pokemonNames[13]  },
  { index: 0x00f, name: pokemonNames[14]  },
  { index: 0x010, name: pokemonNames[15]  },
  { index: 0x011, name: pokemonNames[16]  },
  { index: 0x012, name: pokemonNames[17]  },
  { index: 0x013, name: pokemonNames[18]  },
  { index: 0x014, name: pokemonNames[19]  },
  { index: 0x015, name: pokemonNames[20]  },
  { index: 0x016, name: pokemonNames[21]  },
  { index: 0x017, name: pokemonNames[22]  },
  { index: 0x018, name: pokemonNames[23]  },
  { index: 0x019, name: pokemonNames[24]  },
  { index: 0x01a, name: pokemonNames[25]  },
  { index: 0x01b, name: pokemonNames[26]  },
  { index: 0x01c, name: pokemonNames[27]  },
  { index: 0x01d, name: pokemonNames[28]  },
  { index: 0x01e, name: pokemonNames[29]  },
  { index: 0x01f, name: pokemonNames[30]  },
  { index: 0x020, name: pokemonNames[31]  },
  { index: 0x021, name: pokemonNames[32]  },
  { index: 0x022, name: pokemonNames[33]  },
  { index: 0x023, name: pokemonNames[34]  },
  { index: 0x024, name: pokemonNames[35]  },
  { index: 0x025, name: pokemonNames[36]  },
  { index: 0x026, name: pokemonNames[37]  },
  { index: 0x027, name: pokemonNames[38]  },
  { index: 0x028, name: pokemonNames[39]  },
  { index: 0x029, name: pokemonNames[40]  },
  { index: 0x02a, name: pokemonNames[41]  },
  { index: 0x02b, name: pokemonNames[42]  },
  { index: 0x02c, name: pokemonNames[43]  },
  { index: 0x02d, name: pokemonNames[44]  },
  { index: 0x02e, name: pokemonNames[45]  },
  { index: 0x02f, name: pokemonNames[46]  },
  { index: 0x030, name: pokemonNames[47]  },
  { index: 0x031, name: pokemonNames[48]  },
  { index: 0x032, name: pokemonNames[49]  },
  { index: 0x033, name: pokemonNames[50]  },
  { index: 0x034, name: pokemonNames[51]  },
  { index: 0x035, name: pokemonNames[52]  },
  { index: 0x036, name: pokemonNames[53]  },
  { index: 0x037, name: pokemonNames[54]  },
  { index: 0x038, name: pokemonNames[55]  },
  { index: 0x039, name: pokemonNames[56]  },
  { index: 0x03a, name: pokemonNames[57]  },
  { index: 0x03b, name: pokemonNames[58]  },
  { index: 0x03c, name: pokemonNames[59]  },
  { index: 0x03d, name: pokemonNames[60]  },
  { index: 0x03e, name: pokemonNames[61]  },
  { index: 0x03f, name: pokemonNames[62]  },
  { index: 0x040, name: pokemonNames[63]  },
  { index: 0x041, name: pokemonNames[64]  },
  { index: 0x042, name: pokemonNames[65]  },
  { index: 0x043, name: pokemonNames[66]  },
  { index: 0x044, name: pokemonNames[67]  },
  { index: 0x045, name: pokemonNames[68]  },
  { index: 0x046, name: pokemonNames[69]  },
  { index: 0x047, name: pokemonNames[70]  },
  { index: 0x048, name: pokemonNames[71]  },
  { index: 0x049, name: pokemonNames[72]  },
  { index: 0x04a, name: pokemonNames[73]  },
  { index: 0x04b, name: pokemonNames[74]  },
  { index: 0x04c, name: pokemonNames[75]  },
  { index: 0x04d, name: pokemonNames[76]  },
  { index: 0x04e, name: pokemonNames[77]  },
  { index: 0x04f, name: pokemonNames[78]  },
  { index: 0x050, name: pokemonNames[79]  },
  { index: 0x051, name: pokemonNames[80]  },
  { index: 0x052, name: pokemonNames[81]  },
  { index: 0x053, name: pokemonNames[82]  },
  { index: 0x054, name: pokemonNames[83]  },
  { index: 0x055, name: pokemonNames[84]  },
  { index: 0x056, name: pokemonNames[85]  },
  { index: 0x057, name: pokemonNames[86]  },
  { index: 0x058, name: pokemonNames[87]  },
  { index: 0x059, name: pokemonNames[88]  },
  { index: 0x05a, name: pokemonNames[89]  },
  { index: 0x05b, name: pokemonNames[90]  },
  { index: 0x05c, name: pokemonNames[91]  },
  { index: 0x05d, name: pokemonNames[92]  },
  { index: 0x05e, name: pokemonNames[93]  },
  { index: 0x05f, name: pokemonNames[94]  },
  { index: 0x060, name: pokemonNames[95]  },
  { index: 0x061, name: pokemonNames[96]  },
  { index: 0x062, name: pokemonNames[97]  },
  { index: 0x063, name: pokemonNames[98]  },
  { index: 0x064, name: pokemonNames[99]  },
  { index: 0x065, name: pokemonNames[100] },
  { index: 0x066, name: pokemonNames[101] },
  { index: 0x067, name: pokemonNames[102] },
  { index: 0x068, name: pokemonNames[103] },
  { index: 0x069, name: pokemonNames[104] },
  { index: 0x06a, name: pokemonNames[105] },
  { index: 0x06b, name: pokemonNames[106] },
  { index: 0x06c, name: pokemonNames[107] },
  { index: 0x06d, name: pokemonNames[108] },
  { index: 0x06e, name: pokemonNames[109] },
  { index: 0x06f, name: pokemonNames[110] },
  { index: 0x070, name: pokemonNames[111] },
  { index: 0x071, name: pokemonNames[112] },
  { index: 0x072, name: pokemonNames[113] },
  { index: 0x073, name: pokemonNames[114] },
  { index: 0x074, name: pokemonNames[115] },
  { index: 0x075, name: pokemonNames[116] },
  { index: 0x076, name: pokemonNames[117] },
  { index: 0x077, name: pokemonNames[118] },
  { index: 0x078, name: pokemonNames[119] },
  { index: 0x079, name: pokemonNames[120] },
  { index: 0x07a, name: pokemonNames[121] },
  { index: 0x07b, name: pokemonNames[122] },
  { index: 0x07c, name: pokemonNames[123] },
  { index: 0x07d, name: pokemonNames[124] },
  { index: 0x07e, name: pokemonNames[125] },
  { index: 0x07f, name: pokemonNames[126] },
  { index: 0x080, name: pokemonNames[127] },
  { index: 0x081, name: pokemonNames[128] },
  { index: 0x082, name: pokemonNames[129] },
  { index: 0x083, name: pokemonNames[130] },
  { index: 0x084, name: pokemonNames[131] },
  { index: 0x085, name: pokemonNames[132] },
  { index: 0x086, name: pokemonNames[133] },
  { index: 0x087, name: pokemonNames[134] },
  { index: 0x088, name: pokemonNames[135] },
  { index: 0x089, name: pokemonNames[136] },
  { index: 0x08a, name: pokemonNames[137] },
  { index: 0x08b, name: pokemonNames[138] },
  { index: 0x08c, name: pokemonNames[139] },
  { index: 0x08d, name: pokemonNames[140] },
  { index: 0x08e, name: pokemonNames[141] },
  { index: 0x08f, name: pokemonNames[142] },
  { index: 0x090, name: pokemonNames[143] },
  { index: 0x091, name: pokemonNames[144] },
  { index: 0x092, name: pokemonNames[145] },
  { index: 0x093, name: pokemonNames[146] },
  { index: 0x094, name: pokemonNames[147] },
  { index: 0x095, name: pokemonNames[148] },
  { index: 0x096, name: pokemonNames[149] },
  { index: 0x097, name: pokemonNames[150] },
  { index: 0x098, name: pokemonNames[151] },
  { index: 0x099, name: pokemonNames[152] },
  { index: 0x09a, name: pokemonNames[153] },
  { index: 0x09b, name: pokemonNames[154] },
  { index: 0x09c, name: pokemonNames[155] },
  { index: 0x09d, name: pokemonNames[156] },
  { index: 0x09e, name: pokemonNames[157] },
  { index: 0x09f, name: pokemonNames[158] },
  { index: 0x0a0, name: pokemonNames[159] },
  { index: 0x0a1, name: pokemonNames[160] },
  { index: 0x0a2, name: pokemonNames[161] },
  { index: 0x0a3, name: pokemonNames[162] },
  { index: 0x0a4, name: pokemonNames[163] },
  { index: 0x0a5, name: pokemonNames[164] },
  { index: 0x0a6, name: pokemonNames[165] },
  { index: 0x0a7, name: pokemonNames[166] },
  { index: 0x0a8, name: pokemonNames[167] },
  { index: 0x0a9, name: pokemonNames[168] },
  { index: 0x0aa, name: pokemonNames[169] },
  { index: 0x0ab, name: pokemonNames[170] },
  { index: 0x0ac, name: pokemonNames[171] },
  { index: 0x0ad, name: pokemonNames[172] },
  { index: 0x0ae, name: pokemonNames[173] },
  { index: 0x0af, name: pokemonNames[174] },
  { index: 0x0b0, name: pokemonNames[175] },
  { index: 0x0b1, name: pokemonNames[176] },
  { index: 0x0b2, name: pokemonNames[177] },
  { index: 0x0b3, name: pokemonNames[178] },
  { index: 0x0b4, name: pokemonNames[179] },
  { index: 0x0b5, name: pokemonNames[180] },
  { index: 0x0b6, name: pokemonNames[181] },
  { index: 0x0b7, name: pokemonNames[182] },
  { index: 0x0b8, name: pokemonNames[183] },
  { index: 0x0b9, name: pokemonNames[184] },
  { index: 0x0ba, name: pokemonNames[185] },
  { index: 0x0bb, name: pokemonNames[186] },
  { index: 0x0bc, name: pokemonNames[187] },
  { index: 0x0bd, name: pokemonNames[188] },
  { index: 0x0be, name: pokemonNames[189] },
  { index: 0x0bf, name: pokemonNames[190] },
  { index: 0x0c0, name: pokemonNames[191] },
  { index: 0x0c1, name: pokemonNames[192] },
  { index: 0x0c2, name: pokemonNames[193] },
  { index: 0x0c3, name: pokemonNames[194] },
  { index: 0x0c4, name: pokemonNames[195] },
  { index: 0x0c5, name: pokemonNames[196] },
  { index: 0x0c6, name: pokemonNames[197] },
  { index: 0x0c7, name: pokemonNames[198] },
  { index: 0x0c8, name: pokemonNames[199] },
  { index: 0x0c9, name: pokemonNames[200] },
  { index: 0x0ca, name: pokemonNames[201] },
  { index: 0x0cb, name: pokemonNames[202] },
  { index: 0x0cc, name: pokemonNames[203] },
  { index: 0x0cd, name: pokemonNames[204] },
  { index: 0x0ce, name: pokemonNames[205] },
  { index: 0x0cf, name: pokemonNames[206] },
  { index: 0x0d0, name: pokemonNames[207] },
  { index: 0x0d1, name: pokemonNames[208] },
  { index: 0x0d2, name: pokemonNames[209] },
  { index: 0x0d3, name: pokemonNames[210] },
  { index: 0x0d4, name: pokemonNames[211] },
  { index: 0x0d5, name: pokemonNames[212] },
  { index: 0x0d6, name: pokemonNames[213] },
  { index: 0x0d7, name: pokemonNames[214] },
  { index: 0x0d8, name: pokemonNames[215] },
  { index: 0x0d9, name: pokemonNames[216] },
  { index: 0x0da, name: pokemonNames[217] },
  { index: 0x0db, name: pokemonNames[218] },
  { index: 0x0dc, name: pokemonNames[219] },
  { index: 0x0dd, name: pokemonNames[220] },
  { index: 0x0de, name: pokemonNames[221] },
  { index: 0x0df, name: pokemonNames[222] },
  { index: 0x0e0, name: pokemonNames[223] },
  { index: 0x0e1, name: pokemonNames[224] },
  { index: 0x0e2, name: pokemonNames[225] },
  { index: 0x0e3, name: pokemonNames[226] },
  { index: 0x0e4, name: pokemonNames[227] },
  { index: 0x0e5, name: pokemonNames[228] },
  { index: 0x0e6, name: pokemonNames[229] },
  { index: 0x0e7, name: pokemonNames[230] },
  { index: 0x0e8, name: pokemonNames[231] },
  { index: 0x0e9, name: pokemonNames[232] },
  { index: 0x0ea, name: pokemonNames[233] },
  { index: 0x0eb, name: pokemonNames[234] },
  { index: 0x0ec, name: pokemonNames[235] },
  { index: 0x0ed, name: pokemonNames[236] },
  { index: 0x0ee, name: pokemonNames[237] },
  { index: 0x0ef, name: pokemonNames[238] },
  { index: 0x0f0, name: pokemonNames[239] },
  { index: 0x0f1, name: pokemonNames[240] },
  { index: 0x0f2, name: pokemonNames[241] },
  { index: 0x0f3, name: pokemonNames[242] },
  { index: 0x0f4, name: pokemonNames[243] },
  { index: 0x0f5, name: pokemonNames[244] },
  { index: 0x0f6, name: pokemonNames[245] },
  { index: 0x0f7, name: pokemonNames[246] },
  { index: 0x0f8, name: pokemonNames[247] },
  { index: 0x0f9, name: pokemonNames[248] },
  { index: 0x0fa, name: pokemonNames[249] },
  { index: 0x0fb, name: pokemonNames[250] },
  { index: 0x115, name: pokemonNames[251] },
  { index: 0x116, name: pokemonNames[252] },
  { index: 0x117, name: pokemonNames[253] },
  { index: 0x118, name: pokemonNames[254] },
  { index: 0x119, name: pokemonNames[255] },
  { index: 0x11a, name: pokemonNames[256] },
  { index: 0x11b, name: pokemonNames[257] },
  { index: 0x11c, name: pokemonNames[258] },
  { index: 0x11d, name: pokemonNames[259] },
  { index: 0x11e, name: pokemonNames[260] },
  { index: 0x11f, name: pokemonNames[261] },
  { index: 0x120, name: pokemonNames[262] },
  { index: 0x121, name: pokemonNames[263] },
  { index: 0x122, name: pokemonNames[264] },
  { index: 0x123, name: pokemonNames[265] },
  { index: 0x124, name: pokemonNames[266] },
  { index: 0x125, name: pokemonNames[267] },
  { index: 0x126, name: pokemonNames[268] },
  { index: 0x127, name: pokemonNames[269] },
  { index: 0x128, name: pokemonNames[270] },
  { index: 0x129, name: pokemonNames[271] },
  { index: 0x12a, name: pokemonNames[272] },
  { index: 0x12b, name: pokemonNames[273] },
  { index: 0x12c, name: pokemonNames[274] },
  { index: 0x130, name: pokemonNames[275] },
  { index: 0x131, name: pokemonNames[276] },
  { index: 0x135, name: pokemonNames[277] },
  { index: 0x136, name: pokemonNames[278] },
  { index: 0x188, name: pokemonNames[279] },
  { index: 0x189, name: pokemonNames[280] },
  { index: 0x18a, name: pokemonNames[281] },
  { index: 0x137, name: pokemonNames[282] },
  { index: 0x138, name: pokemonNames[283] },
  { index: 0x132, name: pokemonNames[284] },
  { index: 0x133, name: pokemonNames[285] },
  { index: 0x16c, name: pokemonNames[286] },
  { index: 0x16d, name: pokemonNames[287] },
  { index: 0x16e, name: pokemonNames[288] },
  { index: 0x12d, name: pokemonNames[289] },
  { index: 0x12e, name: pokemonNames[290] },
  { index: 0x12f, name: pokemonNames[291] },
  { index: 0x172, name: pokemonNames[292] },
  { index: 0x173, name: pokemonNames[293] },
  { index: 0x174, name: pokemonNames[294] },
  { index: 0x14f, name: pokemonNames[295] },
  { index: 0x150, name: pokemonNames[296] },
  { index: 0x15e, name: pokemonNames[297] },
  { index: 0x140, name: pokemonNames[298] },
  { index: 0x13b, name: pokemonNames[299] },
  { index: 0x13c, name: pokemonNames[300] },
  { index: 0x142, name: pokemonNames[301] },
  { index: 0x163, name: pokemonNames[302] },
  { index: 0x17e, name: pokemonNames[303] },
  { index: 0x17f, name: pokemonNames[304] },
  { index: 0x180, name: pokemonNames[305] },
  { index: 0x164, name: pokemonNames[306] },
  { index: 0x165, name: pokemonNames[307] },
  { index: 0x151, name: pokemonNames[308] },
  { index: 0x152, name: pokemonNames[309] },
  { index: 0x161, name: pokemonNames[310] },
  { index: 0x162, name: pokemonNames[311] },
  { index: 0x182, name: pokemonNames[312] },
  { index: 0x183, name: pokemonNames[313] },
  { index: 0x16b, name: pokemonNames[314] },
  { index: 0x16f, name: pokemonNames[315] },
  { index: 0x170, name: pokemonNames[316] },
  { index: 0x14a, name: pokemonNames[317] },
  { index: 0x14b, name: pokemonNames[318] },
  { index: 0x139, name: pokemonNames[319] },
  { index: 0x13a, name: pokemonNames[320] },
  { index: 0x153, name: pokemonNames[321] },
  { index: 0x154, name: pokemonNames[322] },
  { index: 0x141, name: pokemonNames[323] },
  { index: 0x15f, name: pokemonNames[324] },
  { index: 0x160, name: pokemonNames[325] },
  { index: 0x134, name: pokemonNames[326] },
  { index: 0x14c, name: pokemonNames[327] },
  { index: 0x14d, name: pokemonNames[328] },
  { index: 0x14e, name: pokemonNames[329] },
  { index: 0x158, name: pokemonNames[330] },
  { index: 0x159, name: pokemonNames[331] },
  { index: 0x166, name: pokemonNames[332] },
  { index: 0x167, name: pokemonNames[333] },
  { index: 0x17c, name: pokemonNames[334] },
  { index: 0x17b, name: pokemonNames[335] },
  { index: 0x15c, name: pokemonNames[336] },
  { index: 0x15d, name: pokemonNames[337] },
  { index: 0x143, name: pokemonNames[338] },
  { index: 0x144, name: pokemonNames[339] },
  { index: 0x146, name: pokemonNames[340] },
  { index: 0x147, name: pokemonNames[341] },
  { index: 0x13e, name: pokemonNames[342] },
  { index: 0x13f, name: pokemonNames[343] },
  { index: 0x184, name: pokemonNames[344] },
  { index: 0x185, name: pokemonNames[345] },
  { index: 0x186, name: pokemonNames[346] },
  { index: 0x187, name: pokemonNames[347] },
  { index: 0x148, name: pokemonNames[348] },
  { index: 0x149, name: pokemonNames[349] },
  { index: 0x181, name: pokemonNames[350] },
  { index: 0x13d, name: pokemonNames[351] },
  { index: 0x179, name: pokemonNames[352] },
  { index: 0x17a, name: pokemonNames[353] },
  { index: 0x169, name: pokemonNames[354] },
  { index: 0x16a, name: pokemonNames[355] },
  { index: 0x171, name: pokemonNames[356] },
  { index: 0x19b, name: pokemonNames[357] },
  { index: 0x178, name: pokemonNames[358] },
  { index: 0x168, name: pokemonNames[359] },
  { index: 0x15a, name: pokemonNames[360] },
  { index: 0x15b, name: pokemonNames[361] },
  { index: 0x155, name: pokemonNames[362] },
  { index: 0x156, name: pokemonNames[363] },
  { index: 0x157, name: pokemonNames[364] },
  { index: 0x175, name: pokemonNames[365] },
  { index: 0x176, name: pokemonNames[366] },
  { index: 0x177, name: pokemonNames[367] },
  { index: 0x17d, name: pokemonNames[368] },
  { index: 0x145, name: pokemonNames[369] },
  { index: 0x18b, name: pokemonNames[370] },
  { index: 0x18c, name: pokemonNames[371] },
  { index: 0x18d, name: pokemonNames[372] },
  { index: 0x18e, name: pokemonNames[373] },
  { index: 0x18f, name: pokemonNames[374] },
  { index: 0x190, name: pokemonNames[375] },
  { index: 0x191, name: pokemonNames[376] },
  { index: 0x192, name: pokemonNames[377] },
  { index: 0x193, name: pokemonNames[378] },
  { index: 0x197, name: pokemonNames[379] },
  { index: 0x198, name: pokemonNames[380] },
  { index: 0x194, name: pokemonNames[381] },
  { index: 0x195, name: pokemonNames[382] },
  { index: 0x196, name: pokemonNames[383] },
  { index: 0x199, name: pokemonNames[384] },
  { index: 0x19a, name: pokemonNames[385] },
];

export const pokemons: Resource = {};
export const pokemonsOrder: number[] = [0x0];

pokemonList.forEach((pokemon) => {
  pokemons[pokemon.index] = pokemon.name;
  pokemonsOrder.push(pokemon.index);
});

// ? 0x24 | uint32[BE] | Location
// ? 0x30 | uint8 | Spawn

// # 0x138*00 | Pokémons
// ? 0xa8 | uint16[BE] | Pokémon
// todo 0xac | uint32[BE] | PID
// todo 0xac | 0 | Nature
// todo 0xac | 1 | Nature
// todo 0xac | 2 | Nature
// todo 0xac | 3 | Nature
// todo 0xac | 4 | Nature
// todo 0xac | 5 | Nature
// todo 0xac | 6 | Nature
// todo 0xac | 7 | Nature
// todo 0xad | 0 | Nature
// todo 0xad | 1 | Nature
// todo 0xad | 2 | Nature
// todo 0xad | 3 | Nature
// todo 0xad | 4 | Nature
// todo 0xad | 5 | Nature
// todo 0xad | 6 | Nature
// todo 0xad | 7 | Nature
// todo 0xae | 0 | Nature
// todo 0xae | 1 | Nature
// todo 0xae | 2 | Nature
// todo 0xae | 3 | Nature
// todo 0xae | 4 | Nature
// todo 0xae | 5 | Nature
// todo 0xae | 6 | Nature
// todo 0xae | 7 | Nature
// todo 0xaf | 0 | Nature
// todo 0xaf | 1 | Nature
// todo 0xaf | 2 | Nature
// todo 0xaf | 3 | Nature
// todo 0xaf | 4 | Nature
// todo 0xaf | 5 | Nature
// todo 0xaf | 6 | Nature
// todo 0xaf | 7 | Nature
// ? 0xb2 | uint8 | Region
// ? 0xb3 | uint8 | Language

// todo 0x159 | uint8 | Friendship?

// # Ribbons
// ? 0x15f | uint8 | Cool Ribbon
// ? 0x160 | uint8 | Beauty Ribbon
// ? 0x161 | uint8 | Cute Ribbon
// ? 0x162 | uint8 | Smart Ribbon
// ? 0x163 | uint8 | Tough Ribbon
// ? 0x165 | uint8 | Champion Ribbon
// ? 0x166 | uint8 | Winning Ribbon
// ? 0x167 | uint8 | Victory Ribbon
// ? 0x168 | uint8 | Artist Ribbon
// ? 0x169 | uint8 | Effort Ribbon
// ? 0x16a | uint8 | Marine Ribbon
// ? 0x16b | uint8 | Land Ribbon
// ? 0x16c | uint8 | Sky Ribbon
// ? 0x16d | uint8 | Country Ribbon
// ? 0x16e | uint8 | National Ribbon
// ? 0x16f | uint8 | Earth Ribbon
// ? 0x170 | uint8 | World Ribbon
// ? 0x172 | uint8 | Pokérus
// todo 0x173 | uint8 | Related to Egg
// ? 0x174 | uint8 | Ability

// # Marks
// ? 0x177 | 0 | Circle
// ? 0x177 | 1 | Square
// ? 0x177 | 2 | Triangle
// ? 0x177 | 3 | Heart
// todo 0x180 | uint16[BE] | Is Dark
// ? 0x184 | uint32[BE] | Dark: Heart Gauge
// todo 0x1ce | uint16[BE] | ID No.

// # Inventory

// # Items

// # Item 01
// ? 0x7f8 | uint16[BE] | Item
// ? 0x7fa | uint16[BE] | Quantity

// # Item 02
// ? 0x7fc | uint16[BE] | Item
// ? 0x7fe | uint16[BE] | Quantity

// hack ...

// # Item 20
// ? 0x844 | uint16[BE] | Item
// ? 0x846 | uint16[BE] | Quantity

// # Key Items

// # Item 01
// ? 0x848 | uint16[BE] | Item
// ? 0x84a | uint16[BE] | Quantity

// # Item 02
// ? 0x84c | uint16[BE] | Item
// ? 0x84e | uint16[BE] | Quantity

// hack ...

// # Item 43
// ? 0x8f0 | uint16[BE] | Item
// ? 0x8f2 | uint16[BE] | Quantity

// # Balls

// # Item 01
// ? 0x8f4 | uint16[BE] | Item
// ? 0x8f6 | uint16[BE] | Quantity

// # Item 02
// ? 0x8f8 | uint16[BE] | Item
// ? 0x8fa | uint16[BE] | Quantity

// hack ...

// # Item 16
// ? 0x930 | uint16[BE] | Item
// ? 0x932 | uint16[BE] | Quantity

// # TMs

// # Item 01
// ? 0x934 | uint16[BE] | Item
// ? 0x936 | uint16[BE] | Quantity

// # Item 02
// ? 0x938 | uint16[BE] | Item
// ? 0x93a | uint16[BE] | Quantity

// hack ...

// # Item 64
// ? 0xa30 | uint16[BE] | Item
// ? 0xa32 | uint16[BE] | Quantity

// # Berries

// # Item 01
// ? 0xa34 | uint16[BE] | Item
// ? 0xa36 | uint16[BE] | Quantity

// # Item 02
// ? 0xa38 | uint16[BE] | Item
// ? 0xa3a | uint16[BE] | Quantity

// hack ...

// # Item 46
// ? 0xae8 | uint16[BE] | Item
// ? 0xaea | uint16[BE] | Quantity

// # Cologne Case

// # Item 01
// ? 0xaec | uint16[BE] | Item
// ? 0xaee | uint16[BE] | Quantity

// # Item 02
// ? 0xaf0 | uint16[BE] | Item
// ? 0xaf2 | uint16[BE] | Quantity

// # Item 03
// ? 0xaf4 | uint16[BE] | Item
// ? 0xaf6 | uint16[BE] | Quantity
// ? 0xb3b | string[7] | Girl's Name

// # Item Storage

// # Item 001
// ? 0x797c | uint16[BE] | Item
// ? 0x797e | uint16[BE] | Quantity

// # Item 002
// ? 0x7980 | uint16[BE] | Item
// ? 0x7982 | uint16[BE] | Quantity

// hack ...

// # Item 235
// ? 0x7d24 | uint16[BE] | Item
// ? 0x7d26 | uint16[BE] | Quantity

// # E-mails

// # E-mails
// ? 0x7d28 | uint16[BE] | E-mail 001
// ? 0x7d2a | uint16[BE] | E-mail 002
// hack ...
// ? 0x8126 | uint16[BE] | E-mail 512

// ? 0x8128 | uint16[BE] | # E-mail

// # Read Flags

// # Strategy Memo
// ? 0x82b0 | uint16[BE] | # Pokémons Met

// # 0x0C*00 | Pokémons
// ? 0x82b4 | uint16[BE] | Pokémon
// ? 0x82b8 | uint16[BE] | SID
// ? 0x82ba | uint16[BE] | ID No.
// ? 0x82bc | uint32[BE] | PID

// # 0x1660*00 | Trainers

// # 0xB18*00 | Encounters?
// ? 0xe441 | string[7] | Name
// ? 0xe46e | uint16[BE] | ID No.

// # 0x138*00 | Pokémons
// ? 0xe470 | uint16[BE] | Pokémon
// todo 0xe472 | uint16 | IVs?
// hack ...
// todo 0xef03 | string[3] | ???

// # 0x1660*00 | Trainers (Registered Pokémons?)

// # 0xB18*00 | Encounters?
// ? 0x13dc5 | string[7] | Name
// ? 0x13df2 | uint16[BE] | ID No.

// # 0x138*00 | Pokémons
// ? 0x13df4 | uint16[BE] | Pokémon
// todo 0x13df6 | uint16 | IVs?
// hack ...
// todo 0x14887 | string[3] | ???

// todo 0x1afc8 | uint8 | Orre Colosseum unlocked
// todo 0x1afc9 | uint8 | Orre Colosseum unlocked
// ? 0x1afcb | uint8 | Phenac Stadium: Single Battle
// ? 0x1afcc | uint8 | Phenac Stadium: Double Battle
// ? 0x1afcd | uint8 | Pyrite Colosseum: Single Battle
// ? 0x1afce | uint8 | Pyrite Colosseum: Double Battle
// ? 0x1afcf | uint8 | Under Colosseum: Single Battle
// ? 0x1afd0 | uint8 | Under Colosseum: Double Battle
// ? 0x1afd1 | uint8 | Orre Colosseum: Single Battle
// ? 0x1afd2 | uint8 | Orre Colosseum: Double Battle
// ? 0x1afd3 | uint8 | Tower Colosseum: Single Battle
// ? 0x1afd4 | uint8 | Tower Colosseum: Double Battle
// ? 0x1afd5 | uint8 | Orre Colosseum: Single Battle
// ? 0x1afd6 | uint8 | Orre Colosseum: Double Battle

// todo 0x1b058 | uint32 | Related to Snag List Mystery Troop entry

// todo 0x8+1BE5F | uint8 | 02 = Chest
// todo 0x1becc | uint8 | 01 = Phenac City
// ? 0x1bed2 | 1 | Strategy Memo unlocked
// todo 0x1bed1 | uint8 | 02 = Pyrite Town
// todo 0x1bedb | uint8 | 20 = Mt. Battle

// # Snag List (Purified)
// ? 0x1bef0 | 0 | Noctowl
// ? 0x1bef0 | 1 | Flaaffy
// ? 0x1bef0 | 2 | Skiploom
// ? 0x1bef0 | 3 | Quagsire
// ? 0x1bef0 | 4 | Misdreavus
// ? 0x1bef0 | 5 | Yanma
// ? 0x1bef0 | 6 | Furret
// ? 0x1bef0 | 7 | Slugma
// ? 0x1bef1 | 4 | Makuhita
// ? 0x1bef1 | 5 | Bayleef
// ? 0x1bef1 | 6 | Quilava
// ? 0x1bef1 | 7 | Croconaw
// ? 0x1bef4 | 0 | Heracross
// ? 0x1bef4 | 1 | Skarmory
// ? 0x1bef4 | 2 | Miltank
// ? 0x1bef4 | 3 | Absol
// ? 0x1bef4 | 4 | Houndoom
// ? 0x1bef4 | 5 | Tropius
// ? 0x1bef4 | 6 | Metagross
// ? 0x1bef4 | 7 | Tyranitar
// ? 0x1bef5 | 0 | Murkrow
// ? 0x1bef5 | 1 | Forretress
// ? 0x1bef5 | 2 | Granbull
// ? 0x1bef5 | 3 | Vibrava
// ? 0x1bef5 | 4 | Ariados
// ? 0x1bef5 | 5 | Raikou
// ? 0x1bef5 | 6 | Sunflora
// ? 0x1bef5 | 7 | Delibird
// ? 0x1bef6 | 0 | Entei
// ? 0x1bef6 | 1 | Ledian
// ? 0x1bef6 | 2 | Suicune
// ? 0x1bef6 | 3 | Gligar
// ? 0x1bef6 | 4 | Stantler
// ? 0x1bef6 | 5 | Piloswine
// ? 0x1bef6 | 6 | Sneasel
// ? 0x1bef6 | 7 | Aipom
// ? 0x1bef7 | 0 | Remoraid
// ? 0x1bef7 | 1 | Mantine
// ? 0x1bef7 | 2 | Qwilfish
// ? 0x1bef7 | 3 | Meditite
// ? 0x1bef7 | 4 | Dunsparce
// ? 0x1bef7 | 5 | Swablu
// ? 0x1bef7 | 6 | Sudowoodo
// ? 0x1bef7 | 7 | Hitmontop
// ? 0x1bef9 | 6 | Togetic
// ? 0x1befa | 2 | Smeargle
// ? 0x1befa | 3 | Ursaring
// ? 0x1befa | 4 | Shuckle

// # Snag List (Entries)
// ? 0x1befc | 0 | Noctowl
// ? 0x1befc | 1 | Flaaffy
// ? 0x1befc | 2 | Skiploom
// ? 0x1befc | 3 | Quagsire
// ? 0x1befc | 4 | Misdreavus
// ? 0x1befc | 5 | Yanma
// ? 0x1befc | 6 | Furret
// ? 0x1befc | 7 | Slugma
// ? 0x1befd | 4 | Makuhita
// ? 0x1befd | 5 | Bayleef
// ? 0x1befd | 6 | Quilava
// ? 0x1befd | 7 | Croconaw
// ? 0x1bf00 | 0 | Heracross
// ? 0x1bf00 | 1 | Skarmory
// ? 0x1bf00 | 2 | Miltank
// ? 0x1bf00 | 3 | Absol
// ? 0x1bf00 | 4 | Houndoom
// ? 0x1bf00 | 5 | Tropius
// ? 0x1bf00 | 6 | Metagross
// ? 0x1bf00 | 7 | Tyranitar
// ? 0x1bf01 | 0 | Murkrow
// ? 0x1bf01 | 1 | Forretress
// ? 0x1bf01 | 2 | Granbull
// ? 0x1bf01 | 3 | Vibrava
// ? 0x1bf01 | 4 | Ariados
// ? 0x1bf01 | 5 | Raikou
// ? 0x1bf01 | 6 | Sunflora
// ? 0x1bf01 | 7 | Delibird
// ? 0x1bf02 | 0 | Entei
// ? 0x1bf02 | 1 | Ledian
// ? 0x1bf02 | 2 | Suicune
// ? 0x1bf02 | 3 | Gligar
// ? 0x1bf02 | 4 | Stantler
// ? 0x1bf02 | 5 | Piloswine
// ? 0x1bf02 | 6 | Sneasel
// ? 0x1bf02 | 7 | Aipom
// ? 0x1bf03 | 0 | Remoraid
// ? 0x1bf03 | 1 | Mantine
// ? 0x1bf03 | 2 | Qwilfish
// ? 0x1bf03 | 3 | Meditite
// ? 0x1bf03 | 4 | Dunsparce
// ? 0x1bf03 | 5 | Swablu
// ? 0x1bf03 | 6 | Sudowoodo
// ? 0x1bf03 | 7 | Hitmontop
// ? 0x1bf05 | 6 | Togetic
// ? 0x1bf06 | 2 | Smeargle
// ? 0x1bf06 | 3 | Ursaring
// ? 0x1bf06 | 4 | Shuckle

// # Snag List (Snagged)
// ? 0x1c07c | 0 | Noctowl
// ? 0x1c07c | 1 | Flaaffy
// ? 0x1c07c | 2 | Skiploom
// ? 0x1c07c | 3 | Quagsire
// ? 0x1c07c | 4 | Misdreavus
// ? 0x1c07c | 5 | Yanma
// ? 0x1c07c | 6 | Furret
// ? 0x1c07c | 7 | Slugma
// ? 0x1c07d | 4 | Makuhita
// ? 0x1c07d | 5 | Bayleef
// ? 0x1c07d | 6 | Quilava
// ? 0x1c07d | 7 | Croconaw
// ? 0x1c080 | 0 | Heracross
// ? 0x1c080 | 1 | Skarmory
// ? 0x1c080 | 2 | Miltank
// ? 0x1c080 | 3 | Absol
// ? 0x1c080 | 4 | Houndoom
// ? 0x1c080 | 5 | Tropius
// ? 0x1c080 | 6 | Metagross
// ? 0x1c080 | 7 | Tyranitar
// ? 0x1c081 | 0 | Murkrow
// ? 0x1c081 | 1 | Forretress
// ? 0x1c081 | 2 | Granbull
// ? 0x1c081 | 3 | Vibrava
// ? 0x1c081 | 4 | Ariados
// ? 0x1c081 | 5 | Raikou
// ? 0x1c081 | 6 | Sunflora
// ? 0x1c081 | 7 | Delibird
// ? 0x1c082 | 0 | Entei
// ? 0x1c082 | 1 | Ledian
// ? 0x1c082 | 2 | Suicune
// ? 0x1c082 | 3 | Gligar
// ? 0x1c082 | 4 | Stantler
// ? 0x1c082 | 5 | Piloswine
// ? 0x1c082 | 6 | Sneasel
// ? 0x1c082 | 7 | Aipom
// ? 0x1c083 | 0 | Remoraid
// ? 0x1c083 | 1 | Mantine
// ? 0x1c083 | 2 | Qwilfish
// ? 0x1c083 | 3 | Meditite
// ? 0x1c083 | 4 | Dunsparce
// ? 0x1c083 | 5 | Swablu
// ? 0x1c083 | 6 | Sudowoodo
// ? 0x1c083 | 7 | Hitmontop
// ? 0x1c085 | 6 | Togetic
// ? 0x1c086 | 2 | Smeargle
// ? 0x1c086 | 3 | Ursaring
// ? 0x1c086 | 4 | Shuckle

// todo 0x1c089 | 4 | Is Battle Mode?
// todo 0x1c089 | 5 | Is Battle Mode?
// todo 0x1c0f5 | uint8 | 10 = Agate Village
// todo 0x1c0ff | uint8 | 02 = The Under
// todo 0x1c106 | uint8 | 40 = Construction Lot access / Realgam Tower
// todo 0x1c123 | uint8 | 04 = Snagem Hideout
// todo 0x1c178 | uint8 | 10 = Shadow Pokémon Lab

// # Ribbon Titles
// ? 0x1c464 | uint8 | Marine Ribbon
// ? 0x1c465 | uint8 | Land Ribbon
// ? 0x1c466 | uint8 | Sky Ribbon
// ? 0x1c467 | uint8 | Country Ribbon
// ? 0x1c468 | uint8 | National Ribbon
// ? 0x1c469 | uint8 | Earth Ribbon
// ? 0x1c46a | uint8 | World Ribbon
