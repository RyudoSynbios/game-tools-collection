import type { GameJson } from "$lib/types";

import { pokemonStatsFragment } from "./utils/fragment";
import { pokemons, pokemonsOrder } from "./utils/resource";

const template: GameJson = {
  validator: {
    platforms: {
      gamecube: {
        europe: { 0x0: [0x47, 0x43, 0x36, 0x50, 0x30, 0x31] }, // "GC6P01"
        usa: { 0x0: [0x47, 0x43, 0x36, 0x45, 0x30, 0x31] }, // "GC6E01"
        japan: { 0x0: [0x47, 0x43, 0x36, 0x4a, 0x30, 0x31] }, // "GC6J01"
      },
    },
    text: "Drag 'n' drop here or click to add a save file.",
    error: "Not a valid save file.",
  },
  items: [
    {
      type: "section",
      flex: true,
      hidden: true,
      items: [
        {
          id: "checksumSystem",
          name: "System Checksum",
          offset: 0xc,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x20,
          },
        },
        {
          id: "checksum-0",
          name: "Checksum 1",
          offset: 0x1dfec,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x1dfd8,
          },
        },
        {
          id: "checksum-1",
          name: "Checksum 2",
          offset: 0x1dff0,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x1dfd8,
          },
        },
        {
          id: "checksum-2",
          name: "Checksum 3",
          offset: 0x1dff4,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x1dfd8,
          },
        },
        {
          id: "checksum-3",
          name: "Checksum 4",
          offset: 0x1dff8,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x1dfd8,
          },
        },
        {
          id: "checksum-4",
          name: "Checksum 5",
          offset: 0x1dffc,
          type: "checksum",
          dataType: "uint32",
          bigEndian: true,
          control: {
            offsetStart: 0x0,
            offsetEnd: 0x1dfd8,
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
              type: "section",
              flex: true,
              items: [
                {
                  name: "System Save Count",
                  offset: 0x4,
                  type: "variable",
                  dataType: "uint32",
                  bigEndian: true,
                  hidden: true,
                },
                {
                  name: "Region",
                  offset: 0xa,
                  type: "variable",
                  dataType: "uint8",
                  resource: "regions",
                },
                {
                  name: "Language",
                  offset: 0xb,
                  type: "variable",
                  dataType: "uint8",
                  resource: "languages",
                },
              ],
            },
            {
              type: "section",
              flex: true,
              items: [
                {
                  name: "Save Count",
                  offset: 0x18,
                  type: "variable",
                  dataType: "uint32",
                  bigEndian: true,
                  hidden: true,
                },
                {
                  name: "Name",
                  offset: 0x78,
                  length: 0xe,
                  type: "variable",
                  dataType: "string",
                  letterDataType: "uint16",
                  letterBigEndian: true,
                  fallback: 0x20,
                  endCode: 0x0,
                  // regex:
                },
                {
                  name: "Trainer ID",
                  offset: 0xa6,
                  type: "variable",
                  dataType: "uint16",
                  bigEndian: true,
                },
                {
                  name: "Secret ID",
                  offset: 0xa4,
                  type: "variable",
                  dataType: "uint16",
                  bigEndian: true,
                },
                {
                  name: "Playtime",
                  type: "group",
                  mode: "time",
                  items: [
                    {
                      offset: 0x28,
                      type: "variable",
                      dataType: "float32",
                      bigEndian: true,
                      operations: [
                        {
                          convert: {
                            from: "seconds",
                            to: "hours",
                          },
                        },
                      ],
                      min: 0,
                      max: 99,
                    },
                    {
                      offset: 0x28,
                      type: "variable",
                      dataType: "float32",
                      bigEndian: true,
                      operations: [
                        {
                          convert: {
                            from: "seconds",
                            to: "minutes",
                          },
                        },
                      ],
                      leadingZeros: 1,
                      min: 0,
                      max: 59,
                    },
                    {
                      offset: 0x28,
                      type: "variable",
                      dataType: "float32",
                      bigEndian: true,
                      operations: [
                        {
                          convert: {
                            from: "seconds",
                            to: "seconds",
                          },
                        },
                      ],
                      leadingZeros: 1,
                      min: 0,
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
                  name: "Pokémon Dollars",
                  offset: 0xafc,
                  type: "variable",
                  dataType: "uint32",
                  bigEndian: true,
                  max: 9999999,
                },
                {
                  name: "Poké Coupon",
                  offset: 0xb00,
                  type: "variable",
                  dataType: "uint32",
                  bigEndian: true,
                  max: 9999999,
                },
                {
                  name: "Earned Poké Coupon",
                  offset: 0xb04,
                  type: "variable",
                  dataType: "uint32",
                  bigEndian: true,
                  // max:
                  hidden: true,
                },
              ],
            },
          ],
        },
        {
          name: "Pokémon",
          items: [
            {
              id: "boxes",
              length: 0x24a4,
              type: "container",
              instanceType: "tabs",
              instances: 3,
              enumeration: "Box %d",
              onTabChange: "onBoxChange(%d)",
              prependSubinstance: [
                {
                  name: "Party",
                  items: [
                    {
                      // id: "party",
                      length: 0x138,
                      type: "container",
                      instanceType: "tabs",
                      instances: 6,
                      resource: "pokemonNames",
                      vertical: true,
                      items: [pokemonStatsFragment("party", 0xa8)],
                    },
                  ],
                },
              ],
              items: [
                {
                  // id: "box",
                  length: 0x138,
                  type: "container",
                  instanceType: "tabs",
                  instances: 30,
                  resource: "pokemonNames",
                  vertical: true,
                  items: [pokemonStatsFragment("box%parent%", 0xba4)],
                },
              ],
            },
          ],
        },
        {
          name: "Daycare",
          items: [pokemonStatsFragment("daycare", 0x8178)],
        },
        {
          name: "Inventory",
          items: [],
        },
        {
          name: "Settings",
          items: [
            {
              type: "section",
              flex: true,
              items: [
                {
                  // id: "europeOnly",
                  name: "Language",
                  offset: 0x33,
                  type: "variable",
                  dataType: "uint8",
                  resource: "languages",
                },
                {
                  name: "Rumble",
                  offset: 0x31,
                  type: "variable",
                  dataType: "uint8",
                  resource: "optionBooleanReversed",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  resources: {
    languages: {
      0x1: "Japanese",
      0x2: "English",
      0x3: "German",
      0x4: "French",
      0x5: "Italian",
      0x6: "Spanish",
    },
    optionBooleanReversed: {
      0x0: "On",
      0x1: "Off",
    },
    pokemonNames: "getPokemonNames('party')",
    pokemons: {
      0x0: "-",
      ...pokemons,
    },
    regions: {
      0x1: "Japan",
      0x2: "USA",
      0x3: "Europe",
    },
  },
  resourcesOrder: {
    pokemons: pokemonsOrder,
  },
};

export default template;
