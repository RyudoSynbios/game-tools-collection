import { deleteTableEntry, getInt, setInt } from "$lib/utils/bytes";
import { experienceToLevel, getObjKey } from "$lib/utils/format";
import { getClosestItem, getResource } from "$lib/utils/parser";

import type {
  Item,
  ItemBitflag,
  ItemBitflagChecked,
  ItemBitflags,
  ItemInt,
  ItemSection,
  ItemString,
  Resource,
} from "$lib/types";

import { characterLevels, locationList } from "./utils/resource";

export function overrideParseItem(item: Item): Item {
  if ("id" in item && item.id?.match(/magic-/)) {
    const itemSection = item as ItemSection;

    const [targetedCharacter, characterIndex] = item.id.splitInt();

    itemSection.hidden =
      characterIndex === 0x2 || targetedCharacter !== characterIndex;

    return itemSection;
  }

  return item;
}

export function overrideItem(item: Item): Item {
  if ("id" in item && item.id?.match(/item-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    const slotsItem = getClosestItem("itemSlots", item) as ItemInt;

    const int = getInt(slotsItem.offset, "uint8");

    itemInt.disabled = index > int;

    return itemInt;
  }

  return item;
}

export function overrideGetInt(
  item: Item,
): [boolean, number | string | ItemBitflagChecked[] | undefined] {
  if ("id" in item && item.id === "name") {
    const itemString = item as ItemString;

    const letters = getResource("letters") as Resource;

    let name = "";

    for (let i = 0x0; i < itemString.length; i += 0x2) {
      const int1 = getInt(itemString.offset + i, "uint8");
      const int2 = getInt(itemString.offset + 0x12 + i, "uint8");

      const char = (int1 << 0x8) | int2;

      name += letters[char] || " ";
    }

    return [true, name];
  } else if ("id" in item && item.id === "formation") {
    const itemBitflags = item as ItemBitflags;

    const count = getInt(itemBitflags.flags[0].offset, "uint8") + 1;

    const flags = itemBitflags.flags.map((flag, index) => ({
      ...flag,
      checked: index < count,
    }));

    return [true, flags];
  } else if ("id" in item && item.id === "spells") {
    const itemBitflags = item as ItemBitflags;

    if (itemBitflags.flags.length === 0) {
      return [false, undefined];
    }

    const count = getInt(itemBitflags.flags[0].offset, "uint8");

    const flags = itemBitflags.flags.map((flag, index) => ({
      ...flag,
      checked: index < count,
    }));

    return [true, flags];
  }

  return [false, undefined];
}

export function overrideSetInt(
  item: Item,
  value: string,
  flag: ItemBitflag,
): boolean {
  if ("id" in item && item.id === "name") {
    const itemString = item as ItemString;

    const letters = getResource("letters") as Resource;

    for (let i = 0x0; i < 0x5; i += 0x1) {
      const index = Object.values(letters).findIndex(
        (letter) => letter === value[i],
      );

      let letter = itemString.fallback || 0x0;

      if (index !== -1) {
        letter = parseInt(getObjKey(letters, index));
      }

      const int1 = letter >> 0x8;
      const int2 = letter & 0xff;

      setInt(itemString.offset + i * 0x2, "uint8", int1);
      setInt(itemString.offset + 0x12 + i * 0x2, "uint8", int2);
    }

    return true;
  } else if ("id" in item && item.id === "formation") {
    const itemBitflags = item as ItemBitflags;

    let count = itemBitflags.flags.findIndex((f) => f.label === flag.label);

    if (value) {
      count += 1;
    }

    setInt(flag.offset, "uint8", count - 1);

    return true;
  } else if ("id" in item && item.id === "spells") {
    const itemBitflags = item as ItemBitflags;

    let count = itemBitflags.flags.findIndex((f) => f.label === flag.label);

    if (value) {
      count += 1;
    }

    setInt(flag.offset, "uint8", count);

    return true;
  }

  return false;
}

export function afterSetInt(item: Item, flag: ItemBitflag): void {
  if ("id" in item && item.id === "location") {
    const itemInt = item as ItemInt;

    const index = getInt(itemInt.offset, "uint8");

    const location = locationList.find((location) => location.index === index);

    if (location) {
      setInt(itemInt.offset - 0x1, "uint8", location.tileset);
      setInt(itemInt.offset - 0x8, "uint16", location.coordinates[0], {
        operations: [{ "/": 16 }],
      });
      setInt(itemInt.offset - 0x4, "uint16", location.coordinates[1], {
        operations: [{ "/": 16 }],
      });
    }
  } else if ("id" in item && item.id === "formation") {
    for (let i = 0x0; i < 0x4; i += 0x1) {
      updateCharacterStatus(flag.offset - 0xf0 + i * 0x10, i);
    }
  } else if ("id" in item && item.id?.match(/level-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    const characterCurve = characterLevels[index];

    const level = getInt(itemInt.offset, "uint8");
    const experience = characterCurve[level - 1] || characterCurve[0];

    setInt(itemInt.offset - 0x2, "uint16", experience);
  } else if ("id" in item && item.id?.match(/experience-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    const characterCurve = characterLevels[index];

    const experience = getInt(itemInt.offset, "uint16");

    const level = experienceToLevel(experience, characterCurve);

    setInt(itemInt.offset + 0x2, "uint8", level);
  } else if ("id" in item && item.id?.match(/current-hp-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    updateCharacterStatus(itemInt.offset - 0x1, index);
  } else if ("id" in item && item.id?.match(/maxHp-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    updateCharacterStatus(itemInt.offset - 0x6, index);
  } else if ("id" in item && item.id?.match(/item-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    const itemIndex = getInt(itemInt.offset, "uint8");

    const slotsItem = getClosestItem("itemSlots", item) as ItemInt;

    const inventoryOffset = slotsItem.offset - 0x22;

    if (itemIndex === 0x0) {
      deleteTableEntry(inventoryOffset, index, 24, 0x1);
    }

    let count = 0;

    for (let i = 0x0; i < 0x18; i += 0x1) {
      const itemIndex = getInt(inventoryOffset + i, "uint8");

      count += itemIndex !== 0x0 ? 1 : 0;
    }

    setInt(slotsItem.offset, "uint8", count);
  }
}

function updateCharacterStatus(offset: number, characterIndex: number): void {
  const formation = getInt(offset - characterIndex * 0x10 + 0xf0, "uint8");
  const joined = characterIndex <= formation;
  const alive = getInt(offset, "uint8");
  const hp = getInt(offset + 0x1, "uint8");

  if (joined && hp > 0 && !alive) {
    setInt(offset, "uint8", 0x1);
  } else if (!joined || (hp === 0 && alive)) {
    setInt(offset, "uint8", 0x0);
  }
}
