import type { ItemGroup, ItemInt, ItemSection, ItemTabs } from "$lib/types";

export function pokemonStatsFragment(type: string, offset: number): ItemTabs {
  return {
    type: "tabs",
    items: [
      {
        name: "Status",
        items: [
          {
            type: "section",
            flex: true,
            noMargin: true,
            items: [
              ...(type === "daycare"
                ? [
                    {
                      id: "isDeposited",
                      name: "Is Deposited",
                      offset: offset - 0x8,
                      type: "variable",
                      dataType: "uint8",
                      hidden: true,
                    } as ItemInt,
                  ]
                : []),
              {
                id: `name-pokemonName-${type}-%index%`,
                name: "Name",
                offset: offset + 0x2e,
                length: 0x14,
                type: "variable",
                dataType: "string",
                letterDataType: "uint16",
                letterBigEndian: true,
                fallback: 0x20,
                endCode: 0x0,
                // regex:
                test: true,
              },
              {
                // id: `pokemonPreview-${type}-%index%`,
                name: "Pokémon",
                offset,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                resource: "pokemons",
                autocomplete: true,
                // hidden: type !== "daycare",
              },
              {
                // id: "pokemonUnset-31",
                name: "Level",
                offset: offset + 0x60,
                type: "variable",
                dataType: "uint8",
                min: 1,
                max: 100,
              },
              {
                // id: "pokemonUnset-8",
                name: "Experience",
                offset: offset + 0x5c,
                type: "variable",
                dataType: "uint32",
                bigEndian: true,
                // max: 1250000,
              },
              ...(type === "daycare"
                ? [
                    {
                      // id: "pokemonUnset-31",
                      name: "Deposited Level",
                      offset: offset - 0x7,
                      type: "variable",
                      dataType: "uint8",
                      min: 1,
                      max: 100,
                    } as ItemInt,
                  ]
                : []),
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              //     ...(type !== "daycare"
              //       ? [
              //           {
              //             id: `pokemonEgg-${type}-%index%`,
              //             name: "Egg Content",
              //             offset: offset,
              //             type: "variable",
              //             dataType: "uint8",
              //             resource: "pokemons",
              //             autocomplete: true,
              //             hidden: true,
              //           } as ItemInt,
              //         ]
              //       : []),
              //     {
              //       id: "pokemonUnset-21-gender",
              //       name: "Gender",
              //       offset: offset + 0x15,
              //       type: "variable",
              //       dataType: "upper4",
              //       resource: "genders",
              //     },
              //     {
              //       id: "pokemonUnset-21-unown",
              //       name: "Letter",
              //       offset: offset + 0x15,
              //       type: "variable",
              //       dataType: "uint16",
              //       bigEndian: true,
              //       resource: "unowns",
              //       autocomplete: true,
              //       hidden: true,
              //     },
              //     {
              //       id: "pokemonUnset-21-shiny",
              //       name: "Is Shiny",
              //       offset: offset + 0x15,
              //       type: "variable",
              //       dataType: "uint16",
              //       bigEndian: true,
              //       resource: "booleanShiny",
              //     },
              //     {
              //       id: `pokemonUnset-27-${type}-0-%index%`,
              //       name: "Friendship / Remaining Egg Cycles",
              //       offset: offset + 0x1b,
              //       type: "variable",
              //       dataType: "uint8",
              //     },
              {
                name: "Original Name",
                offset: offset + 0x44,
                length: 0x14,
                type: "variable",
                dataType: "string",
                letterDataType: "uint16",
                letterBigEndian: true,
                fallback: 0x20,
                endCode: 0x0,
                hidden: true,
              },
              {
                // id: "pokemonUnset-1",
                name: "Held Item",
                offset: offset + 0x88,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // resource: "items",
                autocomplete: true,
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                name: "HP",
                type: "group",
                mode: "fraction",
                items: [
                  {
                    // id: "pokemonUnset-34",
                    offset: offset + 0x8a,
                    type: "variable",
                    dataType: "uint16",
                    bigEndian: true,
                    max: 999,
                  },
                  {
                    // id: "pokemonUnset-36",
                    offset: offset + 0x8c,
                    type: "variable",
                    dataType: "uint16",
                    bigEndian: true,
                    min: 1,
                    max: 999,
                  },
                ],
              },
              {
                // id: "pokemonUnset-11",
                name: "HP EV",
                offset: offset + 0x98,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },
              {
                // id: "pokemonUnset-21",
                name: "HP IV",
                offset: offset + 0xa4,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                // id: "pokemonUnset-38",
                name: "Attack",
                offset: offset + 0x8e,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max: 999,
              },
              {
                // id: "pokemonUnset-13",
                name: "Attack EV",
                offset: offset + 0x9a,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },

              {
                // id: "pokemonUnset-21",
                name: "Attack IV",
                offset: offset + 0xa6,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                // id: "pokemonUnset-40",
                name: "Defense",
                offset: offset + 0x90,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max: 999,
              },
              {
                // id: "pokemonUnset-15",
                name: "Defense EV",
                offset: offset + 0x9c,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },

              {
                // id: "pokemonUnset-21",
                name: "Defense IV",
                offset: offset + 0xa8,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                // id: "pokemonUnset-44",
                name: "Special Attack",
                offset: offset + 0x92,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max: 999,
              },
              {
                // id: "pokemonUnset-13",
                name: "Special Attack EV",
                offset: offset + 0x9e,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },
              {
                // id: "pokemonUnset-21",
                name: "Special Attack IV",
                offset: offset + 0xaa,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                // id: "pokemonUnset-46",
                name: "Special Defense",
                offset: offset + 0x94,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max: 999,
              },
              {
                // id: "pokemonUnset-15",
                name: "Special Defense EV",
                offset: offset + 0xa0,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },
              {
                // id: "pokemonUnset-21",
                name: "Special Defense IV",
                offset: offset + 0xac,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          {
            type: "section",
            flex: true,
            items: [
              {
                // id: "pokemonUnset-42",
                name: "Speed",
                offset: offset + 0x96,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max: 999,
              },

              {
                // id: "pokemonUnset-17",
                name: "Speed EV",
                offset: offset + 0xa2,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat can be increased with vitamins.",
              },
              {
                // id: "pokemonUnset-22",
                name: "Speed IV",
                offset: offset + 0xae,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // max:
                hint: "This stat is generated when the Pokémon is obtained.",
              },
            ],
          },
          // ...(type === "party"
          //   ? [
          //       {
          //         type: "section",
          //         flex: true,
          //         items: [
          //           {
          //             id: "pokemonUnset-32",
          //             name: "Asleep Turns",
          //             offset: offset + 0x20,
          //             type: "variable",
          //             dataType: "uint8",
          //             binary: { bitStart: 0, bitLength: 3 },
          //           },
          //           {
          //             id: "pokemonUnset-32",
          //             name: "Condition",
          //             type: "bitflags",
          //             flags: [
          //               { offset: offset + 0x20, bit: 3, label: "Poisoned" },
          //               { offset: offset + 0x20, bit: 4, label: "Burned" },
          //               { offset: offset + 0x20, bit: 5, label: "Frozen" },
          //               { offset: offset + 0x20, bit: 6, label: "Paralyzed" },
          //             ],
          //           },
          //           {
          //             id: "pokemonUnset-28",
          //             name: "Pokérus",
          //             type: "bitflags",
          //             flags: [
          //               { offset: offset + 0x1c, bit: 0, label: "Infected" },
          //               { offset: offset + 0x20, bit: 4, label: "Healed" },
          //             ],
          //           },
          //         ],
          //       } as ItemSection,
          //     ]
          //   : []),
        ],
      },
      {
        name: "Moves",
        items: [
          {
            length: 0x4,
            type: "container",
            instanceType: "section",
            instances: 4,
            flex: true,
            noMargin: true,
            items: [
              {
                // id: "move-pokemonUnset-2-%index%",
                name: "Move %d",
                offset: offset + 0x78,
                type: "variable",
                dataType: "uint16",
                bigEndian: true,
                // resource: "moves",
                autocomplete: true,
              },
              {
                name: "PP",
                type: "group",
                mode: "fraction",
                items: [
                  {
                    // id: "movePP-pokemonUnset-23-%index%",
                    offset: offset + 0x7a,
                    type: "variable",
                    dataType: "uint8",
                    // max: 63,
                  },
                  {
                    // id: "moveMaxPP-pokemonUnset-23-%index%",
                    offset: offset + 0x7b,
                    type: "variable",
                    dataType: "uint8",
                    // resource
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: "Met Details",
        flex: true,
        items: [
          {
            // id: "pokemonUnset-29",
            name: "Level",
            offset: offset + 0xe,
            type: "variable",
            dataType: "uint8",
          },
          {
            // id: "pokemonUnset-30",
            name: "Location",
            offset: offset + 0xc,
            type: "variable",
            dataType: "uint16",
            bigEndian: true,
            // resource: "locations",
            autocomplete: true,
          },
          {
            // id: "pokemonUnset-29",
            name: "Poké Ball",
            offset: offset + 0xf,
            type: "variable",
            dataType: "uint8",
            // resource: "pokeballs",
          },
        ],
      },
      {
        name: "Original Trainer",
        flex: true,
        items: [
          {
            // id: `name-originalTrainer-${type}-%index%`,
            name: "Name",
            offset: offset + 0x18,
            length: 0xe,
            type: "variable",
            dataType: "string",
            letterDataType: "uint16",
            letterBigEndian: true,
            fallback: 0x20,
            endCode: 0x0,
            // regex:
          },
          // {
          {
            // id: "pokemonUnset-6",
            name: "Trainer ID",
            offset: offset + 0x16,
            type: "variable",
            dataType: "uint16",
            bigEndian: true,
          },
          {
            // id: "pokemonUnset-6",
            name: "Secret ID",
            offset: offset + 0x14,
            type: "variable",
            dataType: "uint16",
            bigEndian: true,
          },
          // {
          //   id: "pokemonUnset-30",
          //   name: "Gender",
          //   offset: offset + 0x1e,
          //   type: "variable",
          //   dataType: "bit",
          //   bit: 7,
          //   resource: "playerGenders",
          // },
        ],
      },
    ],
  };
}
