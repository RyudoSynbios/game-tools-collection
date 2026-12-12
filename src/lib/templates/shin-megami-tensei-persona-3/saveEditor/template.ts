import { bitToOffset } from "$lib/utils/bytes";
import { getPageRange, paginate } from "$lib/utils/format";

import type { GameJson, ItemSection } from "$lib/types";

import { COMPENDIUM_COUNT } from "./utils/constants";
import { equipmentFragment, personaStatusFragment } from "./utils/fragment";
import {
  equipmentsGroups,
  itemList,
  itemTypes,
  keyItemList,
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
            0x34, 0x53, 0x61, 0x76, 0x65,
          ], // "BESLES-55354Save"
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
            0x31, 0x53, 0x61, 0x76, 0x65,
          ], // "BASLUS-21621Save"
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
            0x30, 0x53, 0x61, 0x76, 0x65,
          ], // "BISLPM-66690Save"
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
            0x39, 0x53, 0x61, 0x76, 0x65,
          ], // "BKSCKA-20109Save"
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
              id: "generalTab",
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
                          id: "journeyOnly",
                          type: "section",
                          flex: true,
                          items: [
                            {
                              id: "firstName",
                              name: "First Name",
                              offset: 0x52,
                              length: 0x10,
                              type: "variable",
                              dataType: "string",
                              letterDataType: "uint16",
                              letterBigEndian: true,
                              endCode: 0x0,
                              resource: "letters",
                              test: true,
                            },
                            {
                              id: "lastName",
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
                              id: "cycle-journeyOnly",
                              name: "Cycle",
                              offset: 0x6399,
                              type: "variable",
                              dataType: "uint8",
                              operations: [{ "+": 1 }],
                              min: 1,
                              max: 100,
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
                                  id: "playtime",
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
                                  id: "playtime",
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
                                  id: "playtime",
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
                                  test: true,
                                },
                              ],
                            },
                            {
                              id: "journeyOnly",
                              name: "Date",
                              type: "group",
                              mode: "date",
                              items: [
                                {
                                  id: "date-year",
                                  offset: 0x1fd4,
                                  type: "variable",
                                  dataType: "uint16",
                                  min: 2009,
                                  max: 2010,
                                },
                                {
                                  id: "date-month",
                                  offset: 0x1fd4,
                                  type: "variable",
                                  dataType: "uint16",
                                  min: 1,
                                  max: 12,
                                },
                                {
                                  id: "date-day",
                                  offset: 0x1fd4,
                                  type: "variable",
                                  dataType: "uint16",
                                  min: 1,
                                  max: 31,
                                },
                              ],
                            },
                            {
                              name: "Days",
                              offset: 0x1fd4,
                              type: "variable",
                              dataType: "uint16",
                              hidden: true,
                            },
                            {
                              id: "time-journeyOnly",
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
                              hidden: true,
                            },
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
                          items: [
                            {
                              id: "levelReached",
                              name: "Level Reached",
                              offset: 0x5e00,
                              type: "variable",
                              dataType: "uint32",
                              max: 263,
                            },
                            {
                              id: "velvetRoom",
                              name: "Velvet Room",
                              type: "bitflags",
                              flags: [
                                { offset: 0x5cd9, bit: 1, label: "All Fuse Spreads unlocked" },
                                { offset: 0x5cd8, bit: 4, label: "Requests unlocked" },
                                { offset: 0x5cd8, bit: 6, label: "Compendium unlocked" },
                              ],
                            },
                            {
                              id: "levelReachedFlags",
                              name: "Level Reached Flags",
                              type: "bitflags",
                              hidden: true,
                              flags: [
                                { offset: 0x5c4d, bit: 5, label: "5 F" },
                                { offset: 0x5c4e, bit: 0, label: "10 F" },
                                { offset: 0x5c4e, bit: 1, label: "14 F" },
                                { offset: 0x5c4e, bit: 2, label: "25 F" },
                                { offset: 0x5c4e, bit: 3, label: "36 F" },
                                { offset: 0x5c4e, bit: 4, label: "47 F" },
                                { offset: 0x5c4e, bit: 5, label: "59 F" },
                                { offset: 0x5c4e, bit: 6, label: "72 F" },
                                { offset: 0x5c4e, bit: 7, label: "85 F" },
                                { offset: 0x5c4f, bit: 0, label: "98 F" },
                                { offset: 0x5c4f, bit: 1, label: "110 F" },
                                { offset: 0x5c4f, bit: 2, label: "122 F" },
                                { offset: 0x5c4f, bit: 3, label: "135 F" },
                                { offset: 0x5c4f, bit: 4, label: "146 F" },
                                { offset: 0x5c4f, bit: 5, label: "160 F" },
                                { offset: 0x5c4f, bit: 6, label: "171 F" },
                                { offset: 0x5c4f, bit: 7, label: "180 F" },
                                { offset: 0x5c51, bit: 0, label: "190 F" },
                                { offset: 0x5c51, bit: 1, label: "201 F" },
                                { offset: 0x5c51, bit: 2, label: "211 F" },
                                { offset: 0x5c51, bit: 3, label: "220 F" },
                                { offset: 0x5c51, bit: 4, label: "228 F" },
                                { offset: 0x5c51, bit: 5, label: "236 F" },
                                { offset: 0x5c51, bit: 6, label: "244 F" },
                                { offset: 0x5c51, bit: 7, label: "252 F" },
                                { offset: 0x5c4d, bit: 4, label: "258 F" },
                                { offset: 0x5c4d, bit: 3, label: "262 F" },
                              ],
                            },
                          ],
                        },
                        {
                          id: "partyStatus",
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
                          id: "savePreviews",
                          type: "section",
                          flex: true,
                          hidden: true,
                          items: [
                            {
                              id: "firstName",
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
                              id: "lastName",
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
                              name: "Cycle (Save Preview)",
                              offset: 0xe,
                              type: "variable",
                              dataType: "uint8",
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
                              name: "Playtime (Save Preview)",
                              offset: 0x8,
                              type: "variable",
                              dataType: "uint32",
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
                              name: "Time (Save Preview)",
                              offset: 0x6,
                              type: "variable",
                              dataType: "uint8",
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
                                      disabled: true,
                                    },
                                    {
                                      name: "Character",
                                      offset: 0x6e,
                                      type: "variable",
                                      dataType: "uint16",
                                      hidden: true,
                                    },
                                    {
                                      id: "level",
                                      name: "Level",
                                      offset: 0x72,
                                      type: "variable",
                                      dataType: "uint8",
                                      min: 1,
                                      max: 99,
                                    },
                                    {
                                      id: "experience",
                                      name: "Experience",
                                      offset: 0xb0,
                                      type: "variable",
                                      dataType: "uint32",
                                      max: 9999999,
                                    },
                                    {
                                      name: "Status",
                                      offset: 0xb4,
                                      type: "variable",
                                      dataType: "uint16",
                                      resource: "characterStatus",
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
                                      min: 1,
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
                                      id: "journeyOnly",
                                      name: "Academics",
                                      offset: 0xa8,
                                      type: "variable",
                                      dataType: "uint16",
                                      max: 999,
                                      hint: "Slacker: 0\nAverage: 20\nAbove Average: 80\nSmart: 140\nIntelligent: 200\nGenius: 260",
                                    },
                                    {
                                      id: "journeyOnly",
                                      name: "Charm",
                                      offset: 0xaa,
                                      type: "variable",
                                      dataType: "uint16",
                                      max: 999,
                                      hint: "Plain: 0\nUnpolished: 15\nConfident: 30\nSmooth: 45\nPopular: 60\nCharismatic: 80",
                                    },
                                    {
                                      id: "journeyOnly",
                                      name: "Courage",
                                      offset: 0xac,
                                      type: "variable",
                                      dataType: "uint16",
                                      max: 999,
                                      hint: "Timid: 0\nOrdinary: 15\nDetermined: 30\nTough: 45\nFearless: 60\nBadass: 80",
                                    },
                                  ],
                                },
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
                                  resource: "inventoryWeaponNames",
                                  autocomplete: true,
                                },
                                {
                                  name: "Body",
                                  offset: 0x5ee,
                                  type: "variable",
                                  dataType: "uint16",
                                  resource: "inventoryBodyNames",
                                  autocomplete: true,
                                },
                                {
                                  name: "Feet",
                                  offset: 0x5f0,
                                  type: "variable",
                                  dataType: "uint16",
                                  resource: "inventoryFeeetNames",
                                  autocomplete: true,
                                },
                                {
                                  name: "Accessory",
                                  offset: 0x5f2,
                                  type: "variable",
                                  dataType: "uint16",
                                  resource: "inventoryAccessoryNames",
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
                        personaStatusFragment("party", 0x64a9, 0x63b1),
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
                              items: [
                                ...equipmentFragment("weapon", "Weapon", 0x6419),
                              ],
                            },
                            {
                              type: "section",
                              flex: true,
                              noMargin: true,
                              items: [
                                ...equipmentFragment("body", "Body", 0x642d),
                              ],
                            },
                            {
                              type: "section",
                              flex: true,
                              noMargin: true,
                              items: [
                                ...equipmentFragment("feet", "Feet", 0x6441),
                              ],
                            },
                            {
                              type: "section",
                              flex: true,
                              items: [
                                ...equipmentFragment("accessory", "Accessory", 0x6455),
                              ],
                            },
                          ],
                        },
                        {
                          name: "Skills",
                          flex: true,
                          items: [...Array(8).keys()].map((index) => ({
                            id: "personaStats",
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
              name: "Personas",
              items: [
                {
                  id: "personas",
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
                        personaStatusFragment("personas", 0x2418),
                        {
                          name: "Skills",
                          flex: true,
                          items: [...Array(8).keys()].map((index) => ({
                            id: "personaStats",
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
                  items: [
                    {
                      name: "Items",
                      items: [
                        {
                          id: "items",
                          type: "tabs",
                          vertical: true,
                          items: itemTypes.map((type) => ({
                            name: type.name,
                            flex: true,
                            hidden: type.index === 0x4,
                            items: itemList
                              .filter((item) => item.type === type.index)
                              .map((item) => ({
                                id: "itemQuantity",
                                name: item.name,
                                offset: 0x1d74 + item.index * 0x2,
                                type: "variable",
                                dataType: "uint16",
                                max: 99,
                                hidden: item.fes,
                              })),
                          })),
                        },
                      ],
                    },
                    {
                      name: "Equipment",
                      items: [
                        {
                          type: "tabs",
                          vertical: true,
                          items: paginate([...Array(300).keys()], 50, true).map(
                            (page, index) => ({
                              name: getPageRange(page, index, 50),
                              items: page.map((index) => ({
                                type: "section",
                                flex: true,
                                noMargin: true,
                                items: [
                                  ...equipmentFragment(
                                    `inventory-%index%-${index}`,
                                    `Equipment ${index + 1}`,
                                    0x5fc + index * 0x14,
                                  ),
                                ],
                              })),
                            }),
                          ),
                        },
                      ],
                    },
                    {
                      name: "Key Items",
                      items: [
                        {
                          id: "keyItems",
                          type: "bitflags",
                          flags: keyItemList.map((item) => ({
                            offset: 0x5ad8 + bitToOffset(item.index),
                            bit: item.index % 8,
                            label: item.name,
                            hidden: item.fes,
                          })),
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: "journeyOnly",
              name: "Social Link",
              items: socialLinkList.map(
                (link) =>
                  ({
                    id: "socialLink",
                    name: link.name,
                    type: "section",
                    flex: true,
                    hidden: link.fes,
                    items: [
                      {
                        name: "Rank",
                        offset: 0xc6 + link.index,
                        type: "variable",
                        dataType: "uint8",
                        max: 10,
                      },
                      {
                        id: "sLinkStatus",
                        name: "Status",
                        offset: 0x5bb8 + bitToOffset(link.index),
                        type: "variable",
                        dataType: "bit",
                        bit: link.index % 8,
                        resource: "sLinkStatus",
                      },
                      {
                        name: "Unknown 1",
                        offset: 0xe4 + link.index * 0x4,
                        type: "variable",
                        dataType: "uint32",
                        hidden: true,
                      },
                      {
                        name: "Unknown 2",
                        offset: 0x15c + link.index,
                        type: "variable",
                        dataType: "uint8",
                        hidden: true,
                      },
                      {
                        name: "Unknown 3",
                        offset: 0x17a + link.index * 0x2,
                        type: "variable",
                        dataType: "uint16",
                        hidden: true,
                      },
                      {
                        name: "Unknown 4",
                        offset: 0x1b6 + link.index * 0x2,
                        type: "variable",
                        dataType: "uint16",
                        hidden: true,
                      },
                    ],
                  }) as ItemSection,
              ),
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
                                label: persona.name[0],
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
                                    id: "personaStats",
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
    characterNames: "getCharacterNames('party')",
    characterStatus: {
      0x0: "Good",
      0x2: "Great",
      0x3: "Tired",
      0x5: "Sick",
    },
    compendiumPersonas: "getPersonaNames('compendium')",
    difficulties: "getResourceNames('difficulties')",
    equipmentEffects: "getResourceNames('equipmentEffects')",
    equipments: "getResourceNames('equipments')",
    formationCharacters: "getCharacterNames('formation')",
    heldItems: {
      0x0: "-",
      0x1: "Heart Item",
    },
    inventoryAccessoryNames: "getInventoryNames('accessories')",
    inventoryBodyNames: "getInventoryNames('bodies')",
    inventoryFeeetNames: "getInventoryNames('feets')",
    inventoryWeaponNames: "getInventoryNames('weapons')",
    letters: {
      0x8080: " ",
      0x8081: "!",
      0x8082: '"',
      0x8083: "#",
      0x8084: "$",
      0x8085: "%",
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
      0x828a: "・",
      0x82ac: "-",
      0x82ae: "×",
      0x82b0: "÷",
    },
    optionBoolean: {
      0x0: "Off",
      0x1: "On",
    },
    personaNames: "getPersonaNames('personas')",
    personas: "getPersonaNames('party')",
    requests: "getResourceNames('requests')",
    skills: "getResourceNames('skills')",
    sLinkStatus: {
      0x0: "-",
      0x1: "Reverse",
      0x2: "Broken",
    },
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
