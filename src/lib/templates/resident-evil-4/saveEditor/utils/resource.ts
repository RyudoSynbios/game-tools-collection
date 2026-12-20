import type { Resource, ResourceGroups } from "$lib/types";

const itemTypes = [
  { index: 0x0, name: "Weapons" },
  { index: 0x1, name: "Weapon Parts" },
  { index: 0x2, name: "Ammo" },
  { index: 0x3, name: "Medicines" },
  { index: 0x4, name: "Miscellaneous" },
  { index: 0x5, name: "Special Items" },
  { index: 0x6, name: "Key Items" },
  { index: 0x7, name: "Treasures" },
  { index: 0x8, name: "Bottle Caps" },
  { index: 0x9, name: "Files" },
];

// prettier-ignore
export const itemList = [
  { index: 0x023, type: 0x0              , name: "Handgun"                            , characters: "x-", size: [3, 2], maxTune: [7, 3, 3, 6] },
  { index: 0x025, type: 0x0              , name: "Red9"                               , characters: "x-", size: [4, 2], maxTune: [7, 3, 3, 6] },
  { index: 0x021, type: 0x0              , name: "Punisher"                           , characters: "xx", size: [3, 2], maxTune: [7, 3, 3, 6] },
  { index: 0x027, type: 0x0              , name: "Blacktail"                          , characters: "xx", size: [3, 2], maxTune: [7, 3, 3, 6] },
  { index: 0x003, type: 0x0              , name: "Matilda"                            , characters: "x-", size: [5, 2], maxTune: [6, 1, 3, 7] },
  { index: 0x029, type: 0x0              , name: "Broken Butterfly"                   , characters: "x-", size: [4, 2], maxTune: [7, 1, 3, 4] },
  { index: 0x02a, type: 0x0              , name: "Killer7"                            , characters: "x-", size: [4, 2], maxTune: [3, 1, 3, 3] },
  { index: 0x037, type: 0x0              , name: "Handcannon"                         , characters: "x-", size: [4, 2], maxTune: [7, 1, 3, 7] },
  { index: 0x02c, type: 0x0              , name: "Shotgun"                            , characters: "x-", size: [8, 2], maxTune: [7, 1, 3, 6] },
  { index: 0x047, type: 0x0              , name: "Shotgun"                            , characters: "-x", size: [6, 2], maxTune: [6, 1, 2, 6] },
  { index: 0x094, type: 0x0              , name: "Riot Gun"                           , characters: "x-", size: [8, 2], maxTune: [7, 1, 3, 6] },
  { index: 0x02d, type: 0x0              , name: "Striker"                            , characters: "x-", size: [5, 2], maxTune: [6, 1, 3, 7] },
  { index: 0x02e, type: 0x0              , name: "Rifle"                              , characters: "x-", size: [9, 1], maxTune: [7, 1, 3, 6] },
  { index: 0x02f, type: 0x0              , name: "Rifle (semi-auto)"                  , characters: "xx", size: [7, 2], maxTune: [6, 2, 3, 6] },
  { index: 0x030, type: 0x0              , name: "TMP"                                , characters: "xx", size: [3, 2], maxTune: [7, 1, 3, 6] },
  { index: 0x03e, type: 0x0              , name: "Custom TMP"                         , characters: "x-", size: [4, 2], maxTune: [7, 1, 3, 6] },
  { index: 0x036, type: 0x0              , name: "Mine Thrower"                       , characters: "x-", size: [5, 2], maxTune: [4, 1, 2, 3] },
  { index: 0x034, type: 0x0              , name: "Chicago Typewriter"                 , characters: "x-", size: [7, 3], maxTune: [7, 1, 1, 7] },
  { index: 0x053, type: 0x0              , name: "Chicago Typewriter"                 , characters: "-x", size: [7, 3], maxTune: [7, 1, 1, 7] },
  { index: 0x010, type: 0x0              , name: "Bowgun"                             , characters: "-x", size: [5, 3], maxTune: [1, 1, 1, 1] },
  { index: 0x035, type: 0x0              , name: "Rocket Launcher"                    , characters: "x-", size: [8, 2] },
  { index: 0x017, type: 0x0              , name: "Rocket Launcher (Special)"          , characters: "x-", size: [8, 2] },
  { index: 0x06d, type: 0x0              , name: "Infinite Launcher"                  , characters: "x-", size: [8, 2] },
  { index: 0x041, type: 0x0              , name: "P.R.L. 412"                         , characters: "/-", size: [7, 3] },
  { index: 0x052, type: 0x0              , name: "Krauser's Bow"                      , characters: "x-", size: [7, 3] },
  { index: 0x00e, type: 0x0              , name: "Flash Grenade"                      , characters: "xx", size: [1, 2] },
  { index: 0x001, type: 0x0              , name: "Hand Grenade"                       , characters: "xx", size: [1, 2] },
  { index: 0x002, type: 0x0              , name: "Incendiary Grenade"                 , characters: "xx", size: [1, 2] },
  { index: 0x03f, type: 0x1              , name: "Silencer (Handgun)"                 , characters: "x-", size: [2, 1] },
  { index: 0x042, type: 0x1              , name: "Stock (Red9)"                       , characters: "x-", size: [3, 1] },
  { index: 0x043, type: 0x1              , name: "Stock (TMP)"                        , characters: "x-", size: [2, 2] },
  { index: 0x044, type: 0x1              , name: "Scope (Rifle)"                      , characters: "x-", size: [3, 1] },
  { index: 0x045, type: 0x1              , name: "Scope (semi-auto rifle)"            , characters: "x-", size: [3, 1] },
  { index: 0x0aa, type: 0x1              , name: "Scope (Mine Thrower)"               , characters: "x-", size: [2, 2] },
  { index: 0x0c5, type: 0x1              , name: "Infrared Scope"                     , characters: "x-", size: [3, 1] },
  { index: 0x004, type: 0x2              , name: "Handgun Ammo"                       , characters: "xx", size: [2, 1] },
  { index: 0x018, type: 0x2              , name: "Shotgun Shells"                     , characters: "xx", size: [2, 1] },
  { index: 0x000, type: 0x2              , name: "Magnum Ammo"                        , characters: "x-", size: [2, 1] },
  { index: 0x007, type: 0x2              , name: "Rifle Ammo"                         , characters: "xx", size: [2, 1] },
  { index: 0x020, type: 0x2              , name: "TMP Ammo"                           , characters: "xx", size: [2, 1] },
  { index: 0x046, type: 0x2              , name: "Mine-Darts"                         , characters: "x-", size: [2, 1] },
  { index: 0x01a, type: 0x2              , name: "Handcannon Ammo"                    , characters: "x-", size: [2, 1] },
  { index: 0x06a, type: 0x2              , name: "Chicago Typewriter Ammo"            , characters: "x-", size: [2, 1] },
  { index: 0x072, type: 0x2              , name: "Arrows"                             , characters: "x-", size: [4, 1] },
  { index: 0x011, type: 0x2              , name: "Bowgun Bolts"                       , characters: "-x", size: [4, 1] },
  { index: 0x006, type: 0x3              , name: "Green Herb"                         , characters: "xx", size: [1, 2] },
  { index: 0x012, type: 0x3              , name: "Green Herb (x2)"                    , characters: "xx", size: [1, 2] },
  { index: 0x013, type: 0x3              , name: "Green Herb (x3)"                    , characters: "xx", size: [1, 2] },
  { index: 0x019, type: 0x3              , name: "Red Herb"                           , characters: "xx", size: [1, 2] },
  { index: 0x01c, type: 0x3              , name: "Yellow Herb"                        , characters: "xx", size: [1, 2] },
  { index: 0x014, type: 0x3              , name: "Mixed Herbs (G+R)"                  , characters: "xx", size: [1, 2] },
  { index: 0x016, type: 0x3              , name: "Mixed Herbs (G+Y)"                  , characters: "xx", size: [1, 2] },
  { index: 0x0a8, type: 0x3              , name: "Mixed Herbs (R+Y)"                  , characters: "xx", size: [1, 2] },
  { index: 0x015, type: 0x3              , name: "Mixed Herbs (G+R+Y)"                , characters: "xx", size: [1, 2] },
  { index: 0x005, type: 0x3              , name: "First Aid Spray"                    , characters: "xx", size: [1, 2] },
  { index: 0x008, type: 0x3              , name: "Chicken Egg"                        , characters: "xx", size: [1, 1] },
  { index: 0x009, type: 0x3              , name: "Brown Chicken Egg"                  , characters: "xx", size: [1, 1] },
  { index: 0x00a, type: 0x3              , name: "Gold Chicken Egg"                   , characters: "xx", size: [1, 1] },
  { index: 0x095, type: 0x3              , name: "Black Bass"                         , characters: "xx", size: [1, 3] },
  { index: 0x097, type: 0x3              , name: "Black Bass (L)"                     , characters: "xx", size: [2, 6] },
  { index: 0x00c, type: 0x4              , name: "Plaga Sample"                       , characters: "xx", size: [1, 2] },
  { index: 0x07c, type: 0x5, subtype: 0x0, name: "Attache Case S"                      },
  { index: 0x07d, type: 0x5, subtype: 0x0, name: "Attache Case M"                      },
  { index: 0x07e, type: 0x5, subtype: 0x0, name: "Attache Case L"                      },
  { index: 0x07f, type: 0x5, subtype: 0x0, name: "Attache Case XL"                     },
  { index: 0x054, type: 0x5, subtype: 0x1, name: "Treasure Map (Castle)"               },
  { index: 0x055, type: 0x5, subtype: 0x1, name: "Treasure Map (Island)"               },
  { index: 0x0a9, type: 0x5, subtype: 0x1, name: "Treasure Map (Village)"              },
  { index: 0x10b, type: 0x5, subtype: 0x2, name: "Mission 1 Treasure Map"              },
  { index: 0x10c, type: 0x5, subtype: 0x2, name: "Mission 2 Treasure Map"              },
  { index: 0x10d, type: 0x5, subtype: 0x2, name: "Mission 3 Treasure Map"              },
  { index: 0x10e, type: 0x5, subtype: 0x2, name: "Mission 4 Treasure Map"              },
  { index: 0x10f, type: 0x5, subtype: 0x2, name: "Mission 5 Treasure Map"              },
  { index: 0x0fe, type: 0x5, subtype: 0x3, name: "Tactical Vest"                       },
  { index: 0x0a4, type: 0x6, subtype: 0x0, name: "Emblem (Right half)"                 },
  { index: 0x0a5, type: 0x6, subtype: 0x0, name: "Emblem (Left half)"                  },
  { index: 0x0a6, type: 0x6, subtype: 0x0, name: "Hexagonal Emblem"                    },
  { index: 0x03b, type: 0x6, subtype: 0x0, name: "Insignia Key"                        },
  { index: 0x03c, type: 0x6, subtype: 0x0, name: "Round Insignia"                      },
  { index: 0x08b, type: 0x6, subtype: 0x0, name: "Old Key"                             },
  { index: 0x08c, type: 0x6, subtype: 0x0, name: "Camp Key"                            },
  { index: 0x03d, type: 0x6, subtype: 0x0, name: "False Eye"                           },
  { index: 0x0c4, type: 0x6, subtype: 0x1, name: "Platinum Sword"                      },
  { index: 0x080, type: 0x6, subtype: 0x1, name: "Golden Sword"                        },
  { index: 0x0a7, type: 0x6, subtype: 0x1, name: "Castle Gate Key"                     },
  { index: 0x0c3, type: 0x6, subtype: 0x1, name: "Prison Key"                          },
  { index: 0x0a3, type: 0x6, subtype: 0x1, name: "Gallery Key"                         },
  { index: 0x01f, type: 0x6, subtype: 0x1, name: "Goat Ornament"                       },
  { index: 0x01e, type: 0x6, subtype: 0x1, name: "Lion Ornament"                       },
  { index: 0x039, type: 0x6, subtype: 0x1, name: "Serpent Ornament"                    },
  { index: 0x069, type: 0x6, subtype: 0x1, name: "Moonstone (Left half)"               },
  { index: 0x03a, type: 0x6, subtype: 0x1, name: "Moonstone (Right half)"              },
  { index: 0x07a, type: 0x6, subtype: 0x1, name: "Blue Moonstone"                      },
  { index: 0x01d, type: 0x6, subtype: 0x1, name: "Stone Tablet"                        },
  { index: 0x00f, type: 0x6, subtype: 0x1, name: "Salazar Family Insignia"             },
  { index: 0x06e, type: 0x6, subtype: 0x1, name: "King's Grail"                        },
  { index: 0x06f, type: 0x6, subtype: 0x1, name: "Queen's Grail"                       },
  { index: 0x08d, type: 0x6, subtype: 0x1, name: "Dynamite"                            },
  { index: 0x07b, type: 0x6, subtype: 0x1, name: "Key to the Mine"                     },
  { index: 0x082, type: 0x6, subtype: 0x1, name: "Stone of Sacrifice"                  },
  { index: 0x084, type: 0x6, subtype: 0x2, name: "Freezer Card Key"                    },
  { index: 0x092, type: 0x6, subtype: 0x2, name: "Waste Disposal Card Key"             },
  { index: 0x083, type: 0x6, subtype: 0x2, name: "Storage Room Card Key"               },
  { index: 0x085, type: 0x6, subtype: 0x2, name: "Piece of the Holy Beast, Panther"    },
  { index: 0x087, type: 0x6, subtype: 0x2, name: "Piece of the Holy Beast, Eagle"      },
  { index: 0x086, type: 0x6, subtype: 0x2, name: "Piece of the Holy Beast, Serpent"    },
  { index: 0x074, type: 0x6, subtype: 0x2, name: "Emergency Lock Card Key"             },
  { index: 0x088, type: 0x6, subtype: 0x2, name: "Jet-ski Key"                         },
  { index: 0x076, type: 0x6, subtype: 0x3, name: "Green Catseye"                       },
  { index: 0x081, type: 0x6, subtype: 0x3, name: "Iron Key"                            },
  { index: 0x08e, type: 0x6, subtype: 0x3, name: "Lift Activation Key"                 },
  { index: 0x01b, type: 0x6, subtype: 0x3, name: "Hourglass w/ gold decor"             },
  { index: 0x031, type: 0x6, subtype: 0x3, name: "Activation Key (blue)"               },
  { index: 0x033, type: 0x6, subtype: 0x3, name: "Activation Key (red)"                },
  { index: 0x057, type: 0x7, subtype: 0x0, name: "Spinel"                              },
  { index: 0x056, type: 0x7, subtype: 0x0, name: "Velvet Blue"                         },
  { index: 0x0a1, type: 0x7, subtype: 0x0, name: "Emerald"                             },
  { index: 0x077, type: 0x7, subtype: 0x0, name: "Ruby"                                },
  { index: 0x089, type: 0x7, subtype: 0x0, name: "Dirty Pearl Pendant"                 },
  { index: 0x058, type: 0x7, subtype: 0x0, name: "Pearl Pendant"                       },
  { index: 0x08a, type: 0x7, subtype: 0x0, name: "Dirty Brass Pocket Watch"            },
  { index: 0x059, type: 0x7, subtype: 0x0, name: "Brass Pocket Watch"                  },
  { index: 0x05a, type: 0x7, subtype: 0x0, name: "Elegant Headdress"                   },
  { index: 0x05b, type: 0x7, subtype: 0x0, name: "Antique Pipe"                        },
  { index: 0x05c, type: 0x7, subtype: 0x0, name: "Gold Bangle w/ Pearls"               },
  { index: 0x05d, type: 0x7, subtype: 0x0, name: "Amber Ring"                          },
  { index: 0x05f, type: 0x7, subtype: 0x1, name: "Green Catseye"                       },
  { index: 0x060, type: 0x7, subtype: 0x1, name: "Red Catseye"                         },
  { index: 0x061, type: 0x7, subtype: 0x1, name: "Yellow Catseye"                      },
  { index: 0x05e, type: 0x7, subtype: 0x2, name: "Beerstein"                           },
  { index: 0x062, type: 0x7, subtype: 0x2, name: "Beerstein w/ (G)"                    },
  { index: 0x063, type: 0x7, subtype: 0x2, name: "Beerstein w/ (R)"                    },
  { index: 0x064, type: 0x7, subtype: 0x2, name: "Beerstein w/ (Y)"                    },
  { index: 0x065, type: 0x7, subtype: 0x2, name: "Beerstein w/ (G,R)"                  },
  { index: 0x066, type: 0x7, subtype: 0x2, name: "Beerstein w/ (G,Y)"                  },
  { index: 0x067, type: 0x7, subtype: 0x2, name: "Beerstein w/ (R,Y)"                  },
  { index: 0x068, type: 0x7, subtype: 0x2, name: "Beerstein w/ (G,R,Y)"                },
  { index: 0x0b9, type: 0x7, subtype: 0x3, name: "Green Eye"                           },
  { index: 0x0ba, type: 0x7, subtype: 0x3, name: "Red Eye"                             },
  { index: 0x0bb, type: 0x7, subtype: 0x3, name: "Blue Eye"                            },
  { index: 0x0b8, type: 0x7, subtype: 0x4, name: "Butterfly Lamp"                      },
  { index: 0x0bc, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (G)"              },
  { index: 0x0bd, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (R)"              },
  { index: 0x0be, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (B)"              },
  { index: 0x0bf, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (G,R)"            },
  { index: 0x0c0, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (G,B)"            },
  { index: 0x0c1, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (R,B)"            },
  { index: 0x0c2, type: 0x7, subtype: 0x4, name: "Butterefly Lamp w/ (R,G,B)"          },
  { index: 0x0c7, type: 0x7, subtype: 0x5, name: "Green Gem"                           },
  { index: 0x0c8, type: 0x7, subtype: 0x5, name: "Red Gem"                             },
  { index: 0x0c9, type: 0x7, subtype: 0x5, name: "Purple Gem"                          },
  { index: 0x0c6, type: 0x7, subtype: 0x6, name: "Elegant Mask"                        },
  { index: 0x0ca, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (G)"                 },
  { index: 0x0cb, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (R)"                 },
  { index: 0x0cc, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (P)"                 },
  { index: 0x0cd, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (G,R)"               },
  { index: 0x0ce, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (G,P)"               },
  { index: 0x0cf, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (R,P)"               },
  { index: 0x0d0, type: 0x7, subtype: 0x6, name: "Elegant Mask w/ (R,G,P)"             },
  { index: 0x08f, type: 0x7, subtype: 0x7, name: "Gold Bangle"                         },
  { index: 0x098, type: 0x7, subtype: 0x7, name: "Illuminados Pendant"                 },
  { index: 0x070, type: 0x7, subtype: 0x7, name: "Staff of Royalty"                    },
  { index: 0x093, type: 0x7, subtype: 0x7, name: "Elegant Chessboard"                  },
  { index: 0x090, type: 0x7, subtype: 0x7, name: "Elegant Perfume Bottle"              },
  { index: 0x091, type: 0x7, subtype: 0x7, name: "Mirror w/ Pearls & Rubies"           },
  { index: 0x096, type: 0x7, subtype: 0x7, name: "Hourglass w/ gold decor"             },
  { index: 0x09b, type: 0x7, subtype: 0x8, name: "Crown Jewel"                         },
  { index: 0x09c, type: 0x7, subtype: 0x8, name: "Royal Insignia"                      },
  { index: 0x09a, type: 0x7, subtype: 0x9, name: "Crown"                               },
  { index: 0x09d, type: 0x7, subtype: 0x9, name: "Crown with Jewels"                   },
  { index: 0x09e, type: 0x7, subtype: 0x9, name: "Crown with an insignia"              },
  { index: 0x09f, type: 0x7, subtype: 0x9, name: "Salazar Family Crown"                },
  { index: 0x0d2, type: 0x7, subtype: 0xa, name: "Green Stone of Judgment"             },
  { index: 0x0d3, type: 0x7, subtype: 0xa, name: "Red Stone of Faith"                  },
  { index: 0x0d4, type: 0x7, subtype: 0xa, name: "Blue Stone of Treason"               },
  { index: 0x0d1, type: 0x7, subtype: 0xb, name: "Golden Lynx"                         },
  { index: 0x0d5, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (G)"                  },
  { index: 0x0d6, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (R)"                  },
  { index: 0x0d7, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (B)"                  },
  { index: 0x0d8, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (G,R)"                },
  { index: 0x0d9, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (G,B)"                },
  { index: 0x0da, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (R,B)"                },
  { index: 0x0db, type: 0x7, subtype: 0xb, name: "Golden Lynx w/ (G,R,B)"              },
  { index: 0x0a2, type: 0x8              , name: "Bottle Caps"                         },
  { index: 0x0dc, type: 0x8              , name: "Leon w/ rocket launcher"             },
  { index: 0x0dd, type: 0x8              , name: "Leon w/ shotgun"                     },
  { index: 0x0de, type: 0x8              , name: "Leon w/ handgun"                     },
  { index: 0x0df, type: 0x8              , name: "Ashley Graham"                       },
  { index: 0x0e0, type: 0x8              , name: "Luis Sera"                           },
  { index: 0x0f0, type: 0x8              , name: "Ada Wong"                            },
  { index: 0x0e1, type: 0x8              , name: "Don Jose"                            },
  { index: 0x0e2, type: 0x8              , name: "Don Diego"                           },
  { index: 0x0e3, type: 0x8              , name: "Don Estéban"                         },
  { index: 0x0e4, type: 0x8              , name: "Don Manuel"                          },
  { index: 0x0e5, type: 0x8              , name: "Dr. Salvador"                        },
  { index: 0x0f1, type: 0x8              , name: "Bella Sisters"                       },
  { index: 0x0e6, type: 0x8              , name: "Merchant"                            },
  { index: 0x0e7, type: 0x8              , name: "Zealot w/ scythe"                    },
  { index: 0x0e8, type: 0x8              , name: "Zealot w/ shield"                    },
  { index: 0x0e9, type: 0x8              , name: "Zealot w/ bowgun"                    },
  { index: 0x0ea, type: 0x8              , name: "Leader Zealot"                       },
  { index: 0x0f2, type: 0x8              , name: "Don Pedro"                           },
  { index: 0x0eb, type: 0x8              , name: "Soldier w/ dynamite"                 },
  { index: 0x0ec, type: 0x8              , name: "Soldier w/ stun-rod"                 },
  { index: 0x0ed, type: 0x8              , name: "Soldier w/ Hammer"                   },
  { index: 0x0ee, type: 0x8              , name: "Isabel"                              },
  { index: 0x0ef, type: 0x8              , name: "Maria"                               },
  { index: 0x0f3, type: 0x8              , name: "J.J."                                },
  { index: 0x0ac, type: 0x9, subtype: 0x0, name: "Playing Manual 1"                    },
  { index: 0x0ad, type: 0x9, subtype: 0x0, name: "Info on Ashley"                      },
  { index: 0x0ae, type: 0x9, subtype: 0x0, name: "Playing Manual 2"                    },
  { index: 0x0af, type: 0x9, subtype: 0x0, name: "Alert Order"                         },
  { index: 0x0b0, type: 0x9, subtype: 0x0, name: "About the Blue Medallions"           },
  { index: 0x0b1, type: 0x9, subtype: 0x0, name: "Chief's Note"                        },
  { index: 0x0b2, type: 0x9, subtype: 0x0, name: "Closure of the Church"               },
  { index: 0x0b3, type: 0x9, subtype: 0x0, name: "Anonymous Letter"                    },
  { index: 0x0b4, type: 0x9, subtype: 0x0, name: "Playing Manual 3"                    },
  { index: 0x0b5, type: 0x9, subtype: 0x0, name: "Sera and the 3rd Party"              },
  { index: 0x0b6, type: 0x9, subtype: 0x0, name: "Two Routes"                          },
  { index: 0x0b7, type: 0x9, subtype: 0x0, name: "Village's Last Defense"              },
  { index: 0x048, type: 0x9, subtype: 0x1, name: "Capture Luis Sera"                   },
  { index: 0x049, type: 0x9, subtype: 0x1, name: "Target Practice"                     },
  { index: 0x04a, type: 0x9, subtype: 0x1, name: "Luis' Memo"                          },
  { index: 0x04b, type: 0x9, subtype: 0x1, name: "Castellan Memo"                      },
  { index: 0x04d, type: 0x9, subtype: 0x1, name: "Butler's Memo"                       },
  { index: 0x04e, type: 0x9, subtype: 0x1, name: "Sample Retrieved"                    },
  { index: 0x04f, type: 0x9, subtype: 0x1, name: "Ritual Preparation"                  },
  { index: 0x050, type: 0x9, subtype: 0x1, name: "Luis' Memo 2"                        },
  { index: 0x0f4, type: 0x9, subtype: 0x1, name: "Letter from Ada"                     },
  { index: 0x04c, type: 0x9, subtype: 0x1, name: "Female Intruder"                     },
  { index: 0x0f5, type: 0x9, subtype: 0x2, name: "Luis' Memo 3"                        },
  { index: 0x0f6, type: 0x9, subtype: 0x2, name: "Paper Airplane"                      },
  { index: 0x0f7, type: 0x9, subtype: 0x2, name: "Our Plan"                            },
  { index: 0x0f8, type: 0x9, subtype: 0x2, name: "Luis' Memo 4"                        },
  { index: 0x0f9, type: 0x9, subtype: 0x2, name: "Krauser's Note"                      },
  { index: 0x0fa, type: 0x9, subtype: 0x2, name: "Luis' Memo 5"                        },
  { index: 0x0fb, type: 0x9, subtype: 0x2, name: "Our Mission"                         },
  { index: 0x106, type: 0x9, subtype: 0x3, name: "Mission Directives 1"                },
  { index: 0x107, type: 0x9, subtype: 0x3, name: "Mission Directives 2"                },
  { index: 0x108, type: 0x9, subtype: 0x3, name: "Mission Directives 3"                },
  { index: 0x109, type: 0x9, subtype: 0x3, name: "Mission Directives 4"                },
  { index: 0x10a, type: 0x9, subtype: 0x3, name: "Mission Directives 5"                },
  // { index: 0x00b, type: 0x0              , name: "aaa"                                 }, // Unused
  // { index: 0x00d, type: 0x0              , name: "Krauser's Knife"                     }, // Unused
  // { index: 0x022, type: 0x0              , name: "Punisher w/ Silencer"                }, // Unused
  // { index: 0x024, type: 0x0              , name: "Handgun w/ Silencer"                 }, // Unused
  // { index: 0x026, type: 0x0              , name: "Red9 w/ Stock"                       }, // Unused
  // { index: 0x028, type: 0x0              , name: "Blacktail w/ Silencer"               }, // Unused
  // { index: 0x02b, type: 0x0              , name: "Killer7 w/ Silencer"                 }, // Unused
  // { index: 0x032, type: 0x0              , name: "TMP w/ Stock"                        }, // Unused
  // { index: 0x038, type: 0x0              , name: "Combat Knife"                        }, // Unused
  // { index: 0x040, type: 0x0              , name: "Punisher"                            }, // Unused
  // { index: 0x051, type: 0x0              , name: "Rifle (semi-auto) w/ Infrared Scope" }, // Unused
  // { index: 0x06b, type: 0x0              , name: "Rifle + Scope"                       }, // Unused
  // { index: 0x06c, type: 0x0              , name: "Rifle (semi-auto) w/ Scope"          }, // Unused
  // { index: 0x071, type: 0x0              , name: "Gold Bars"                           }, // Unused
  // { index: 0x073, type: 0x0              , name: "Bonus Time"                          }, // Unused
  // { index: 0x075, type: 0x0              , name: "Bonus Points"                        }, // Unused
  // { index: 0x078, type: 0x0              , name: "Treasure Box (S)"                    }, // Unused
  // { index: 0x079, type: 0x0              , name: "Treasure Box (L)"                    }, // Unused
  // { index: 0x099, type: 0x0              , name: "Rifle w/ Infrared Scope"             }, // Unused
  // { index: 0x0a0, type: 0x0              , name: "Rife Ammo (Infrared)"                }, // Unused
  // { index: 0x0ab, type: 0x0              , name: "Mine Thrower + Scope"                }, // Unused
  // { index: 0x0fc, type: 0x0              , name: "aaa"                                 }, // Unused
  // { index: 0x0fd, type: 0x0              , name: "aaa"                                 }, // Unused
  // { index: 0x0ff, type: 0x0              , name: "aaa"                                 }, // Unused
  // { index: 0x100, type: 0x0              , name: "Punisher"                            }, // Unused
  // { index: 0x101, type: 0x0              , name: "Handgun"                             }, // Unused
  // { index: 0x102, type: 0x0              , name: "Shotgun"                             }, // Unused
  // { index: 0x103, type: 0x0              , name: "Mine Thrower"                        }, // Unused
  // { index: 0x104, type: 0x0              , name: "Handcannon"                          }, // Unused
  // { index: 0x105, type: 0x0              , name: "Mine Thrower + Scope"                }, // Unused
];

export const itemsGroups: ResourceGroups = itemTypes
  .filter((type) => type.index <= 0x4)
  .map((type) => ({
    name: type.name,
    options: [],
  }));
export const itemsOrder: number[] = [0xffff];

itemList
  .filter((item) => item.type <= 0x4)
  .forEach((item) => {
    itemsGroups[item.type].options.push(item.index);
    itemsOrder.push(item.index);
  });

const areaList = [
  { index: 0x0, name: "Village" },
  { index: 0x1, name: "Castle" },
  { index: 0x2, name: "Island" },
];

// prettier-ignore
export const locationList = [
  { index: 0x0100, area: 0x0, name: "Hunter's Lodge"             , coordinates: [-54312,   -377,  -14754], orientation:  1 },
  { index: 0x0113, area: 0x0, name: "Farm"                       , coordinates: [-42093,     18,   -3000], orientation: -1 },
  { index: 0x0106, area: 0x0, name: "Old House"                  , coordinates: [140529,  -9240,  -41242], orientation:  2 },
  { index: 0x0104, area: 0x0, name: "Valley Storage Building"    , coordinates: [-10245,      0,    5609], orientation:  0 },
  { index: 0x0105, area: 0x0, name: "Village Chief's Manor"      , coordinates: [ 15624,   3151,    6243], orientation:  0 },
  { index: 0x0112, area: 0x0, name: "Town Hall"                  , coordinates: [-15906,      0,  -15506], orientation:  0 },
  { index: 0x010e, area: 0x0, name: "Quarry Merchant Hideout"    , coordinates: [-55231, -13516,   30001], orientation: -2 },
  { index: 0x010a, area: 0x0, name: "Lake: Entry Path Shack"     , coordinates: [-67863,     99,   28085], orientation:  1 },
  { index: 0x011b, area: 0x0, name: "Lake: South Dock Shack"     , coordinates: [128447,   -175,  172504], orientation:  0 },
  { index: 0x011c, area: 0x0, name: "Merchant Shed"              , coordinates: [120319,     76,  -41030], orientation:  0 },
  { index: 0x0117, area: 0x0, name: "Church"                     , coordinates: [  9155,  -2507,    2885], orientation:  0 },
  { index: 0x010f, area: 0x0, name: "Storage Building"           , coordinates: [ -2189,      0,   38207], orientation: -2 },
  { index: 0x110f, area: 0x0, name: "Gondola Exit Path"          , coordinates: [ 38698, -31223, -164005], orientation: -1 },
  { index: 0x0200, area: 0x1, name: "Entrance Courtyard"         , coordinates: [ 88129,  10118,  -62263], orientation:  2 },
  { index: 0x0203, area: 0x1, name: "Audience Hall"              , coordinates: [  3344,   2000,  -29383], orientation:  2 },
  { index: 0x0204, area: 0x1, name: "Hall of Rites"              , coordinates: [   964,      0,  -30242], orientation:  2 },
  { index: 0x020a, area: 0x1, name: "Windowed Passage"           , coordinates: [  1572,     11,   -4096], orientation:  1 },
  { index: 0x020b, area: 0x1, name: "Courtyard Lounge"           , coordinates: [ 31605,   3999,    9034], orientation:  1 },
  { index: 0x020f, area: 0x1, name: "Connecting Passage"         , coordinates: [ 86472,   5499,   44875], orientation:  0 },
  { index: 0x020d, area: 0x1, name: "Servant's Hallway"          , coordinates: [-18601,      0,    -212], orientation:  0 },
  { index: 0x0206, area: 0x1, name: "Instruction Hall"           , coordinates: [-10704,   8000,   -4144], orientation:  1 },
  { index: 0x0210, area: 0x1, name: "Dragon Hall Access"         , coordinates: [ -3175,      0,  -11936], orientation: -3 },
  { index: 0x0211, area: 0x1, name: "Main Gallery"               , coordinates: [ 13196,      0,   28176], orientation: -1 },
  { index: 0x0214, area: 0x1, name: "Ballroom"                   , coordinates: [  1001,   1505,   42366], orientation:  0 },
  { index: 0x1214, area: 0x1, name: "Throne Room Crossing"       , coordinates: [  1724,      5,  -24614], orientation:  2 },
  { index: 0x0229, area: 0x1, name: "Pit"                        , coordinates: [ -4056, -16330,    3395], orientation: -3 },
  { index: 0x0220, area: 0x1, name: "Mine Entrance"              , coordinates: [  3777,      0,   -6000], orientation:  2 },
  { index: 0x0225, area: 0x1, name: "Merchant Shack"             , coordinates: [-19312,   1499,   -1793], orientation:  1 },
  { index: 0x0226, area: 0x1, name: "Cathedral Entrance Passage" , coordinates: [ -1887,   5000,   12793], orientation:  2 },
  { index: 0x0227, area: 0x1, name: "Tower 5F"                   , coordinates: [ -2636,  39499,   18683], orientation: -2 },
  { index: 0x022a, area: 0x1, name: "Docks"                      , coordinates: [ 34926,  -8500,  -38358], orientation: -1 },
  { index: 0x0300, area: 0x2, name: "Island Bay"                 , coordinates: [ 28979, -17000,  -41165], orientation: -2 },
  { index: 0x0301, area: 0x2, name: "Research Facility Approach" , coordinates: [ 26220,  -6000,  -25115], orientation:  0 },
  { index: 0x0306, area: 0x2, name: "Stairway Passage"           , coordinates: [ -3474,      0,   -1736], orientation: -1 },
  { index: 0x030e, area: 0x2, name: "Cupboard"                   , coordinates: [ -1731,  -2173,   19081], orientation:  0 },
  { index: 0x030c, area: 0x2, name: "Storage Room"               , coordinates: [  8137,      0,   -2169], orientation:  1 },
  { index: 0x0312, area: 0x2, name: "Waste Disposal"             , coordinates: [ -9065,      0,   27131], orientation: -1 },
  { index: 0x0315, area: 0x2, name: "Altar Hall"                 , coordinates: [-13687,     76,   -8277], orientation: -1 },
  { index: 0x0316, area: 0x2, name: "Altar Room"                 , coordinates: [   764,     34,   -3105], orientation:  0 },
  { index: 0x031a, area: 0x2, name: "Cave"                       , coordinates: [ 37610,  -3187,    8459], orientation:  0 },
  { index: 0x031d, area: 0x2, name: "Underground Passage"        , coordinates: [ 35638, -12979,  -44584], orientation: -3 },
  { index: 0x0320, area: 0x2, name: "Commando Base Entrance Path", coordinates: [ 28224,   6048,   62084], orientation:  3 },
  { index: 0x0326, area: 0x2, name: "Cell Wing"                  , coordinates: [ -5821,   3242,   -9036], orientation:  0 },
  { index: 0x0330, area: 0x2, name: "Surgical Extraction Room"   , coordinates: [  7806,  -4649,    7377], orientation: -1 },
  { index: 0x0331, area: 0x2, name: "Construction Site"          , coordinates: [-37143,   6375,   37384], orientation:  0 },
  { index: 0x0501, area: 0x0, name: "Town Hall"                  , coordinates: [-16516,      0,  -15728], orientation:  0, separateWays: true },
  { index: 0x0506, area: 0x0, name: "Village Chief's Manor"      , coordinates: [ 13861,   6343,    3895], orientation: -1, separateWays: true },
  { index: 0x0505, area: 0x0, name: "Farm"                       , coordinates: [-42106,     17,   -3121], orientation: -1, separateWays: true },
  { index: 0x0507, area: 0x0, name: "Old House"                  , coordinates: [140932,  -9240,  -41209], orientation:  3, separateWays: true },
  { index: 0x0508, area: 0x0, name: "Gondola Exit Path"          , coordinates: [ 38698, -31223, -163778], orientation: -1, separateWays: true },
  { index: 0x0508, area: 0x0, name: "Storage Building"           , coordinates: [ -2266,     -0,   38250], orientation: -2, separateWays: true },
  { index: 0x050e, area: 0x1, name: "Courtyard Lounge"           , coordinates: [ 31605,   3999,    8633], orientation:  0, separateWays: true },
  { index: 0x0512, area: 0x2, name: "Bulldozer Area"             , coordinates: [-55639, -40516,   -3097], orientation:  2, separateWays: true },
  { index: 0x0513, area: 0x2, name: "Exit Walkway"               , coordinates: [ 35285,     -0,  -13604], orientation:  0, separateWays: true },
  { index: 0x0516, area: 0x2, name: "Altar Room"                 , coordinates: [  3909,   2025,    7830], orientation:  0, separateWays: true },
  { index: 0x0518, area: 0x2, name: "Commando Base Entrance Path", coordinates: [ 28590,   6048,   67710], orientation: -2, separateWays: true },
  { index: 0x051b, area: 0x2, name: "Cell Wing"                  , coordinates: [ -5889,   3242,   -9038], orientation:  0, separateWays: true },
  { index: 0x051c, area: 0x2, name: "Security Base Exit Walkway" , coordinates: [-15930,  12193,    4995], orientation:  2, separateWays: true },
];

export const mainLocations: Resource = {};
export const separateWaysLocations: Resource = {};

export const locationsGroups: ResourceGroups = areaList.map((area) => ({
  name: area.name,
  options: [],
}));

export const locationsOrder: number[] = [];

locationList.forEach((location) => {
  if (location.separateWays) {
    separateWaysLocations[location.index] = location.name;
  } else {
    mainLocations[location.index] = location.name;
  }

  locationsGroups[location.area].options.push(location.index);
  locationsOrder.push(location.index);
});

export const mercenariesStageList = [
  { index: 0x0, name: "Village" },
  { index: 0x1, name: "Castle" },
  { index: 0x2, name: "Island" },
  { index: 0x3, name: "Dock" },
];
