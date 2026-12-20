import type { GameJson, ItemSection } from "$lib/types";

import {
  itemList,
  itemsGroups,
  itemsOrder,
  locationsGroups,
  locationsOrder,
  mainLocations,
  mercenariesStageList,
  separateWaysLocations,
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
      instanceId: "slots",
      length: 0x0,
      type: "container",
      instanceType: "tabs",
      instances: 1,
      resource: "slotNames",
      onTabChange: "onSlotChange(%d)",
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
                          id: "unlockables-byteswap",
                          name: "Unlockables",
                          type: "bitflags",
                          flags: [
                            { offset: 0x7, bit: 6, label: "Professional" },
                            { offset: 0x6, bit: 3, label: "Costume Special 2", hidden: true },
                            { offset: 0x7, bit: 7, label: "Extras", separator: true },
                            { offset: 0x6, bit: 3, label: "Movie Browser (Separate Ways)", separator: true, hidden: true },
                            { offset: 0x7, bit: 4, label: "Chicago Typewriter" },
                            { offset: 0x6, bit: 1, label: "Chicago Typewriter (Separate Ways)", hidden: true },
                            { offset: 0x7, bit: 5, label: "Handcannon" },
                            { offset: 0x6, bit: 2, label: "P.R.L. 412", hidden: true },
                            { offset: 0x6, bit: 4, label: "???", hidden: true },
                            { offset: 0x6, bit: 5, label: "???", hidden: true },
                            { offset: 0x6, bit: 6, label: "The Mercenaries initialized", hidden: true },
                            { offset: 0x6, bit: 7, label: "???", hidden: true },
                          ],
                        },
                        {
                          id: "byteswap",
                          name: "The Mercenaries",
                          type: "bitflags",
                          flags: [
                            { offset: 0x7, bit: 7, label: "Leon Scott Kenedy", disabled: true },
                            { offset: 0x7, bit: 3, label: "Ada Wong" },
                            { offset: 0x7, bit: 1, label: "Jack Krauser" },
                            { offset: 0x7, bit: 2, label: "Hunk" },
                            { offset: 0x7, bit: 0, label: "Albert Wesker" },
                          ],
                        },
                        {
                          id: "gamecubeExclude",
                          type: "section",
                          hidden: true,
                          items: [
                            {
                              id: "byteswap",
                              name: "Ada's Report",
                              type: "bitflags",
                              flags: [
                                { offset: 0x6, bit: 0, label: "Unlocked" },
                              ],
                            },
                            {
                              id: "system",
                              name: "Reports",
                              offset: 0xd,
                              type: "variable",
                              dataType: "uint8",
                              operations: [{ "+": 1 }],
                              min: 1,
                              max: 5,
                            },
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
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              id: "system",
                              name: "Language",
                              offset: 0x8,
                              type: "variable",
                              dataType: "uint8",
                              resource: "languages",
                              test: true,
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              name: "Inverted Aim",
                              offset: 0x3,
                              type: "variable",
                              dataType: "bit",
                              bit: 7,
                              resource: "optionBoolean",
                            },
                            {
                              name: "Vibration",
                              offset: 0x3,
                              type: "variable",
                              dataType: "bit",
                              bit: 3,
                              resource: "optionBoolean",
                            },
                            {
                              id: "gamecubeOnly",
                              name: "Quick Knife",
                              offset: 0x3,
                              type: "variable",
                              dataType: "bit",
                              bit: 2,
                              resource: "quickKnifes",
                            },
                          ],
                        },
                        {
                          type: "section",
                          flex: true,
                          items: [
                            {
                              id: "system",
                              name: "Brightness Adjust",
                              offset: 0xa,
                              type: "variable",
                              dataType: "uint8",
                              operations: [{ "-": 64 }],
                              min: -30,
                              max: 50,
                            },
                            {
                              id: "system",
                              name: "Audio Setup",
                              offset: 0xc,
                              type: "variable",
                              dataType: "uint8",
                              resource: "audioSetups",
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
          id: "generalTab",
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
                      id: "statistics",
                      length: 0x0,
                      type: "container",
                      instanceType: "section",
                      instances: 1,
                      hidden: true,
                      items: [
                        {
                          id: "saveType-ps2Shift-4",
                          name: "Save Type",
                          offset: 0x340c,
                          type: "variable",
                          dataType: "uint8",
                          resource: "saveTypes",
                          hidden: true,
                        },
                      ],
                    },
                    {
                      id: "saveTypePreview-ps2Shift-40",
                      name: "Save Type (Save Preview)",
                      offset: 0x30,
                      type: "variable",
                      dataType: "uint8",
                      resource: "saveTypes",
                      hidden: true,
                    },
                    {
                      id: "chapter-ps2Shift-30",
                      name: "Chapter",
                      offset: 0x3d,
                      type: "variable",
                      dataType: "uint8",
                      resource: "chapters",
                      autocomplete: true,
                    },
                    {
                      id: "ps2Shift-38",
                      name: "Saves",
                      offset: 0x40,
                      type: "variable",
                      dataType: "uint16",
                      max: 999,
                    },
                    {
                      name: "Playtime",
                      type: "group",
                      mode: "time",
                      items: [
                        {
                          id: "ps2Shift-52",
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
                          id: "ps2Shift-52",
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
                          test: true,
                        },
                        {
                          id: "ps2Shift-52",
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
                          test: true,
                        },
                      ],
                    },
                    {
                      id: "ps2Shift-38",
                      name: "Round",
                      offset: 0x42,
                      type: "variable",
                      dataType: "uint16",
                      operations: [{ "+": 1 }],
                      min: 1,
                      max: 99,
                    },
                    {
                      id: "difficulty",
                      name: "Difficulty",
                      offset: 0x340b,
                      type: "variable",
                      dataType: "uint8",
                      resource: "difficulties",
                    },
                  ],
                },
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      id: "separateWaysExcluded-location-ps2Shift-56",
                      name: "Location",
                      offset: 0x50,
                      type: "variable",
                      dataType: "uint16",
                      resource: "mainLocations",
                      size: "lg",
                      autocomplete: true,
                    },
                    {
                      id: "separateWaysOnly-location-ps2Shift-56",
                      name: "Location",
                      offset: 0x50,
                      type: "variable",
                      dataType: "uint16",
                      resource: "separateWaysLocations",
                      size: "lg",
                      autocomplete: true,
                    },
                    {
                      id: "ps2Shift-34",
                      name: "Previous Location",
                      offset: 0x54,
                      type: "variable",
                      dataType: "uint16",
                      resource: "locations",
                      hidden: true,
                    },
                    {
                      id: "mapRelated",
                      name: "Related to Map",
                      offset: 0x276,
                      type: "variable",
                      dataType: "uint8",
                      hex: true,
                      hidden: true,
                    },
                    {
                      id: "position-x",
                      name: "Position X",
                      offset: 0x74,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      id: "position-y",
                      name: "Position Y",
                      offset: 0x78,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      id: "position-z",
                      name: "Position Z",
                      offset: 0x7c,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      id: "position-o",
                      name: "Orientation",
                      offset: 0x80,
                      type: "variable",
                      dataType: "float32",
                      hidden: true,
                    },
                    {
                      id: "ps2Shift-32",
                      name: "Pesetas",
                      offset: 0x4c,
                      type: "variable",
                      dataType: "uint32",
                      max: 99999999,
                    },
                  ],
                },
                {
                  type: "section",
                  flex: true,
                  items: [
                    {
                      id: "ps2Shift-37",
                      name: "Main Character",
                      offset: 0x6f,
                      type: "variable",
                      dataType: "uint8",
                      resource: "characters",
                    },
                    {
                      name: "Health",
                      type: "group",
                      mode: "fraction",
                      linked: true,
                      items: [
                        {
                          id: "current-ps2Shift-34",
                          offset: 0x58,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                        },
                        {
                          id: "ps2Shift-34",
                          offset: 0x5a,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                          max: 2400,
                        },
                      ],
                    },
                    {
                      id: "ps2Shift-37",
                      name: "Related to Character",
                      offset: 0x67,
                      type: "variable",
                      dataType: "uint8",
                      hidden: true,
                    },
                    {
                      id: "separateWaysExcluded-ps2Shift-16",
                      name: "Secondary Character",
                      offset: 0xcf,
                      type: "variable",
                      dataType: "bit",
                      bit: 2,
                      resource: "secondaryCharacters",
                    },
                    {
                      id: "separateWaysExcluded",
                      name: "Health",
                      type: "group",
                      mode: "fraction",
                      linked: true,
                      items: [
                        {
                          id: "current-ps2Shift-34",
                          offset: 0x5c,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                        },
                        {
                          id: "ps2Shift-34",
                          offset: 0x5e,
                          type: "variable",
                          dataType: "uint16",
                          min: 1,
                          max: 1200,
                        },
                      ],
                    },
                    {
                      id: "separateWaysExcluded-ps2Shift-31",
                      name: "Costume Set",
                      offset: 0x6c,
                      type: "variable",
                      dataType: "uint8",
                      resource: "costumeSets",
                    },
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
                              id: "equippedWeapon-%parent%",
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
                              type: "component",
                              component: "AttacheCase",
                              props: { slotIndex: "slots" },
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
                                    item.type === 0x5 && item.subtype === 0x0,
                                )
                                .map((item, index) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                  hidden: index === 0,
                                })),
                            },
                            {
                              id: "item-bitflags-main",
                              name: "Treasure Maps",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x5 && item.subtype === 0x1,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags-separateWays",
                              name: "Treasure Maps",
                              type: "bitflags",
                              hidden: true,
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x5 && item.subtype === 0x2,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags-main",
                              name: "Miscellaneous",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x5 && item.subtype === 0x3,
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
                          flex: true,
                          items: [
                            {
                              id: "item-bitflags-main",
                              name: "Village",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x6 && item.subtype === 0x0,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags-main",
                              name: "Castle",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x6 && item.subtype === 0x1,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags-main",
                              name: "Island",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x6 && item.subtype === 0x2,
                                )
                                .map((item) => ({
                                  offset: 0x373c,
                                  bit: item.index,
                                  label: item.name,
                                })),
                            },
                            {
                              id: "item-bitflags-separateWays",
                              type: "bitflags",
                              flags: itemList
                                .filter(
                                  (item) =>
                                    item.type === 0x6 && item.subtype === 0x3,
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
                          name: "Treasures",
                          items: [...Array(12).keys()].map((subtype) => ({
                            type: "section",
                            flex: true,
                            items: itemList
                              .filter(
                                (item) =>
                                  item.type === 0x7 && item.subtype === subtype,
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
                                .filter((item) => item.type === 0x8)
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
                      id: "item-bitflags-main",
                      name: "Village",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x9 && item.subtype === 0x0,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                    {
                      id: "item-bitflags-main",
                      name: "Castle",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x9 && item.subtype === 0x1,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                    {
                      id: "item-bitflags-main",
                      name: "Island",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x9 && item.subtype === 0x2,
                        )
                        .map((item) => ({
                          offset: 0x373c,
                          bit: item.index,
                          label: item.name,
                        })),
                    },
                    {
                      id: "item-bitflags-separateWays",
                      name: "Mission Info",
                      type: "bitflags",
                      flags: itemList
                        .filter(
                          (item) => item.type === 0x9 && item.subtype === 0x3,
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
              name: "Statistics",
              items: [
                {
                  id: "statistics",
                  length: 0x0,
                  type: "container",
                  instanceType: "section",
                  instances: 1,
                  items: [
                    {
                      type: "section",
                      flex: true,
                      items: [
                        {
                          name: "Death Count",
                          offset: 0x33ee,
                          type: "variable",
                          dataType: "uint16",
                          max: 999,
                        },
                      ],
                    },
                    {
                      name: "Current Chapter",
                      type: "section",
                      flex: true,
                      items: [
                        {
                          name: "Enemies Killed",
                          offset: 0x33f0,
                          type: "variable",
                          dataType: "uint32",
                          max: 9999,
                        },
                        {
                          name: "Shots Landed",
                          offset: 0x33f8,
                          type: "variable",
                          dataType: "uint32",
                        },
                        {
                          name: "Shots Fired",
                          offset: 0x3400,
                          type: "variable",
                          dataType: "uint32",
                        },
                        {
                          id: "hitPercentage",
                          name: "Hit Percentage",
                          offset: 0x33f8,
                          type: "variable",
                          dataType: "uint32",
                          suffix: "%",
                          disabled: true,
                        },
                      ],
                    },
                    {
                      name: "Total",
                      type: "section",
                      flex: true,
                      items: [
                        {
                          name: "Enemies Killed",
                          offset: 0x33f4,
                          type: "variable",
                          dataType: "uint32",
                          max: 9999,
                        },
                        {
                          name: "Shots Landed",
                          offset: 0x33fc,
                          type: "variable",
                          dataType: "uint32",
                        },
                        {
                          name: "Shots Fired",
                          offset: 0x3404,
                          type: "variable",
                          dataType: "uint32",
                        },
                        {
                          id: "hitPercentage",
                          name: "Hit Percentage",
                          offset: 0x33fc,
                          type: "variable",
                          dataType: "uint32",
                          suffix: "%",
                          disabled: true,
                        },
                      ],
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
                      id: "gamecubeOnly", // TODO: GC
                      name: "Merchant",
                      offset: 0x10c,
                      type: "variable",
                      dataType: "bit",
                      bit: 7,
                      resource: "booleanKilled",
                    },
                    {
                      id: "gamecubeExclude-ps2Shift-16", // TODO: LEON PS2/WII
                      name: "Merchant",
                      offset: 0x1bf,
                      type: "variable",
                      dataType: "bit",
                      bit: 2,
                      resource: "booleanKilled",
                    },
                    {
                      id: "gamecubeExclude-ps2Shift-16", // TODO: ADA PS2
                      name: "Merchant",
                      offset: 0x27a,
                      type: "variable",
                      dataType: "bit",
                      bit: 3,
                      resource: "booleanKilled",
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
    audioSetups: {
      0x0: "Monaural",
      0x1: "Stereo",
      0x2: "Dolby Pro Logic II",
    },
    booleanKilled: {
      0x0: "-",
      0x1: "Killed",
    },
    chapters: {
      0x0: "Chapter 1-1",
      0x1: "Chapter 1-2",
      0x2: "Chapter 1-3",
      0x3: "Chapter 2-1",
      0x4: "Chapter 2-2",
      0x5: "Chapter 2-3",
      0x6: "Chapter 3-1",
      0x7: "Chapter 3-2",
      0x8: "Chapter 3-3",
      0x9: "Chapter 3-4",
      0xa: "Chapter 4-1",
      0xb: "Chapter 4-2",
      0xc: "Chapter 4-3",
      0xd: "Chapter 4-4",
      0xe: "Chapter 5-1",
      0xf: "Chapter 5-2",
      0x10: "Chapter 5-3",
      0x11: "Chapter 5-4",
      0x12: "Final Chapter",
      0x13: "Cleared Game",
    },
    characters: {
      0x0: "Leon Scott Kenedy",
      0x1: "Ashley Graham",
      0x2: "Ada Wong",
      0x3: "Hunk",
      0x4: "Jack Krauser",
      0x5: "Albert Wesker",
    },
    costumeSets: {
      0x0: "Normal",
      0x1: "Special",
    },
    difficulties: {
      0x3: "Easy",
      0x5: "Normal",
      0x6: "Professional",
    },
    items: "getItemNames()",
    languages: {
      0x0: "Japanese",
      0x1: "English (NTSC)",
      0x2: "English (PAL)",
      0x3: "German",
      0x4: "French",
      0x5: "Spanish",
      0x6: "Italian",
    },
    mainLocations,
    optionBoolean: {
      0x0: "Off",
      0x1: "On",
    },
    quickKnifes: {
      0x0: "Type I",
      0x1: "Type II",
    },
    saveTypes: {
      0x1: "Typewriter",
      0x2: "Chapter End",
      0x3: "Cleared Game",
    },
    secondaryCharacters: {
      0x0: "-",
      0x1: "Ashley Graham",
    },
    separateWaysChapters: {
      0x14: "Chapter 1",
      0x15: "Chapter 2",
      0x16: "Chapter 3",
      0x17: "Chapter 4",
      0x18: "Chapter 5",
      0x19: "Cleared Game",
    },
    separateWaysLocations,
    slotNames: "getSlotNames()",
  },
  resourcesGroups: {
    items: itemsGroups,
    mainLocations: locationsGroups,
    separateWaysLocations: locationsGroups,
  },
  resourcesLabels: {
    chapters: {
      0x0: "Chapter 1",
      0x3: "Chapter 2",
      0x6: "Chapter 3",
      0xa: "Chapter 4",
      0xe: "Chapter 5",
    },
  },
  resourcesOrder: {
    items: itemsOrder,
    mainLocations: locationsOrder,
    separateWaysLocations: locationsOrder,
  },
};

export default template;
