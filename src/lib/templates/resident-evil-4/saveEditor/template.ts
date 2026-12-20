import type { GameJson, ItemSection } from "$lib/types";

import {
  itemList,
  items,
  itemsGroups,
  itemsOrder,
  mercenariesStageList,
} from "./utils/resource";

const template: GameJson = {
  validator: {
    platforms: {
      gamecube: {
        europe: { 0x0: [0x47, 0x34, 0x42, 0x50, 0x30, 0x38] }, // "G4BP08"
        usa: { 0x0: [0x47, 0x34, 0x42, 0x45, 0x30, 0x38] }, // "G4BE08"
        japan: { 0x0: [0x47, 0x34, 0x42, 0x4a, 0x30, 0x38] }, // "G4BJ08"
        germany: { 0x0: [0x47, 0x34, 0x42, 0x44, 0x30, 0x38] }, // "G4BD08"
      },
      wii: {
        europe_usa_japan_germany: true,
      },
      playstation2: {
        europe: {
          0x0: [
            0x42, 0x45, 0x53, 0x4c, 0x45, 0x53, 0x2d, 0x35, 0x33, 0x37, 0x30,
            0x32,
          ], // "BESLES-53702"
        },
        usa: {
          0x0: [
            0x42, 0x41, 0x53, 0x4c, 0x55, 0x53, 0x2d, 0x32, 0x31, 0x31, 0x33,
            0x34,
          ], // "BASLUS-21134"
        },
        japan: {
          0x0: [
            0x42, 0x49, 0x53, 0x4c, 0x50, 0x4d, 0x2d, 0x36, 0x36, 0x32, 0x31,
            0x33,
          ], // "BISLPM-66213"
        },
        germany: {
          0x0: [
            0x42, 0x45, 0x53, 0x4c, 0x45, 0x53, 0x2d, 0x35, 0x33, 0x37, 0x35,
            0x36,
          ], // "BESLES-53756"
        },
        korea: {
          0x0: [
            0x42, 0x4b, 0x53, 0x43, 0x4b, 0x41, 0x2d, 0x32, 0x30, 0x30, 0x38,
            0x39,
          ], // "BKSCKA-20089"
        },
        asia: {
          0x0: [
            0x42, 0x49, 0x53, 0x4c, 0x41, 0x4a, 0x2d, 0x32, 0x35, 0x30, 0x37,
            0x33,
          ], // "BISLAJ-25073"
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
      prependSubinstance: [
        {
          name: "System",
          disabled: true,
          items: [
            {
              id: "systems",
              length: 0x0,
              type: "container",
              instanceType: "section",
              instances: 1,
              items: [
                {
                  id: "checksumSystem",
                  name: "Checksum System",
                  offset: 0x38,
                  type: "checksum",
                  dataType: "uint32",
                  control: {
                    offsetStart: 0x0,
                    offsetEnd: 0x38,
                  },
                  disabled: true,
                },
                {
                  type: "tabs",
                  vertical: true,
                  items: [
                    {
                      name: "General",
                      flex: true,
                      items: [
                        {
                          id: "byteswap",
                          name: "Unlockables",
                          type: "bitflags",
                          flags: [
                            { offset: 0x7, bit: 6, label: "Professional" }, // prettier-ignore
                            { offset: 0x7, bit: 7, label: "Extras", separator: true }, // prettier-ignore
                            { offset: 0x7, bit: 4, label: "Chicago Typewriter" }, // prettier-ignore
                            { offset: 0x7, bit: 5, label: "Handcannon" }, // prettier-ignore
                            { offset: 0x6, bit: 0, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 1, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 2, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 3, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 4, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 5, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 6, label: "???", hidden: true }, // prettier-ignore
                            { offset: 0x6, bit: 7, label: "???", hidden: true }, // prettier-ignore
                          ],
                        },
                        {
                          id: "byteswap",
                          name: "The Mercenaries",
                          type: "bitflags",
                          flags: [
                            { offset: 0x7, bit: 7, label: "Leon Scott Kenedy", disabled: true }, // prettier-ignore
                            { offset: 0x7, bit: 3, label: "Ada Wong" },
                            { offset: 0x7, bit: 1, label: "Jack Krauser" },
                            { offset: 0x7, bit: 2, label: "Hunk" },
                            { offset: 0x7, bit: 0, label: "Albert Wesker" },
                          ],
                        },
                      ],
                    },
                    {
                      name: "The Mercenaries",
                      items: mercenariesStageList.map(
                        (stage) =>
                          ({
                            name: stage.name,
                            type: "section",
                            flex: true,
                            items: [
                              {
                                id: "mercenariesRank",
                                name: "Leon Scott Kenedy",
                                offset: 0x20,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 61 - stage.index * 15,
                                  bitLength: 3,
                                },
                                max: 5,
                              },
                              {
                                id: "mercenariesRank",
                                name: "Ada Wong",
                                offset: 0x20,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 58 - stage.index * 15,
                                  bitLength: 3,
                                },
                                max: 5,
                              },
                              {
                                id: "mercenariesRank",
                                name: "Jack Krauser",
                                offset: 0x20,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 55 - stage.index * 15,
                                  bitLength: 3,
                                },
                                max: 5,
                              },
                              {
                                id: "mercenariesRank",
                                name: "Hunk",
                                offset: 0x20,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 52 - stage.index * 15,
                                  bitLength: 3,
                                },
                                max: 5,
                              },
                              {
                                id: "mercenariesRank",
                                name: "Albert Wesker",
                                offset: 0x20,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 49 - stage.index * 15,
                                  bitLength: 3,
                                },
                                max: 5,
                              },
                              {
                                id: "mercenariesHighScore",
                                name: "High score",
                                offset: 0x10 + stage.index * 0x4,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 0,
                                  bitLength: 28,
                                },
                                operations: [{ "*": 10 }],
                                max: 9999990,
                                step: 10,
                              },
                              {
                                name: "???",
                                offset: 0x10 + stage.index * 0x4,
                                type: "variable",
                                dataType: "uint32",
                                binary: {
                                  bitStart: 28,
                                  bitLength: 4,
                                },
                                hidden: true,
                              },
                            ],
                          }) as ItemSection,
                      ),
                    },
                    {
                      name: "Options",
                      items: [
                        // ? 0x0 | 2 | Quick Knife
                        // ? 0x0 | 3 | Rumble
                        // ? 0x0 | 7 | Inverted Aim
                        // ? 0x8 | uint8 | Language
                        // ? 0xA | uint8 | Brightness Adjust
                        // ? 0xC | uint8 | Audio Setup
                      ],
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
          type: "section",
          flex: true,
          items: [
            {
              id: "checksumSlot-1",
              name: "Checksum 1",
              offset: 0x0,
              type: "checksum",
              dataType: "uint32",
              control: {
                offsetStart: 0x4,
                offsetEnd: 0x200,
              },
              disabled: true,
            },
            {
              id: "checksumSlot-2",
              name: "Checksum 2",
              offset: 0xcaf8,
              type: "checksum",
              dataType: "uint32",
              control: {
                offsetStart: 0x0,
                offsetEnd: 0xcaf8,
              },
              disabled: true,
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
                  type: "section",
                  flex: true,
                  items: [
                    {
                      name: "Save Count",
                      offset: 0x40,
                      type: "variable",
                      dataType: "uint16",
                      hidden: true,
                    },
                    {
                      name: "Difficulty",
                      offset: 0x3408,
                      type: "variable",
                      dataType: "uint8",
                      resource: "difficulties",
                    },
                    {
                      name: "Save Type",
                      offset: 0x33,
                      type: "variable",
                      dataType: "uint8",
                      resource: "saveTypes",
                      hidden: true,
                    },
                    {
                      name: "Round",
                      offset: 0x42,
                      type: "variable",
                      dataType: "uint16",
                      operations: [{ "+": 1 }],
                      min: 1,
                      // max: 99,
                    },
                    {
                      name: "Chapter",
                      offset: 0x3e,
                      type: "variable",
                      dataType: "uint8",
                      resource: "chapters",
                    },
                    {
                      name: "Playtime",
                      type: "group",
                      mode: "time",
                      items: [
                        {
                          offset: 0x48,
                          type: "variable",
                          dataType: "uint32",
                          operations: [
                            {
                              convert: {
                                from: "seconds",
                                to: "hours",
                              },
                            },
                          ],
                          max: 99,
                        },
                        {
                          offset: 0x48,
                          type: "variable",
                          dataType: "uint32",
                          operations: [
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
                          offset: 0x48,
                          type: "variable",
                          dataType: "uint32",
                          operations: [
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
                  ],
                },
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      name: "Costume",
                      offset: 0x6f,
                      type: "variable",
                      dataType: "uint8",
                      // resource: "",
                    },
                  ],
                },
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      name: "Location",
                      offset: 0x50,
                      type: "variable",
                      dataType: "uint16",
                      hex: true, // TODO:
                      // resource: "locations",
                    },
                    {
                      name: "Previous Location",
                      offset: 0x54,
                      type: "variable",
                      dataType: "uint16",
                      hex: true, // TODO:
                      // resource: "locations",
                      hidden: true,
                    },
                    {
                      name: "Position X",
                      offset: 0x74,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      name: "Position Y",
                      offset: 0x78,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      name: "Position Z",
                      offset: 0x7c,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      name: "Orientation",
                      offset: 0x80,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                  ],
                },
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      name: "Leon's Health",
                      type: "group",
                      mode: "fraction",
                      linked: true,
                      items: [
                        {
                          id: "current",
                          offset: 0x58,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                        },
                        {
                          offset: 0x5a,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                          max: 2400,
                        },
                      ],
                    },
                    {
                      name: "Ashley's Health",
                      type: "group",
                      mode: "fraction",
                      linked: true,
                      items: [
                        {
                          id: "current",
                          offset: 0x5c,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                        },
                        {
                          offset: 0x5e,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                          max: 1200,
                        },
                      ],
                    },
                    {
                      name: "Pesetas",
                      offset: 0x4c,
                      type: "variable",
                      dataType: "uint32",
                      max: 99999999,
                    },
                  ],
                },
                {
                  name: "Statistics",
                  type: "section",
                  flex: true,
                  items: [
                    // ? 0x33ee | uint16[BE] | Death Count
                    // ? 0x33f0 | uint32[BE] | Current Chapter Enemies Killed
                    // ? 0x33f4 | uint32[BE] | Total Enemies Killed
                    // ? 0x33f8 | uint32[BE] | Shots Landed
                    // ? 0x33fc | uint32[BE] | Total Shots Landed
                    // ? 0x3400 | uint32[BE] | Shots Attempted
                    // ? 0x3404 | uint32[BE] | Total Shots Attempted
                  ],
                },
              ],
            },
            {
              name: "Inventory",
              items: [
                {
                  id: "inventory",
                  length: 0x0,
                  type: "container",
                  instanceType: "section",
                  instances: 1,
                  items: [
                    {
                      type: "tabs",
                      vertical: true,
                      items: [
                        {
                          name: "Equipment",
                          hidden: true,
                          items: [
                            {
                              name: "Equipped Weapon",
                              offset: 0x372c,
                              type: "variable",
                              dataType: "uint16",
                              resource: "items",
                              autocomplete: true,
                              hidden: true,
                            },
                          ],
                        },
                        {
                          name: "Attache Case",
                          items: [
                            {
                              length: 0x0,
                              type: "container",
                              instanceType: "section",
                              instances: 120,
                              items: [
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "Item %d",
                                      offset: 0x373c,
                                      type: "variable",
                                      dataType: "uint16",
                                      resource: "items",
                                      autocomplete: true,
                                    },
                                    {
                                      name: "Quantity (if item)",
                                      offset: 0x373e,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max:
                                    },
                                    {
                                      name: "Firing Speed (if weapon)",
                                      offset: 0x373e,
                                      type: "variable",
                                      dataType: "lower4",
                                      // max:
                                    },
                                    {
                                      name: "Fire Power (if weapon)",
                                      offset: 0x373e,
                                      type: "variable",
                                      dataType: "upper4",
                                      // max:
                                    },
                                    {
                                      name: "Capacity (if weapon)",
                                      offset: 0x373f,
                                      type: "variable",
                                      dataType: "lower4",
                                      // max:
                                    },
                                    {
                                      name: "Reload Speed (if weapon)",
                                      offset: 0x373f,
                                      type: "variable",
                                      dataType: "upper4",
                                      // max:
                                    },
                                    {
                                      name: "Ammo (if weapon)",
                                      offset: 0x3740,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max:
                                    },
                                    {
                                      name: "Order (if key item)",
                                      offset: 0x3740,
                                      type: "variable",
                                      dataType: "uint16",
                                      // max:
                                    },
                                  ],
                                },
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "Location",
                                      offset: 0x3747,
                                      type: "variable",
                                      dataType: "uint8",
                                      hidden: true,
                                    },
                                    {
                                      name: "Position X",
                                      offset: 0x3744,
                                      type: "variable",
                                      dataType: "uint8",
                                      // max:
                                    },
                                    {
                                      name: "Position Y",
                                      offset: 0x3745,
                                      type: "variable",
                                      dataType: "uint8",
                                      // max:
                                    },
                                    {
                                      name: "Rotation",
                                      offset: 0x3746,
                                      type: "variable",
                                      dataType: "uint8",
                                      // max:
                                    },
                                  ],
                                },
                                {
                                  type: "section",
                                  flex: true,
                                  items: [
                                    {
                                      name: "???",
                                      offset: 0x3742,
                                      type: "variable",
                                      dataType: "uint8",
                                      hidden: true,
                                    },
                                    {
                                      name: "???",
                                      offset: 0x3743,
                                      type: "variable",
                                      dataType: "uint8",
                                      hidden: true,
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        {
                          name: "Special Items",
                          flex: true,
                          items: [
                            {
                              id: "item-bitflags",
                              name: "Attache Cases",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x4 && item.subtype === 0x0,
                                )
                                .map((item, index) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                  disabled: index === 0,
                                })),
                            },
                            {
                              id: "item-bitflags",
                              name: "Treasure Maps",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x4 && item.subtype === 0x1,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags",
                              name: "Miscellaneous",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x4 && item.subtype === 0x2,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                          ],
                        },
                        {
                          name: "Key Items",
                          items: [
                            {
                              id: "item-bitflags",
                              type: "bitflags",
                              flags: itemList
                                .filter((item) => item.type === 0x5)
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                          ],
                        },
                        {
                          name: "Treasures",
                          items: [...Array(12).keys()].map((subtype) => ({
                            type: "section",
                            flex: true,
                            items: itemList
                              .filter(
                                (item) =>
                                  item.type === 0x6 && item.subtype === subtype,
                              )
                              .map((item) => ({
                                id: `item-quantity-${item.index}`,
                                name: item.name,
                                offset: 0x373c,
                                type: "variable",
                                dataType: "uint16",
                                max: 999,
                              })),
                          })),
                        },
                        {
                          name: "Bottle Caps",
                          items: [
                            {
                              id: "item-bitflags",
                              type: "bitflags",
                              flags: itemList
                                .filter((item) => item.type === 0x7)
                                .map((item, index) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                  separator: index % 6 === 0 && index !== 24,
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
            {
              name: "Files",
              items: [
                {
                  id: "inventory",
                  length: 0x0,
                  type: "container",
                  instanceType: "section",
                  instances: 1,
                  flex: true,
                  items: [
                    {
                      id: "item-bitflags",
                      name: "Village Files",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x8 && item.subtype === 0x0,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                    {
                      id: "item-bitflags",
                      name: "Castle Files",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x8 && item.subtype === 0x1,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                    {
                      id: "item-bitflags",
                      name: "Island Files",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x8 && item.subtype === 0x2,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                  ],
                },
              ],
            },
            {
              name: "Events",
              items: [
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      name: "Ashley",
                      offset: 0xcf,
                      type: "variable",
                      dataType: "bit",
                      bit: 2,
                      resource: "booleanJoined",
                    },
                    {
                      name: "Merchant",
                      offset: 0x10c,
                      type: "variable",
                      dataType: "bit",
                      bit: 7,
                      resource: "booleanKilled",
                    },
                  ],
                },
                // # Farm
                // # Blue Medaillions
                // ? 0x4c0e | uint16[BE] | Blue Medaillion 1
                // ? 0x4c10 | uint16[BE] | Blue Medaillion 2
                // ? 0x4c12 | uint16[BE] | Blue Medaillion 3
                // ? 0x4c14 | uint16[BE] | Blue Medaillion 4
                // ? 0x4c16 | uint16[BE] | Blue Medaillion 5
                // ? 0x4c18 | uint16[BE] | Blue Medaillion 6
                // ? 0x4c1a | uint16[BE] | Blue Medaillion 7
                // # Graveyard
                // # Blue Medaillions
                // ? 0x5030 | uint16[BE] | Blue Medaillion 1
                // ? 0x5032 | uint16[BE] | Blue Medaillion 2
                // ? 0x5034 | uint16[BE] | Blue Medaillion 3
                // ? 0x5036 | uint16[BE] | Blue Medaillion 4
                // ? 0x5038 | uint16[BE] | Blue Medaillion 5
                // ? 0x503a | uint16[BE] | Blue Medaillion 6
                // ? 0x503c | uint16[BE] | Blue Medaillion 7
                // ? 0x503e | uint16[BE] | Blue Medaillion 8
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
    booleanKilled: {
      0x0: "-",
      0x1: "Killed",
    },
    difficulties: {
      0x3: "Easy",
      0x5: "Normal",
      0x6: "Professionel",
    },
    items: {
      ...items,
      0xffff: "-",
    },
    saveTypes: {
      0x1: "Typewriter",
      0x2: "Chapter End",
      0x3: "Cleared Game",
    },
    slotNames: "getSlotNames()",
  },
  resourcesGroups: {
    items: itemsGroups,
  },
  resourcesOrder: {
    items: itemsOrder,
  },
};

export default template;
