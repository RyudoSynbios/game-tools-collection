import type { ItemInt, ItemSection, ItemTab } from "$lib/types";

export function equipmentFragment(name: string, offset: number): ItemInt[] {
  return [
    {
      id: "equipment",
      name,
      offset,
      type: "variable",
      dataType: "uint16",
      resource: "equipments",
      autocomplete: true,
    },
    {
      name: "Type",
      offset: offset + 0x6,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
    {
      name: "Subtype",
      offset: offset + 0x4,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
    {
      name: "???",
      offset: offset + 0x8,
      type: "variable",
      dataType: "uint8",
      hidden: true,
    },
    {
      name: "Effect",
      offset: offset + 0x9,
      type: "variable",
      dataType: "uint8",
      resource: "equipmentEffects",
      autocomplete: true,
    },
    {
      name: "Attack",
      offset: offset + 0xa,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
    {
      name: "Hit",
      offset: offset + 0xc,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
    {
      name: "Defense",
      offset: offset + 0xe,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
    {
      name: "Evasion",
      offset: offset + 0x10,
      type: "variable",
      dataType: "uint16",
      hidden: true,
    },
  ];
}

export function personaStatusFragment(
  type: string,
  personaOffset: number,
  characterOffset?: number,
): ItemTab {
  return {
    name: "Status",
    items: [
      ...(characterOffset
        ? [
            {
              type: "section",
              flex: true,
              items: [
                {
                  name: "Status",
                  offset: characterOffset,
                  type: "variable",
                  dataType: "bit",
                  bit: 0,
                  resource: "booleanJoined",
                },
                {
                  name: "Character",
                  offset: characterOffset + 0x2,
                  type: "variable",
                  dataType: "uint16",
                  hidden: true,
                },
                {
                  name: "Level",
                  offset: personaOffset + 0x4,
                  type: "variable",
                  dataType: "uint8",
                  min: 1,
                  max: 99,
                },
                {
                  name: "Experience",
                  offset: personaOffset + 0x8,
                  type: "variable",
                  dataType: "uint32",
                  // max:
                },
              ],
            } as ItemSection,
          ]
        : []),
      {
        type: "section",
        flex: true,
        items: [
          ...(characterOffset
            ? ([
                {
                  name: "HP",
                  offset: characterOffset + 0x8,
                  type: "variable",
                  dataType: "uint16",
                  max: 999,
                },
                {
                  name: "SP",
                  offset: characterOffset + 0xa,
                  type: "variable",
                  dataType: "uint16",
                  max: 999,
                },
              ] as ItemInt[])
            : []),
          {
            name: "Status",
            offset: personaOffset,
            type: "variable",
            dataType: "bit",
            bit: 0,
            resource:
              type === "compendium" ? "booleanRegistered" : "booleanJoined",
            hidden: type !== "compendium",
          },
          // TODO: Heart Item
          {
            id: `persona-${type}-%parent%-%index%`,
            name: "Persona",
            offset: personaOffset + 0x2,
            type: "variable",
            dataType: "uint16",
            resource: "personas",
            autocomplete: true,
            hidden: type === "compendium",
          },
          {
            name: "Level",
            offset: personaOffset + 0x4,
            type: "variable",
            dataType: "uint8",
            min: 1,
            max: 99,
            hidden: characterOffset !== undefined,
          },
          {
            name: "Experience",
            offset: personaOffset + 0x8,
            type: "variable",
            dataType: "uint32",
            // max:
            hidden: characterOffset !== undefined,
          },
        ],
      },
      {
        type: "section",
        flex: true,
        noMargin: true,
        items: [
          {
            name: "Strength",
            offset: personaOffset + 0x1c,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "Bonus Strength",
            offset: personaOffset + 0x21,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "??? Strength",
            offset: personaOffset + 0x26,
            type: "variable",
            dataType: "uint8",
            hidden: true,
          },
        ],
      },
      {
        type: "section",
        flex: true,
        noMargin: true,
        items: [
          {
            name: "Magic",
            offset: personaOffset + 0x1d,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "Bonus Magic",
            offset: personaOffset + 0x22,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "??? Magic",
            offset: personaOffset + 0x27,
            type: "variable",
            dataType: "uint8",
            hidden: true,
          },
        ],
      },
      {
        type: "section",
        flex: true,
        noMargin: true,
        items: [
          {
            name: "Endurance",
            offset: personaOffset + 0x1e,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "Bonus Endurance",
            offset: personaOffset + 0x23,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "??? Endurance",
            offset: personaOffset + 0x28,
            type: "variable",
            dataType: "uint8",
            hidden: true,
          },
        ],
      },
      {
        type: "section",
        flex: true,
        noMargin: true,
        items: [
          {
            name: "Agility",
            offset: personaOffset + 0x1f,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "Bonus Agility",
            offset: personaOffset + 0x24,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "??? Agility",
            offset: personaOffset + 0x29,
            type: "variable",
            dataType: "uint8",
            hidden: true,
          },
        ],
      },
      {
        type: "section",
        flex: true,
        items: [
          {
            name: "Luck",
            offset: personaOffset + 0x20,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "Bonus Luck",
            offset: personaOffset + 0x25,
            type: "variable",
            dataType: "uint8",
            // max:
          },
          {
            name: "??? Luck",
            offset: personaOffset + 0x2a,
            type: "variable",
            dataType: "uint8",
            hidden: true,
          },
        ],
      },
    ],
  };
}
