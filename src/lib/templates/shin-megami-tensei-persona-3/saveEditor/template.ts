import { bitToOffset } from "$lib/utils/bytes";
import { paginate } from "$lib/utils/format";

import type { GameJson } from "$lib/types";

import { COMPENDIUM_COUNT } from "./utils/constants";
import { equipmentFragment, personaStatusFragment } from "./utils/fragment";
import {
  equipmentsGroups,
  personaList,
  personasGroups,
  requestList,
  skillsGroups,
  socialLinkList,
  termList,
} from "./utils/resource";

const template: GameJson = {
  validator: {
    platforms: {
      playstation2: {
        europe: {
          0x0: [
            0x42, 0x45, 0x53, 0x4c, 0x45, 0x53, 0x2d, 0x35, 0x35, 0x30, 0x31,
            0x38, 0x53, 0x61, 0x76, 0x65,
          ], // "BESLES-55018Save"
        },
        theJourneyEurope: {
          0x0: [
            0x42, 0x45, 0x53, 0x4c, 0x45, 0x53, 0x2d, 0x35, 0x35, 0x33, 0x35,
            0x34, 0x53, 0x61, 0x76, 0x65,
          ], // "BESLES-55354Save"
        },
        theAnswerEurope: {
          0x0: [
            0x42, 0x45, 0x53, 0x4c, 0x45, 0x53, 0x2d, 0x35, 0x35, 0x33, 0x35,
            0x34, 0x53, 0x61, 0x76, 0x65, 0x47,
          ], // "BESLES-55354SaveG"
        },
        usa: {
          0x0: [
            0x42, 0x41, 0x53, 0x4c, 0x55, 0x53, 0x2d, 0x32, 0x31, 0x35, 0x36,
            0x39, 0x53, 0x61, 0x76, 0x65,
          ], // "BASLUS-21569Save"
        },
        theJourneyUsa: {
          0x0: [
            0x42, 0x41, 0x53, 0x4c, 0x55, 0x53, 0x2d, 0x32, 0x31, 0x36, 0x32,
            0x31, 0x53, 0x61, 0x76, 0x65,
          ], // "BASLUS-21621Save"
        },
        theAnswerUsa: {
          0x0: [
            0x42, 0x41, 0x53, 0x4c, 0x55, 0x53, 0x2d, 0x32, 0x31, 0x36, 0x32,
            0x31, 0x53, 0x61, 0x76, 0x65, 0x47,
          ], // "BASLUS-21621SaveG"
        },
        japan: {
          0x0: [
            0x42, 0x49, 0x53, 0x4c, 0x50, 0x4d, 0x2d, 0x36, 0x36, 0x34, 0x34,
            0x35, 0x53, 0x61, 0x76, 0x65,
          ], // "BISLPM-66445Save"
        },
        theJourneyJapan: {
          0x0: [
            0x42, 0x49, 0x53, 0x4c, 0x50, 0x4d, 0x2d, 0x36, 0x36, 0x36, 0x39,
            0x30, 0x53, 0x61, 0x76, 0x65,
          ], // "ISLPM-66690Save"
        },
        theAnswerJapan: {
          0x0: [
            0x42, 0x49, 0x53, 0x4c, 0x50, 0x4d, 0x2d, 0x36, 0x36, 0x36, 0x39,
            0x30, 0x53, 0x61, 0x76, 0x65, 0x47,
          ], // "BISLPM-66690SaveG"
        },
        korea: {
          0x0: [
            0x42, 0x4b, 0x53, 0x43, 0x4b, 0x41, 0x2d, 0x32, 0x30, 0x30, 0x39,
            0x39, 0x53, 0x61, 0x76, 0x65,
          ], // "BKSCKA-20099Save"
        },
        theJourneyKorea: {
          0x0: [
            0x42, 0x4b, 0x53, 0x43, 0x4b, 0x41, 0x2d, 0x32, 0x30, 0x31, 0x30,
            0x39, 0x53, 0x61, 0x76, 0x65,
          ], // "BKSCKA-20109Save"
        },
        theAnswerKorea: {
          0x0: [
            0x42, 0x4b, 0x53, 0x43, 0x4b, 0x41, 0x2d, 0x32, 0x30, 0x31, 0x30,
            0x39, 0x53, 0x61, 0x76, 0x65, 0x47,
          ], // "BKSCKA-20109SaveG"
        },
      },
    },
    text: "Drag 'n' drop here or click to add a save file.",
    error: "Not a valid save file.",
  },
  items: [
    {
      id: "slots",
      length: 0x0,
      type: "container",
      instanceType: "tabs",
      instances: 1,
      resource: "slotNames",
      onTabChange: "onSlotChange(%d)",
      items: [
        {
          type: "section",
          flex: true,
          hidden: true,
          items: [
            {
              id: "checksumSavePreview",
              name: "Checksum (Save Preview)",
              offset: 0x36,
              type: "checksum",
              dataType: "uint8",
              control: {
                offsetStart: 0x4,
                offsetEnd: 0x36,
              },
            },
            {
              id: "checksum",
              name: "Checksum",
              offset: 0x8d45,
              type: "checksum",
              dataType: "uint8",
              control: {
                offsetStart: 0x38,
                offsetEnd: 0x8d3d,
              },
            },
          ],
        },
        {
          type: "tabs",
          items: [
            {
              name: "General",
              items: [
                {
                  type: "tabs",
                  vertical: true,
                  items: [
                    {
                      name: "General",
                      items: [
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              id: "name",
                              name: "First Name",
                              offset: 0x52,
                              length: 0x10,
                              type: "variable",
                              dataType: "string",
                              letterDataType: "uint16",
                              letterBigEndian: true,
                              endCode: 0x0,
                              resource: "letters",
                            },
                            {
                              id: "name",
                              name: "Last Name",
                              offset: 0x40,
                              length: 0x10,
                              type: "variable",
                              dataType: "string",
                              letterDataType: "uint16",
                              letterBigEndian: true,
                              endCode: 0x0,
                              resource: "letters",
                            },
                            {
                              id: "journeyOnly",
                              name: "New Game +",
                              offset: 0x6399,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                            {
                              id: "difficulty",
                              name: "Difficulty",
                              offset: 0x5cfa,
                              type: "variable",
                              dataType: "uint16",
                              resource: "difficulties",
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Playtime",
                              type: "group",
                              mode: "time",
                              items: [
                                {
                                  // id: "playtime",
                                  offset: 0x5e9c,
                                  type: "variable",
                                  dataType: "uint32",
                                  operations: [
                                    { "/": 30 },
                                    {
                                      convert: {
                                        from: "seconds",
                                        to: "hours",
                                      },
                                    },
                                  ],
                                  max: 999,
                                },
                                {
                                  // id: "playtime",
                                  offset: 0x5e9c,
                                  type: "variable",
                                  dataType: "uint32",
                                  operations: [
                                    { "/": 30 },
                                    {
                                      convert: {
                                        from: "seconds",
                                        to: "minutes",
                                      },
                                    },
                                  ],
                                  leadingZeros: 1,
                                  max: 59,
                                },
                                {
                                  // id: "playtime",
                                  offset: 0x5e9c,
                                  type: "variable",
                                  dataType: "uint32",
                                  operations: [
                                    { "/": 30 },
                                    {
                                      convert: {
                                        from: "seconds",
                                        to: "seconds",
                                      },
                                    },
                                  ],
                                  leadingZeros: 1,
                                  max: 59,
                                },
                              ],
                            },
                            {
                              name: "Day",
                              offset: 0x1fd4,
                              type: "variable",
                              dataType: "uint16",
                              // max: 9999999,
                            },
                            {
                              name: "Time",
                              offset: 0x1fde,
                              type: "variable",
                              dataType: "uint8",
                              resource: "times",
                            },
                            {
                              name: "Related to Day",
                              offset: 0x1ff3,
                              type: "variable",
                              dataType: "uint16",
                              hidden: true,
                            },
                            {
                              name: "Related to Time",
                              offset: 0x1ffd,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                            {
                              name: "Location",
                              offset: 0x5d88,
                              type: "variable",
                              dataType: "uint32",
                              // resource: "",
                              hidden: true,
                            },
                            {
                              name: "Explored Levels",
                              offset: 0x5e00,
                              type: "variable",
                              dataType: "uint32",
                              // max:
                              hidden: true,
                            },
                            // ? 0x5C4D | 5 | 5 F
                            // ? 0x5C4E | 0 | 10 F
                            // ? 0x5C4E | 1 | 14 F
                            // ? 0x5C4E | 2 | 25 F
                            // ? 0x5C4E | 3 | 36 F
                            // ? 0x5C4E | 4 | 47 F
                            // ? 0x5C4E | 5 | 59 F
                            // ? 0x5C4E | 6 | 72 F
                            // ? 0x5C4E | 7 | 85 F
                            // ? 0x5C4F | 0 | 98 F
                            // ? 0x5C4F | 1 | 110 F
                            // ? 0x5C4F | 2 | 122 F
                            // ? 0x5C4F | 3 | 135 F
                            // ? 0x5C4F | 4 | 146 F
                            // ? 0x5C4F | 5 | 160 F
                            // ? 0x5C4F | 6 | 171 F
                            // ? 0x5C4F | 7 | 180 F
                            // ? 0x5C51 | 0 | 190 F
                            // ? 0x5C51 | 1 | 201 F
                            // ? 0x5C51 | 2 | 211 F
                            // ? 0x5C51 | 3 | 220 F
                            // ? 0x5C51 | 4 | 228 F
                            // ? 0x5C51 | 5 | 236 F
                            // ? 0x5C51 | 6 | 244 F
                            // ? 0x5C51 | 7 | 252 F
                            // ? 0x5C4D | 4 | 258 F
                            // ? 0x5C4D | 3 | 262 F
                            {
                              name: "Yen",
                              offset: 0x5d60,
                              type: "variable",
                              dataType: "uint32",
                              max: 9999999,
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          hidden: true,
                          items: [
                            {
                              name: "Party Status",
                              type: "bitflags",
                              hidden: true,
                              flags: [
                                { offset: 0x5ac0, bit: 2, label: "Yukari" },
                                { offset: 0x5ac0, bit: 3, label: "Aigis" },
                                { offset: 0x5ac0, bit: 4, label: "Mitsuru" },
                                { offset: 0x5ac0, bit: 5, label: "Junpei" },
                                { offset: 0x5ac1, bit: 2, label: "Fuuka" },
                                { offset: 0x5ac0, bit: 6, label: "Akihiko" },
                                { offset: 0x5ac0, bit: 7, label: "Ken" },
                                { offset: 0x5ac1, bit: 0, label: "Shinjiro" },
                                { offset: 0x5ac1, bit: 1, label: "Koromaru" },
                              ],
                            },
                            {
                              name: "Party Shop",
                              type: "bitflags",
                              hidden: true,
                              flags: [
                                { offset: 0x5ac2, bit: 0, label: "Yukari" },
                                { offset: 0x5ac2, bit: 1, label: "Aigis" },
                                { offset: 0x5ac2, bit: 2, label: "Mitsuru" },
                                { offset: 0x5ac2, bit: 3, label: "Junpei" },
                                { offset: 0x5ac2, bit: 4, label: "Fuuka" },
                                { offset: 0x5ac2, bit: 5, label: "Akihiko" },
                                { offset: 0x5ac2, bit: 6, label: "Ken" },
                                { offset: 0x5ac2, bit: 7, label: "Shinjiro" },
                                { offset: 0x5ac3, bit: 0, label: "Koromaru" },
                              ],
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          hidden: true,
                          items: [
                            {
                              id: "name",
                              name: "First Name (Save Preview)",
                              offset: 0x22,
                              length: 0x10,
                              type: "variable",
                              dataType: "string",
                              letterDataType: "uint16",
                              letterBigEndian: true,
                              endCode: 0x0,
                              resource: "letters",
                              hidden: true,
                            },
                            {
                              id: "name",
                              name: "Last Name (Save Preview)",
                              offset: 0x10,
                              length: 0x10,
                              type: "variable",
                              dataType: "string",
                              letterDataType: "uint16",
                              letterBigEndian: true,
                              endCode: 0x0,
                              resource: "letters",
                              hidden: true,
                            },
                            {
                              name: "Difficulty (Save Preview)",
                              offset: 0xd,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                            {
                              name: "Is Clear? (Save Preview)",
                              offset: 0xe,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                            {
                              name: "Day (Save Preview)",
                              offset: 0x4,
                              type: "variable",
                              dataType: "uint16",
                              hidden: true,
                            },
                            {
                              name: "Playtime (Save Preview)",
                              offset: 0x8,
                              type: "variable",
                              dataType: "uint32",
                              hidden: true,
                            },
                            {
                              name: "Level (Save Preview)",
                              offset: 0xc,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                            {
                              name: "Location",
                              offset: 0x34,
                              type: "variable",
                              dataType: "uint8",
                              hidden: true,
                            },
                          ],
                        },
                      ],
                    },
                    {
                      name: "Formation",
                      flex: true,
                      items: [
                        {
                          name: "Character 1",
                          offset: 0x5d6c,
                          type: "variable",
                          dataType: "uint16",
                          resource: "formationCharacters",
                          autocomplete: true,
                        },
                        {
                          name: "Character 2",
                          offset: 0x5d6e,
                          type: "variable",
                          dataType: "uint16",
                          resource: "formationCharacters",
                          autocomplete: true,
                        },
                        {
                          name: "Character 3",
                          offset: 0x5d70,
                          type: "variable",
                          dataType: "uint16",
                          resource: "formationCharacters",
                          autocomplete: true,
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: "Party",
              items: [
                {
                  id: "party",
                  length: 0x3c4,
                  type: "container",
                  instanceType: "tabs",
                  instances: 9,
                  resource: "characterNames",
                  vertical: true,
                  prependSubinstance: [
                    {
                      name: "Protagonist",
                      items: [
                        {
                          type: "tabs",
                          items: [
                            {
                              name: "Status",
                              items: [
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "Status",
                                      offset: 0x6c,
                                      type: "variable",
                                      dataType: "bit",
                                      bit: 0,
                                      resource: "booleanJoined",
                                    },
                                    {
                                      name: "Character",
                                      offset: 0x6e,
                                      type: "variable",
                                      dataType: "uint16",
                                      hidden: true,
                                    },
                                    {
                                      name: "Level",
                                      offset: 0x72,
                                      type: "variable",
                                      dataType: "uint8",
                                      min: 1,
                                      max: 99,
                                    },
                                    {
                                      name: "Experience",
                                      offset: 0xb0,
                                      type: "variable",
                                      dataType: "uint32",
                                      // max:
                                    },
                                  ],
                                },
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "HP",
                                      offset: 0x74,
                                      type: "variable",
                                      dataType: "uint16",
                                      max: 999,
                                    },
                                    {
                                      name: "SP",
                                      offset: 0x76,
                                      type: "variable",
                                      dataType: "uint16",
                                      max: 999,
                                    },
                                    {
                                      name: "Persona",
                                      offset: 0x240e,
                                      type: "variable",
                                      dataType: "uint16",
                                      resource: "personaNames",
                                    },
                                  ],
                                },
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "Academics",
                                      offset: 0xa8,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max: 999,
                                    },
                                    {
                                      name: "Charm",
                                      offset: 0xaa,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max: 999,
                                    },
                                    {
                                      name: "Courage",
                                      offset: 0xac,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max: 999,
                                    },
                                  ],
                                },
                                //
                              ],
                            },
                            {
                              name: "Equipment",
                              flex: true,
                              items: [
                                {
                                  name: "Weapon",
                                  offset: 0x5ec,
                                  type: "variable",
                                  dataType: "uint16",
                                  // resource: "",
                                  autocomplete: true,
                                },
                                {
                                  name: "Body",
                                  offset: 0x5ee,
                                  type: "variable",
                                  dataType: "uint16",
                                  // resource: "",
                                  autocomplete: true,
                                },
                                {
                                  name: "Feet",
                                  offset: 0x5f0,
                                  type: "variable",
                                  dataType: "uint16",
                                  // resource: "",
                                  autocomplete: true,
                                },
                                {
                                  name: "Accessory",
                                  offset: 0x5f2,
                                  type: "variable",
                                  dataType: "uint16",
                                  // resource: "",
                                  autocomplete: true,
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                  items: [
                    {
                      type: "tabs",
                      items: [
                        personaStatusFragment("persona", 0x64a9, 0x63b1),
                        {
                          name: "Equipment",
                          items: [
                            {
                              type: "section",
                              flex: true,
                              hidden: true,
                              items: [
                                {
                                  name: "Weapon",
                                  offset: 0x6409,
                                  type: "variable",
                                  dataType: "uint16",
                                  hidden: true,
                                },
                                {
                                  name: "Body",
                                  offset: 0x640b,
                                  type: "variable",
                                  dataType: "uint16",
                                  hidden: true,
                                },
                                {
                                  name: "Feet",
                                  offset: 0x640d,
                                  type: "variable",
                                  dataType: "uint16",
                                  hidden: true,
                                },
                                {
                                  name: "Accessory",
                                  offset: 0x640f,
                                  type: "variable",
                                  dataType: "uint16",
                                  hidden: true,
                                },
                              ],
                            },
                            {
                              type: "section",
                              flex: true,
                              noMargin: true,
                              items: [...equipmentFragment("Weapon", 0x6419)],
                            },
                            {
                              type: "section",
                              flex: true,
                              noMargin: true,
                              items: [...equipmentFragment("Body", 0x642d)],
                            },
                            {
                              type: "section",
                              flex: true,
                              noMargin: true,
                              items: [...equipmentFragment("Feet", 0x6441)],
                            },
                            {
                              type: "section",
                              flex: true,
                              items: [
                                ...equipmentFragment("Accessory", 0x6455),
                              ],
                            },
                          ],
                        },
                        {
                          name: "Skills",
                          flex: true,
                          items: [...Array(8).keys()].map((index) => ({
                            id: `skill-${index}`,
                            name: `Skill ${index + 1}`,
                            offset: 0x64b5 + index * 0x2,
                            type: "variable",
                            dataType: "uint16",
                            resource: "skills",
                            autocomplete: true,
                          })),
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: "Persona",
              items: [
                {
                  id: "persona",
                  length: 0x34,
                  type: "container",
                  instanceType: "tabs",
                  instances: 10,
                  resource: "personaNames",
                  vertical: true,
                  items: [
                    {
                      type: "tabs",
                      items: [
                        personaStatusFragment("party", 0x2418),
                        {
                          name: "Skills",
                          flex: true,
                          items: [...Array(8).keys()].map((index) => ({
                            id: `skill-${index}`,
                            name: `Skill ${index + 1}`,
                            offset: 0x2424 + index * 0x2,
                            type: "variable",
                            dataType: "uint16",
                            resource: "skills",
                            autocomplete: true,
                          })),
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: "Inventory",
              items: [
                {
                  type: "tabs",
                  vertical: true,
                  items: [
                    {
                      name: "Items",
                      items: [
                        // ? 0x1D74 | uint16 | Dummy
                        // ? 0x1D76 | uint16 | Medicine
                        // ? 0x1D78 | uint16 | Medical Powder
                        // ? 0x1D7A | uint16 | Bead
                        // ? 0x1D7C | uint16 | Snuff Soul
                        // ? 0x1D7E | uint16 | Chewing Soul
                        // ? 0x1D80 | uint16 | Precious Egg
                        // ? 0x1D82 | uint16 | Soma
                        // ? 0x1D84 | uint16 | Dis-Poison
                        // ? 0x1D86 | uint16 | Revival Bead
                        // ? 0x1D88 | uint16 | Balm of Life
                        // ? 0x1D8A | uint16 | Me Patra Gem
                        // ? 0x1D8C | uint16 | Muscle Drink
                        // ? 0x1D8E | uint16 | Odd Morsel
                        // ? 0x1D90 | uint16 | Rancid Gravy
                        // ? 0x1D92 | uint16 | Powerful Drug
                        // hack 0x1D94 | uint16 | Umugi Water
                        // hack 0x1D96 | uint16 | Amrita Water
                        // hack 0x1D98 | uint16 | Nihil Longsword
                        // ? 0x1D9A | uint16 | Dis-Rage
                        // ? 0x1D9C | uint16 | Dis-Charm
                        // hack 0x1D9E | uint16 | Treasure Box Cash
                        // hack 0x1DA0 | uint16 | Purifying Rice
                        // hack 0x1DA2 | uint16 | Curse Paper
                        // hack 0x1DA4 | uint16 | Fierce Sutra
                        // hack 0x1DA6 | uint16 | Agility Sutra
                        // hack 0x1DA8 | uint16 | Protection Sutra
                        // hack 0x1DAA | uint16 | Flame Magatama
                        // hack 0x1DAC | uint16 | Gale Magatama
                        // hack 0x1DAE | uint16 | Frigid Magatama
                        // hack 0x1DB0 | uint16 | Shock Magatama
                        // hack 0x1DB2 | uint16 | 0x401F
                        // ? 0x1DB4 | uint16 | Patra Gem
                        // ? 0x1DB6 | uint16 | Traesto Gem
                        // ? 0x1DB8 | uint16 | Bead Chain
                        // ? 0x1DBA | uint16 | Magic Mirror
                        // ? 0x1DBC | uint16 | Attack Mirror
                        // ? 0x1DBE | uint16 | Dekaja Gem
                        // ? 0x1DC0 | uint16 | Dekunda Gem
                        // ? 0x1DC2 | uint16 | Homunculus
                        // ? 0x1DC4 | uint16 | Plume of Dusk
                        // ? 0x1DC6 | uint16 | Agilao Gem
                        // ? 0x1DC8 | uint16 | Maragi Gem
                        // ? 0x1DCA | uint16 | Bufula Gem
                        // ? 0x1DCC | uint16 | Mabufu Gem
                        // ? 0x1DCE | uint16 | Garula Gem
                        // ? 0x1DD0 | uint16 | Magaru Gem
                        // ? 0x1DD2 | uint16 | Zionga Gem
                        // ? 0x1DD4 | uint16 | Mazio Gem
                        // ? 0x1DD6 | uint16 | Megido Gem
                        // hack 0x1DD8 | uint16 | Trafuri Gem
                        // ? 0x1DDA | uint16 | 0x4033
                        // ? 0x1DDC | uint16 | Sword of Page
                        // ? 0x1DDE | uint16 | Sword of Knight
                        // ? 0x1DE0 | uint16 | Sword of Queen
                        // ? 0x1DE2 | uint16 | Sword of King
                        // ? 0x1DE4 | uint16 | Cup of Page
                        // ? 0x1DE6 | uint16 | Cup of Knight
                        // ? 0x1DE8 | uint16 | Cup of Queen
                        // ? 0x1DEA | uint16 | Cup of King
                        // ? 0x1DEC | uint16 | Wand of Page
                        // ? 0x1DEE | uint16 | Wand of Knight
                        // ? 0x1DF0 | uint16 | Wand of Queen
                        // ? 0x1DF2 | uint16 | Wand of King
                        // ? 0x1DF4 | uint16 | Coin of Page
                        // ? 0x1DF6 | uint16 | Coin of Knight
                        // ? 0x1DF8 | uint16 | Coin of Queen
                        // ? 0x1DFA | uint16 | Coin of King
                        // ? 0x1DFC | uint16 | 0x4044
                        // hack 0x1DFE | uint16 | Nihil Sword
                        // hack 0x1E00 | uint16 | Nihil Gloves
                        // hack 0x1E02 | uint16 | Nihil Spear
                        // hack 0x1E04 | uint16 | Nihil Bow
                        // hack 0x1E06 | uint16 | Nihil Axe
                        // hack 0x1E08 | uint16 | Nihil Knife
                        // hack 0x1E0A | uint16 | Nihil Gun
                        // ? 0x1E0C | uint16 | 0x404C
                        // ? 0x1E0E | uint16 | 0x404D
                        // ? 0x1E10 | uint16 | 0x404E
                        // ? 0x1E12 | uint16 | 0x404F
                        // ? 0x1E14 | uint16 | Rose Bouquet
                        // ? 0x1E16 | uint16 | Red Pine Bonsai
                        // ? 0x1E18 | uint16 | Mini Cactus
                        // ? 0x1E1A | uint16 | Glass Vase
                        // ? 0x1E1C | uint16 | Perfume
                        // ? 0x1E1E | uint16 | Brand Purse
                        // ? 0x1E20 | uint16 | Brand Watch
                        // ? 0x1E22 | uint16 | Brand Bag
                        // ? 0x1E24 | uint16 | Teddy Bear
                        // ? 0x1E26 | uint16 | Japanese Doll
                        // ? 0x1E28 | uint16 | Kaleidoscope
                        // ? 0x1E2A | uint16 | Goggle-eyed Idol
                        // ? 0x1E2C | uint16 | Jack Frost Doll
                        // ? 0x1E2E | uint16 | Book Cover
                        // ? 0x1E30 | uint16 | Lucky Charm
                        // ? 0x1E32 | uint16 | Ganesha Bank
                        // ? 0x1E34 | uint16 | Amethyst
                        // ? 0x1E36 | uint16 | Aquamarine
                        // ? 0x1E38 | uint16 | Emerald
                        // ? 0x1E3A | uint16 | Onyx
                        // ? 0x1E3C | uint16 | Opal
                        // ? 0x1E3E | uint16 | Garnet
                        // ? 0x1E40 | uint16 | Sapphire
                        // ? 0x1E42 | uint16 | Diamond
                        // ? 0x1E44 | uint16 | Turquoise
                        // ? 0x1E46 | uint16 | Topaz
                        // ? 0x1E48 | uint16 | Pearl
                        // ? 0x1E4A | uint16 | Ruby
                        // ? 0x1E4C | uint16 | Weird Takoyaki
                        // ? 0x1E4E | uint16 | Wild Burger
                        // ? 0x1E50 | uint16 | Instant Ramen
                        // ? 0x1E52 | uint16 | Side Dish
                        // ? 0x1E54 | uint16 | Dr. Salt
                        // ? 0x1E56 | uint16 | Mad Bull
                        // ? 0x1E58 | uint16 | SoBay
                        // ? 0x1E5A | uint16 | Moonkist
                        // ? 0x1E5C | uint16 | Cielo Mist
                        // ? 0x1E5E | uint16 | Nastea
                        // ? 0x1E60 | uint16 | BauerBar
                        // ? 0x1E62 | uint16 | Cylon Tea
                        // ? 0x1E64 | uint16 | 1UP
                        // ? 0x1E66 | uint16 | Starvicks
                        // ? 0x1E68 | uint16 | Aguafeena
                        // ? 0x1E6A | uint16 | Durian Soda
                        // ? 0x1E6C | uint16 | Fountain Dew
                        // ? 0x1E6E | uint16 | Jumbo Juice
                        // ? 0x1E70 | uint16 | V6
                        // ? 0x1E72 | uint16 | Special Drink
                        // ? 0x1E74 | uint16 | Beetle Shell
                        // ? 0x1E76 | uint16 | Old Lantern
                        // ? 0x1E78 | uint16 | Yakisoba Bread
                        // ? 0x1E7A | uint16 | Apple Strudel
                        // ? 0x1E7C | uint16 | Cutlet Sandwich
                        // ? 0x1E7E | uint16 | Melon Bread
                        // ? 0x1E80 | uint16 | Crab Bread
                        // ? 0x1E82 | uint16 | Fried Bread
                        // ? 0x1E84 | uint16 | Coffee Jelly
                        // ? 0x1E86 | uint16 | Chocolate Cake
                        // ? 0x1E88 | uint16 | Fuuka's Cookie
                        // ? 0x1E8A | uint16 | Champagne
                        // ? 0x1E8C | uint16 | Medicated Patch
                        // ? 0x1E8E | uint16 | Handmade Keychain
                        // ? 0x1E90 | uint16 | 0x408E
                        // ? 0x1E92 | uint16 | 0x408F
                        // ? 0x1E94 | uint16 | Wealth Coin
                        // ? 0x1E96 | uint16 | Treasure Coin
                        // ? 0x1E98 | uint16 | Supreme Coin
                        // ? 0x1E9A | uint16 | Opulent Coin
                        // ? 0x1E9C | uint16 | Luxury Coin
                        // ? 0x1E9E | uint16 | Glorious Coin
                        // ? 0x1EA0 | uint16 | Megidolaon Gem
                        // hack 0x1EA2 | uint16 | Oden Juice
                        // hack 0x1EA4 | uint16 | Super Cat Food
                        // hack 0x1EA6 | uint16 | Red Quillon
                        // hack 0x1EA8 | uint16 | White Quillon
                        // hack 0x1EAA | uint16 | Black Quillon
                        // ? 0x1EAC | uint16 | 0x409C
                        // ? 0x1EAE | uint16 | 0x409D
                        // ? 0x1EB0 | uint16 | Lead Medal
                        // ? 0x1EB2 | uint16 | Steel Medal
                        // ? 0x1EB4 | uint16 | Bronze Medal
                        // ? 0x1EB6 | uint16 | Silver Medal
                        // ? 0x1EB8 | uint16 | Gold Medal
                        // ? 0x1EBA | uint16 | Anatomical Model
                        // ? 0x1EBC | uint16 | Gekkoukan Boogie
                        // ? 0x1EBE | uint16 | Queen Elizabeth
                        // ? 0x1EC0 | uint16 | Mahjong Tile
                        // ? 0x1EC2 | uint16 | Inari Sushi
                        // ? 0x1EC4 | uint16 | Platinum Medal
                        // ? 0x1EC6 | uint16 | Bronze Figurine
                        // ? 0x1EC8 | uint16 | Snake Scale
                        // ? 0x1ECA | uint16 | Relic Fragment
                        // ? 0x1ECC | uint16 | Greasy Gear
                        // ? 0x1ECE | uint16 | Tiara's Hair
                        // ? 0x1ED0 | uint16 | Knight's Reins
                        // ? 0x1ED2 | uint16 | Empress's Mirror
                        // ? 0x1ED4 | uint16 | Gold Handguard
                        // ? 0x1ED6 | uint16 | Gold Ring
                        // ? 0x1ED8 | uint16 | Red Armor Plate
                        // ? 0x1EDA | uint16 | Pink Feather
                        // ? 0x1EDC | uint16 | Moon Tablet
                        // ? 0x1EDE | uint16 | Sand of Time
                        // ? 0x1EE0 | uint16 | Rainbow Hair
                        // ? 0x1EE2 | uint16 | Bloody Button
                        // ? 0x1EE4 | uint16 | Shadow Shard
                        // ? 0x1EE6 | uint16 | Shadow Crystal
                        // ? 0x1EE8 | uint16 | Empress's Mask
                        // ? 0x1EEA | uint16 | Vibrant Cloth
                        // ? 0x1EEC | uint16 | Beetle Horn
                        // ? 0x1EEE | uint16 | Golden Beard
                        // ? 0x1EF0 | uint16 | Massive Wheel
                        // ? 0x1EF2 | uint16 | Dense Rock
                        // ? 0x1EF4 | uint16 | Broken Heart
                        // ? 0x1EF6 | uint16 | Fine Statuette
                        // ? 0x1EF8 | uint16 | Nama-yatsuhashi
                        // ? 0x1EFA | uint16 | Pickled Turnip
                        // ? 0x1EFC | uint16 | Konpeito
                        // ? 0x1EFE | uint16 | Mibu Cracker
                        // ? 0x1F00 | uint16 | Diet Food
                        // ? 0x1F02 | uint16 | Super Diet Food
                        // ? 0x1F04 | uint16 | Veggie Supplement
                        // ? 0x1F06 | uint16 | Health Supplement
                        // ? 0x1F08 | uint16 | Mega Protein
                        // ? 0x1F0A | uint16 | Sappy Jelly
                        // ? 0x1F0C | uint16 | Mind Supplement
                        // hack 0x1F0E | uint16 | Copper Doorknob
                        // hack 0x1F10 | uint16 | Silver Glasses
                        // hack 0x1F12 | uint16 | Golden Pacifier
                        // hack 0x1F14 | uint16 | Platinum Noseplug
                        // hack 0x1F16 | uint16 | Diamond Pickler
                        // hack 0x1F18 | uint16 | Steel Right Arm
                        // hack 0x1F1A | uint16 | Broken Wheel
                        // hack 0x1F1C | uint16 | Shining Beard
                        // hack 0x1F1E | uint16 | Ebon Heart
                        // hack 0x1F20 | uint16 | Fire Element
                        // hack 0x1F22 | uint16 | Thunder Element
                        // hack 0x1F24 | uint16 | Ice Element
                        // hack 0x1F26 | uint16 | Throne of Ruin
                        // hack 0x1F28 | uint16 | Burning Grail
                        // hack 0x1F2A | uint16 | Scarlet Choker
                        // hack 0x1F2C | uint16 | Infernal Armor
                        // hack 0x1F2E | uint16 | Bloody Horse
                        // hack 0x1F30 | uint16 | All-Seeing Eye
                        // ? 0x1F32 | uint16 | 0x40DF
                      ],
                    },
                    {
                      name: "Equipment",
                      items: [
                        {
                          length: 0x14,
                          type: "container",
                          instanceType: "section",
                          instances: 300,
                          // resource: "personaNames",
                          flex: true,
                          noMargin: true,
                          items: [...equipmentFragment("Equipment", 0x5fc)],
                        },
                      ],
                    },
                    {
                      name: "Key Items",
                      items: [
                        // ! 0x5AD8 | 0 | ???
                        // ? 0x5AD8 | 1 | Velvet Key
                        // ? 0x5AD8 | 2 | Steel Fragment
                        // ? 0x5AD8 | 3 | 0x5003
                        // ? 0x5AD8 | 4 | Handmade Choker
                        // ? 0x5AD8 | 5 | 0x5005
                        // ? 0x5AD8 | 6 | 0x5006
                        // ? 0x5AD8 | 7 | Cheap Lighter
                        // ? 0x5AD9 | 0 | Persimmon Fruit
                        // ? 0x5AD9 | 1 | Yukari's Strap
                        // ? 0x5AD9 | 2 | Headphones
                        // ? 0x5AD9 | 3 | Motorcycle Key
                        // ? 0x5AD9 | 4 | Kids' Letter
                        // ? 0x5AD9 | 5 | Manga
                        // ? 0x5AD9 | 6 | Sports Tape
                        // ? 0x5AD9 | 7 | 0x500F
                        // ? 0x5ADA | 0 | Screenshot Data
                        // ? 0x5ADA | 1 | Award Letter
                        // hack 0x5ADA | 2 | Charred Screw
                        // ? 0x5ADA | 3 | Bead Ring
                        // ? 0x5ADA | 4 | 0x5014
                        // ? 0x5ADA | 5 | Money Pouch
                        // ? 0x5ADA | 6 | Thank-you Letter
                        // ? 0x5ADA | 7 | Reserve Tag
                        // ? 0x5ADB | 0 | Car Key
                        // ? 0x5ADB | 1 | Gourmet License
                        // ? 0x5ADB | 2 | Worn Notebook
                        // ? 0x5ADB | 3 | 0x501B
                        // ? 0x5ADB | 4 | Red Fountain Pen
                        // ? 0x5ADB | 5 | Persimmon Leaf
                        // ? 0x5ADB | 6 | 0x501E
                        // ? 0x5ADB | 7 | 0x501F
                        // ? 0x5ADC | 0 | Platinum Bookmark
                        // ? 0x5ADC | 1 | Torn Black Cloth
                        // ? 0x5ADC | 2 | Sugar Key
                        // ? 0x5ADC | 3 | Machine Core
                        // ? 0x5ADC | 4 | Marionette
                        // ? 0x5ADC | 5 | Lily Petal
                        // ? 0x5ADC | 6 | Masakados
                        // ? 0x5ADC | 7 | Old Document 01
                        // ? 0x5ADD | 0 | Old Document 02
                        // ? 0x5ADD | 1 | Old Document 03
                        // ? 0x5ADD | 2 | Old Document 04
                        // ? 0x5ADD | 3 | Old Document 05
                        // ? 0x5ADD | 4 | Old Document 06
                        // ? 0x5ADD | 5 | Old Document 07
                        // ? 0x5ADD | 6 | Old Document 08
                        // ? 0x5ADD | 7 | 0x502F
                        // hack 0x5ADE | 0 | Small Cheongsam
                        // hack 0x5ADE | 1 | Book of Ancients
                        // hack 0x5ADE | 2 | Blue Scale
                        // hack 0x5ADE | 3 | Rainbow Feather
                        // hack 0x5ADE | 4 | Red Muffler
                        // hack 0x5ADE | 5 | Kanetsugu's Helm
                        // hack 0x5ADE | 6 | Colorless Mask
                        // hack 0x5ADE | 7 | Pine Resin
                        // hack 0x5ADF | 0 | Fencing Epee
                        // hack 0x5ADF | 1 | Glasses Wipe
                        // hack 0x5ADF | 2 | Poinsettia
                        // hack 0x5ADF | 3 | Handheld Game
                        // hack 0x5ADF | 4 | Fruit Knife
                        // hack 0x5ADF | 5 | Featherman R
                        // hack 0x5ADF | 6 | Amateur Protein
                        // hack 0x5ADF | 7 | Gourmet Dog Food
                        // hack 0x5AE0 | 0 | Machine Oil
                        // hack 0x5AE0 | 1 | Key of Time
                        // hack 0x5AE0 | 2 | True Key
                        // ? 0x5AE0 | 3 | 0x5043
                        // ? 0x5AE0 | 4 | 0x5044
                        // ? 0x5AE0 | 5 | 0x5045
                        // ? 0x5AE0 | 6 | 0x5046
                        // ? 0x5AE0 | 7 | 0x5047
                        // ? 0x5AE1 | 0 | 0x5048
                        // ? 0x5AE1 | 1 | 0x5049
                        // ? 0x5AE1 | 2 | 0x504A
                        // ? 0x5AE1 | 3 | 0x504B
                        // ? 0x5AE1 | 4 | 0x504C
                        // ? 0x5AE1 | 5 | 0x504D
                        // ? 0x5AE1 | 6 | 0x504E
                        // ? 0x5AE1 | 7 | 0x504F
                        // ? 0x5AE2 | 0 | 0x5050
                        // ? 0x5AE2 | 1 | 0x5051
                        // ? 0x5AE2 | 2 | 0x5052
                        // ? 0x5AE2 | 3 | 0x5053
                        // ? 0x5AE2 | 4 | 0x5054
                        // ? 0x5AE2 | 5 | 0x5055
                        // ? 0x5AE2 | 6 | 0x5056
                        // ? 0x5AE2 | 7 | 0x5057
                        // ? 0x5AE3 | 0 | 0x5058
                        // ? 0x5AE3 | 1 | 0x5059
                        // ? 0x5AE3 | 2 | 0x505A
                        // ? 0x5AE3 | 3 | 0x505B
                        // ? 0x5AE3 | 4 | 0x505C
                        // ? 0x5AE3 | 5 | 0x505D
                        // ? 0x5AE3 | 6 | 0x505E
                        // ? 0x5AE3 | 7 | 0x505F
                        // ? 0x5AE4 | 0 | 0x5060
                        // ? 0x5AE4 | 1 | 0x5061
                        // ? 0x5AE4 | 2 | 0x5062
                        // ? 0x5AE4 | 3 | 0x5063
                        // ? 0x5AE4 | 4 | 0x5064
                        // ? 0x5AE4 | 5 | 0x5065
                        // ? 0x5AE4 | 6 | 0x5066
                        // ? 0x5AE4 | 7 | 0x5067
                        // ? 0x5AE5 | 0 | 0x5068
                        // ? 0x5AE5 | 1 | 0x5069
                        // ? 0x5AE5 | 2 | 0x506A
                        // ? 0x5AE5 | 3 | 0x506B
                        // ? 0x5AE5 | 4 | 0x506C
                        // ? 0x5AE5 | 5 | 0x506D
                        // ? 0x5AE5 | 6 | 0x506E
                        // ? 0x5AE5 | 7 | 0x506F
                        // ? 0x5AE6 | 0 | 0x5070
                        // ? 0x5AE6 | 1 | 0x5071
                        // ? 0x5AE6 | 2 | 0x5072
                        // ? 0x5AE6 | 3 | 0x5073
                        // ? 0x5AE6 | 4 | 0x5074
                        // ? 0x5AE6 | 5 | 0x5075
                        // ? 0x5AE6 | 6 | 0x5076
                        // ? 0x5AE6 | 7 | 0x5077
                        // ? 0x5AE7 | 0 | 0x5078
                        // ? 0x5AE7 | 1 | 0x5079
                        // ? 0x5AE7 | 2 | 0x507A
                        // ? 0x5AE7 | 3 | 0x507B
                        // ? 0x5AE7 | 4 | 0x507C
                        // ? 0x5AE7 | 5 | 0x507D
                        // ? 0x5AE7 | 6 | 0x507E
                        // ? 0x5AE7 | 7 | 0x507F
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "journeyOnly",
              name: "Social Link",
              items: socialLinkList.map((link) => ({
                type: "section",
                flex: true,
                noMargin: true,
                items: [
                  {
                    name: link.name,
                    offset: 0xc6 + link.index,
                    type: "variable",
                    dataType: "uint8",
                    max: 10,
                  },
                  {
                    name: "Progression?",
                    offset: 0xe4 + link.index * 0x4,
                    type: "variable",
                    dataType: "uint32",
                    hidden: true,
                  },
                  {
                    name: "Experience?",
                    offset: 0x1b6 + link.index * 0x2,
                    type: "variable",
                    dataType: "uint16",
                    hidden: true,
                  },
                ],
              })),
            },
            {
              id: "journeyOnly",
              name: "Compendium",
              items: [
                {
                  type: "tabs",
                  items: [
                    {
                      name: "General",
                      items: [
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Status",
                              offset: 0x5cd8,
                              type: "variable",
                              dataType: "bit",
                              bit: 6,
                              resource: "booleanUnlocked",
                            },
                            {
                              id: "compendiumRegistered",
                              name: "Registered",
                              offset: 0x26c4,
                              type: "variable",
                              dataType: "uint8",
                              suffix: "%",
                              disabled: true,
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: paginate(personaList, 5).map(
                            (page, index) => ({
                              id: `compendiumList-${index}`,
                              type: "bitflags",
                              flags: page.map((persona) => ({
                                offset: 0x2690 + persona.index * 0x34,
                                bit: persona.index,
                                label: persona.name,
                              })),
                            }),
                          ),
                        },
                      ],
                    },
                    {
                      name: "Edit",
                      items: [
                        {
                          id: "compendium",
                          length: 0x34,
                          type: "container",
                          instanceType: "tabs",
                          instances: COMPENDIUM_COUNT[0],
                          resource: "compendiumPersonas",
                          vertical: true,
                          items: [
                            {
                              type: "tabs",
                              items: [
                                personaStatusFragment("compendium", 0x26c4),
                                {
                                  name: "Skills",
                                  flex: true,
                                  items: [...Array(8).keys()].map((index) => ({
                                    id: `skill-${index}`,
                                    name: `Skill ${index + 1}`,
                                    offset: 0x26d0 + index * 0x2,
                                    type: "variable",
                                    dataType: "uint16",
                                    resource: "skills",
                                    autocomplete: true,
                                  })),
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: "System",
              items: [
                {
                  type: "tabs",
                  vertical: true,
                  items: [
                    {
                      id: "journeyOnly",
                      name: "Quest",
                      items: [
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Status",
                              offset: 0x5cd8,
                              type: "variable",
                              dataType: "bit",
                              bit: 4,
                              resource: "booleanUnlocked",
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Accepted Request 1",
                              offset: 0x600c,
                              type: "variable",
                              dataType: "uint32",
                              resource: "requests",
                              size: "lg",
                              autocomplete: true,
                            },
                            {
                              name: "Accepted Request 2",
                              offset: 0x6010,
                              type: "variable",
                              dataType: "uint32",
                              resource: "requests",
                              size: "lg",
                              autocomplete: true,
                            },
                            {
                              name: "Accepted Request 3",
                              offset: 0x6014,
                              type: "variable",
                              dataType: "uint32",
                              resource: "requests",
                              size: "lg",
                              autocomplete: true,
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              id: "requests",
                              name: "Unlocked",
                              type: "bitflags",
                              flags: requestList.map((request) => ({
                                offset:
                                  0x5a98 +
                                  bitToOffset(request.flagIndex || 0x200),
                                bit: (request.flagIndex || 0) % 8,
                                label: request.name,
                                disabled: !request.flagIndex,
                                hidden: request.fes,
                              })),
                            },
                            {
                              id: "requests",
                              name: "Done",
                              type: "bitflags",
                              flags: requestList.map((request) => ({
                                offset: 0x5cc6 + bitToOffset(1 + request.index),
                                bit: (1 + request.index) % 8,
                                label: request.name,
                                hidden: request.fes,
                              })),
                            },
                          ],
                        },
                      ],
                    },
                    {
                      id: "journeyOnly",
                      name: "Fusion Spells",
                      items: [
                        {
                          type: "bitflags",
                          flags: [
                            { offset: 0x5d12, bit: 0, label: "Jack Brothers" },
                            { offset: 0x5d12, bit: 1, label: "Ardhanari" },
                            { offset: 0x5d12, bit: 2, label: "Trickster" },
                            { offset: 0x5d12, bit: 3, label: "Infinity" },
                            { offset: 0x5d12, bit: 4, label: "Valhalla" },
                            { offset: 0x5d12, bit: 5, label: "Summer Dream" },
                            { offset: 0x5d12, bit: 6, label: "Armageddon" },
                            { offset: 0x5d12, bit: 7, label: "Cadenza" },
                            { offset: 0x5d13, bit: 0, label: "Scarlet Havoc" },
                            { offset: 0x5d13, bit: 1, label: "Frolic" },
                            { offset: 0x5d13, bit: 2, label: "Dreamfest" },
                            { offset: 0x5d13, bit: 3, label: "King and I" },
                            { offset: 0x5d13, bit: 4, label: "Best Friends" },
                            { offset: 0x5d13, bit: 5, label: "Shadow Hound" },
                            { offset: 0x5d13, bit: 6, label: "Thunder Call" },
                            { offset: 0x5d13, bit: 7, label: "Last Judge" },
                            { offset: 0x5d14, bit: 0, label: "Raktapaksha" },
                            { offset: 0x5d14, bit: 1, label: "Justice" },
                          ],
                        },
                      ],
                    },
                    {
                      id: "journeyOnly",
                      name: "Dictionary",
                      items: [
                        {
                          id: "dictionary",
                          type: "bitflags",
                          flags: termList.map((term) => ({
                            offset: 0x5aea + bitToOffset(term.index),
                            bit: term.index % 8,
                            label: term.name,
                            hidden: term.fes,
                          })),
                        },
                      ],
                    },
                    {
                      name: "Config",
                      items: [
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Vibration",
                              offset: 0x5ac8,
                              type: "variable",
                              dataType: "bit",
                              bit: 3,
                              resource: "optionBoolean",
                            },
                            {
                              name: "Voice",
                              offset: 0x5ac8,
                              type: "variable",
                              dataType: "bit",
                              bit: 4,
                              resource: "optionBoolean",
                            },
                            {
                              name: "Auto-Advance",
                              offset: 0x5ac8,
                              type: "variable",
                              dataType: "bit",
                              bit: 5,
                              resource: "optionBoolean",
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Cursor Memory",
                              offset: 0x5ac8,
                              type: "variable",
                              dataType: "bit",
                              bit: 6,
                              resource: "optionBoolean",
                            },
                            {
                              name: "Tactics Memory",
                              offset: 0x5ac8,
                              type: "variable",
                              dataType: "bit",
                              bit: 7,
                              resource: "optionBoolean",
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Menu Reverse",
                              offset: 0x5ac9,
                              type: "variable",
                              dataType: "bit",
                              bit: 0,
                              resource: "optionBoolean",
                            },
                            {
                              name: "Camera Reverse",
                              offset: 0x5ac9,
                              type: "variable",
                              dataType: "bit",
                              bit: 1,
                              resource: "optionBoolean",
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  resources: {
    booleanJoined: {
      0x0: "-",
      0x1: "Joined",
    },
    booleanRegistered: {
      0x0: "-",
      0x1: "Registered",
    },
    booleanUnlocked: {
      0x0: "-",
      0x1: "Unlocked",
    },
    characterNames: "getCharacterNames('party')",
    compendiumPersonas: "getPersonaNames('compendium')",
    difficulties: {
      0x0: "Normal",
      0x1: "Easy",
      0x2: "Hard",
    },
    equipmentEffects: "getResourceNames('equipmentEffects')",
    equipments: "getResourceNames('equipments')",
    formationCharacters: "getCharacterNames('formation')",
    letters: {
      0x8080: " ",
      0x8081: "!",
      0x8082: '"',
      0x8083: "#",
      0x8084: "$",
      0x8085: "&",
      0x8086: "&",
      0x8087: "'",
      0x8088: "(",
      0x8089: ")",
      0x808a: "*",
      0x808b: "+",
      0x808c: ",",
      0x808e: ".",
      0x808f: "/",
      0x8090: "0",
      0x8091: "1",
      0x8092: "2",
      0x8093: "3",
      0x8094: "4",
      0x8095: "5",
      0x8096: "6",
      0x8097: "7",
      0x8098: "8",
      0x8099: "9",
      0x809a: ":",
      0x809b: ";",
      0x809d: "=",
      0x809f: "?",
      // 0x80a0: "@",
      0x80a1: "A",
      0x80a2: "B",
      0x80a3: "C",
      0x80a4: "D",
      0x80a5: "E",
      0x80a6: "F",
      0x80a7: "G",
      0x80a8: "H",
      0x80a9: "I",
      0x80aa: "J",
      0x80ab: "K",
      0x80ac: "L",
      0x80ad: "M",
      0x80ae: "N",
      0x80af: "O",
      0x80b0: "P",
      0x80b1: "Q",
      0x80b2: "R",
      0x80b3: "S",
      0x80b4: "T",
      0x80b5: "U",
      0x80b6: "V",
      0x80b7: "W",
      0x80b8: "X",
      0x80b9: "Y",
      0x80ba: "Z",
      0x80c1: "a",
      0x80c2: "b",
      0x80c3: "c",
      0x80c4: "d",
      0x80c5: "e",
      0x80c6: "f",
      0x80c7: "g",
      0x80c8: "h",
      0x80c9: "i",
      0x80ca: "j",
      0x80cb: "k",
      0x80cc: "l",
      0x80cd: "m",
      0x80ce: "n",
      0x80cf: "o",
      0x80d0: "p",
      0x80d1: "q",
      0x80d2: "r",
      0x80d3: "s",
      0x80d4: "t",
      0x80d5: "u",
      0x80d6: "v",
      0x80d7: "w",
      0x80d8: "x",
      0x80d9: "y",
      0x80da: "z",
      // 0x80df: "ぁ",
      // 0x80e0: "あ",
      // 0x80e1: "ぃ",
      // 0x80e2: "い",
      // 0x80e3: "ぅ",
      // 0x80e4: "う",
      // 0x80e5: "ぇ",
      // 0x80e6: "え",
      // 0x80e7: "ぉ",
      // 0x80e8: "お",
      // 0x80e9: "か",
      // 0x80ea: "が",
      // 0x80eb: "き",
      // 0x80ec: "ぎ",
      // 0x80ed: "く",
      // 0x80ee: "ぐ",
      // 0x80ef: "け",
      // 0x80f0: "げ",
      // 0x80f1: "こ",
      // 0x80f2: "ご",
      // 0x80f3: "さ",
      // 0x80f4: "ざ",
      // 0x80f5: "し",
      // 0x80f6: "じ",
      // 0x80f7: "す",
      // 0x80f8: "ず",
      // 0x80f9: "せ",
      // 0x80fa: "ぜ",
      // 0x80fb: "そ",
      // 0x80fc: "ぞ",
      // 0x80fd: "た",
      // 0x80fe: "だ",
      // 0x80ff: "ち",
      // 0x8180: "ぢ",
      // 0x8181: "っ",
      // 0x8182: "つ",
      // 0x8183: "づ",
      // 0x8184: "て",
      // 0x8185: "で",
      // 0x8186: "と",
      // 0x8187: "ど",
      // 0x8188: "な",
      // 0x8189: "に",
      // 0x818a: "ぬ",
      // 0x818b: "ね",
      // 0x818c: "の",
      // 0x818d: "は",
      // 0x818e: "ば",
      // 0x818f: "ぱ",
      // 0x8190: "ひ",
      // 0x8191: "び",
      // 0x8192: "ぴ",
      // 0x8193: "ふ",
      // 0x8194: "ぶ",
      // 0x8195: "ぷ",
      // 0x8196: "へ",
      // 0x8197: "べ",
      // 0x8198: "ぺ",
      // 0x8199: "ほ",
      // 0x819a: "ぼ",
      // 0x819b: "ぽ",
      // 0x819c: "ま",
      // 0x819d: "み",
      // 0x819e: "む",
      // 0x819f: "め",
      // 0x81a0: "も",
      // 0x81a1: "ゃ",
      // 0x81a2: "や",
      // 0x81a3: "ゅ",
      // 0x81a4: "ゆ",
      // 0x81a5: "ょ",
      // 0x81a6: "よ",
      // 0x81a7: "ら",
      // 0x81a8: "り",
      // 0x81a9: "る",
      // 0x81aa: "れ",
      // 0x81ab: "ろ",
      // 0x81ad: "わ",
      // 0x81b0: "を",
      // 0x81b1: "ん",
      // 0x81b2: "ァ",
      // 0x81b3: "ア",
      // 0x81b4: "ィ",
      // 0x81b5: "イ",
      // 0x81b6: "ゥ",
      // 0x81b7: "ウ",
      // 0x81b8: "ェ",
      // 0x81b9: "エ",
      // 0x81ba: "ォ",
      // 0x81bb: "オ",
      // 0x81bc: "カ",
      // 0x81bd: "ガ",
      // 0x81be: "キ",
      // 0x81bf: "ギ",
      // 0x81c0: "ク",
      // 0x81c1: "グ",
      // 0x81c2: "ケ",
      // 0x81c3: "ゲ",
      // 0x81c4: "コ",
      // 0x81c5: "ゴ",
      // 0x81c6: "サ",
      // 0x81c7: "ザ",
      // 0x81c8: "シ",
      // 0x81c9: "ジ",
      // 0x81ca: "ス",
      // 0x81cb: "ズ",
      // 0x81cc: "セ",
      // 0x81cd: "ゼ",
      // 0x81ce: "ソ",
      // 0x81cf: "ゾ",
      // 0x81d0: "タ",
      // 0x81d1: "ダ",
      // 0x81d2: "チ",
      // 0x81d3: "ヂ",
      // 0x81d4: "ッ",
      // 0x81d5: "ツ",
      // 0x81d6: "ヅ",
      // 0x81d7: "テ",
      // 0x81d8: "デ",
      // 0x81d9: "ト",
      // 0x81da: "ド",
      // 0x81db: "ナ",
      // 0x81dc: "ニ",
      // 0x81dd: "ヌ",
      // 0x81de: "ネ",
      // 0x81df: "ノ",
      // 0x81e0: "ハ",
      // 0x81e1: "バ",
      // 0x81e2: "パ",
      // 0x81e3: "ヒ",
      // 0x81e4: "ビ",
      // 0x81e5: "ピ",
      // 0x81e6: "フ",
      // 0x81e7: "ブ",
      // 0x81e8: "プ",
      // 0x81e9: "ヘ",
      // 0x81ea: "ベ",
      // 0x81eb: "ペ",
      // 0x81ec: "ホ",
      // 0x81ed: "ボ",
      // 0x81ee: "ポ",
      // 0x81ef: "マ",
      // 0x81f0: "ミ",
      // 0x81f1: "ム",
      // 0x81f2: "メ",
      // 0x81f3: "モ",
      // 0x81f4: "ャ",
      // 0x81f5: "ヤ",
      // 0x81f6: "ュ",
      // 0x81f7: "ユ",
      // 0x81f8: "ョ",
      // 0x81f9: "ヨ",
      // 0x81fa: "ラ",
      // 0x81fb: "リ",
      // 0x81fc: "ル",
      // 0x81fd: "レ",
      // 0x81fe: "ロ",
      0x8260: "Ａ",
      0x8261: "Ｂ",
      0x8262: "Ｃ",
      0x8263: "Ｄ",
      0x8264: "Ｅ",
      0x8265: "Ｆ",
      0x8266: "Ｇ",
      0x8267: "Ｈ",
      0x8268: "Ｉ",
      0x8269: "Ｊ",
      0x826a: "Ｋ",
      0x826b: "Ｌ",
      0x826c: "Ｍ",
      0x826d: "Ｎ",
      0x826e: "Ｏ",
      0x826f: "Ｐ",
      0x8270: "Ｑ",
      0x8271: "Ｒ",
      0x8272: "Ｓ",
      0x8273: "Ｔ",
      0x8274: "Ｕ",
      0x8275: "Ｖ",
      0x8276: "Ｗ",
      0x8277: "Ｘ",
      0x8278: "Ｙ",
      0x8279: "Ｚ",
      // 0x8280: "ワ",
      // 0x8283: "ヲ",
      // 0x8284: "ン",
      // 0x8285: "ヴ",
      0x828a: "・",
      // 0x8299: "ー",
      0x82ac: "-",
      0x82ae: "×",
      0x82b0: "%",
      // 0x87d6: "橘",
      // 0x8ae4: "高",
      // 0x8c90: "子",
      // 0x8e95: "晶",
      // 0x8eed: "新",
      // 0x8ffd: "千",
      // 0x93ae: "田",
      // 0x95fc: "尾",
      // 0x9980: "勇",
      // 0x998e: "祐",
    },
    optionBoolean: {
      0x0: "Off",
      0x1: "On",
    },
    personaNames: "getPersonaNames('party')",
    personas: "getPersonaNames('persona')",
    requests: "getResourceNames('requests')",
    skills: "getResourceNames('skills')",
    slotNames: "getSlotNames()",
    times: {
      0x0: "Late Night",
      0x1: "Early Morning",
      0x2: "Morning",
      0x3: "Lunchtime",
      0x4: "Afternoon",
      0x5: "After School",
      0x6: "Evening",
      0x7: "Late Night",
      0x8: "Dark Hour",
    },
  },
  resourcesGroups: {
    equipments: equipmentsGroups,
    personas: personasGroups,
    skills: skillsGroups,
  },
  resourcesOrder: {
    requests: [0xffff],
  },
};

export default template;
