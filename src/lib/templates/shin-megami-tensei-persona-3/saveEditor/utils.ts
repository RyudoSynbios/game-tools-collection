import { get } from "svelte/store";

import { gameRegion } from "$lib/stores";
import { getInt, setInt } from "$lib/utils/bytes";
import { formatChecksum } from "$lib/utils/checksum";
import {
  customGetRegions,
  getRegionSaves,
  getSlotShifts,
  repackFile,
  resetState,
  unpackFile,
} from "$lib/utils/common/playstation2";
import { getItem, updateResources } from "$lib/utils/parser";

import type {
  Item,
  ItemBitflags,
  ItemChecksum,
  ItemContainer,
  ItemInt,
  ItemTab,
  Resource,
} from "$lib/types";

import { answerParseItemAdapter } from "./utils/answer";
import { asiaParseItemAdapter } from "./utils/asia";
import { COMPENDIUM_COUNT } from "./utils/constants";
import { fesParseItemAdapter } from "./utils/fes";
import {
  equipmentEffectList,
  equipmentList,
  personaList,
  requestList,
  skillList,
} from "./utils/resource";

export function beforeInitDataView(dataView: DataView): DataView {
  return unpackFile(dataView);
}

export function overrideGetRegions(): string[] {
  return customGetRegions();
}

export function onInitFailed(): void {
  resetState();
}

export function overrideParseItem(item: Item): Item | ItemTab {
  if ("id" in item && item.id === "slots") {
    const itemContainer = item as ItemContainer;

    const saves = getRegionSaves();

    itemContainer.instances = saves.length;

    return itemContainer;
  } else if ("id" in item && item.id?.match(/compendiumList-/)) {
    const itemBitflags = item as ItemBitflags;

    const [index] = item.id.splitInt();

    itemBitflags.flags = itemBitflags.flags.map((flag) => ({
      ...flag,
      bit: 0,
      label: !isFesSave() && flag.bit === 0x75 ? "Lucifer" : flag.label,
      hidden:
        (!isFesSave() && flag.bit > COMPENDIUM_COUNT[0]) ||
        flag.bit > COMPENDIUM_COUNT[1],
    }));

    itemBitflags.hidden = index === 4 && !isFesSave();
  } else if ("id" in item && item.id === "compendium") {
    const itemContainer = item as ItemContainer;

    itemContainer.instances = COMPENDIUM_COUNT[isFesSave() ? 1 : 0];

    return itemContainer;
  }

  if (isAsiaSave()) {
    asiaParseItemAdapter(item);
  }

  if (isFesSave()) {
    fesParseItemAdapter(item);
  }

  if (isAnswerSave()) {
    answerParseItemAdapter(item);
  }

  return item;
}

export function overrideParseContainerItemsShifts(
  item: ItemContainer,
  shifts: number[],
  index: number,
): [boolean, number[] | undefined] {
  if (item.id === "slots") {
    return getSlotShifts(index);
  }

  return [false, undefined];
}

export function overrideGetInt(item: Item): [boolean, number | undefined] {
  if ("id" in item && item.id === "difficulty") {
    const itemInt = item as ItemInt;

    const easy = getInt(itemInt.offset, "bit", { bit: 1 });
    const hard = getInt(itemInt.offset + 0x1, "bit", { bit: 1 });

    let difficulty = 0x0;

    if (hard) {
      difficulty = 0x2;
    } else if (easy) {
      difficulty = 0x1;
    }

    return [true, difficulty];
  } else if ("id" in item && item.id === "compendiumRegistered") {
    const itemInt = item as ItemInt;

    const total = COMPENDIUM_COUNT[isFesSave() ? 1 : 0];

    let count = 0;

    for (let i = 0x0; i < total; i += 0x1) {
      count += getInt(itemInt.offset + i * 0x34, "bit", { bit: 0 });
    }

    const percent = Math.floor((count / total) * 100);

    return [true, percent];
  }

  return [false, undefined];
}

export function overrideSetInt(item: Item, value: string): boolean {
  if ("id" in item && item.id === "difficulty") {
    const itemInt = item as ItemInt;

    const difficulty = parseInt(value);

    switch (difficulty) {
      case 0x0:
        setInt(itemInt.offset, "bit", 0x0, { bit: 1 }); // Easy
        setInt(itemInt.offset + 0x1, "bit", 0x0, { bit: 1 }); // Hard
        break;
      case 0x1:
        setInt(itemInt.offset, "bit", 0x1, { bit: 1 }); // Easy
        setInt(itemInt.offset + 0x1, "bit", 0x0, { bit: 1 }); // Hard
        break;
      case 0x2:
        setInt(itemInt.offset, "bit", 0x0, { bit: 1 }); // Easy
        setInt(itemInt.offset + 0x1, "bit", 0x1, { bit: 1 }); // Hard
        break;
    }

    return true;
  }

  return false;
}

export function afterSetInt(item: Item): void {
  if ("id" in item && item.id === "equipment") {
    const itemInt = item as ItemInt;

    const equipmentIndex = getInt(itemInt.offset, "uint16");

    const equipment = equipmentList.find(
      (equipment) => equipment.index === equipmentIndex,
    );

    // prettier-ignore
    if (equipment) {
      setInt(itemInt.offset + 0x4, "uint16", equipment.subtype || 0x0);
      setInt(itemInt.offset + 0x6, "uint16", equipment.type === 0x3 ? 0x4 : equipment.type);
      setInt(itemInt.offset + 0x9, "uint8", 0x0);
      setInt(itemInt.offset + 0xa, "uint16", equipment.type === 0x0 ? equipment.value1! : 0x0); // Attack
      setInt(itemInt.offset + 0xc, "uint16", equipment.type === 0x0 ? equipment.value2! : 0x0); // Hit
      setInt(itemInt.offset + 0xe, "uint16", equipment.type === 0x1 ? equipment.value1! : 0x0); // Defense
      setInt(itemInt.offset + 0x10, "uint16", equipment.type === 0x2 ? equipment.value1! : 0x0); // Evasion
    }
  } else if ("id" in item && item.id?.match(/persona-party/)) {
    const [slotIndex] = item.id.splitInt();

    updatePersonaNames(slotIndex);
  }
}

export function generateChecksum(item: ItemChecksum): number {
  let checksum = 0x0;

  for (let i = item.control.offsetStart; i < item.control.offsetEnd; i += 0x1) {
    checksum += getInt(i, "uint8");
  }

  return formatChecksum(checksum, item.dataType);
}

export function beforeSaving(): ArrayBufferLike {
  return repackFile();
}

export function onReset(): void {
  resetState();
}

export function getCharacterNames(type: string): Resource {
  const names: Resource = {
    0x0: "Yukari",
    0x1: "Aigis",
    0x2: "Mitsuru",
    0x3: "Junpei",
    0x4: "Fuuka",
    0x5: "Akihiko",
    0x6: "Ken",
    0x7: "Shinjiro",
    0x8: "Koromaru",
  };

  if (isAnswerSave()) {
    names[0x1] = "Aigis (Unused)";
    names[0x7] = "Metis";
  }

  if (type === "formation") {
    for (let i = 0x8; i > 0x0; i -= 0x1) {
      names[i + 0x2] = names[i];
    }

    names[0x0] = "-";

    delete names[0x1];
  }

  return names;
}

export function getPersonaNames(type: string, slotIndex: number): Resource {
  const names: Resource = {};

  if (type === "party") {
    if (slotIndex === undefined) {
      return {};
    }

    const itemPersona = getItem(`persona-${type}-${slotIndex}-0`) as ItemInt;

    for (let i = 0x0; i < 0xa; i += 0x1) {
      const personaIndex = getInt(itemPersona.offset + i * 0x34, "uint16");

      const persona = personaList.find(
        (persona) => persona.index === personaIndex,
      );

      if (persona) {
        names[i] = persona.name;
      }
    }

    return names;
  }

  const minus1 = type === "compendium" ? 0x1 : 0x0;

  personaList.forEach((persona) => {
    if (!persona.fes || (persona.fes && isFesSave())) {
      names[persona.index - minus1] = persona.name;
    }
  });

  if (!isFesSave()) {
    names[0x75 - minus1] = "Lucifer";
  }

  if (type === "persona") {
    names[0x0] = "-";
  }

  return names;
}

export function getResourceNames(type: string): Resource {
  const names: Resource = {};

  let table: { index: number; name: string; fes?: boolean }[] = [];

  switch (type) {
    case "equipmentEffects":
      table = equipmentEffectList;
      break;
    case "equipments":
      table = equipmentList;
      break;
    case "requests":
      table = requestList;
      break;
    case "skills":
      table = skillList;
      break;
  }

  table.forEach((item) => {
    if (!item.fes || (item.fes && isFesSave())) {
      names[item.index] = item.name;
    }
  });

  if (type === "requests") {
    names[0xffff] = "-";
  } else {
    names[0x0] = "-";
  }

  return names;
}

export function getSlotNames(): Resource {
  const saves = getRegionSaves();

  const names = saves.reduce((names: Resource, save, index) => {
    const [, slotIndex] = save.file.name.split("Save");

    names[index] = `Slot ${parseInt(slotIndex.replace("G", "")) + 1}`;

    return names;
  }, {});

  return names;
}

function isAsiaSave(): boolean {
  const $gameRegion = get(gameRegion);

  return [6, 7, 8, 9, 10, 11].includes($gameRegion);
}

function isFesSave(): boolean {
  const $gameRegion = get(gameRegion);

  return [1, 2, 4, 5, 7, 8, 10, 11].includes($gameRegion);
}

function isAnswerSave(): boolean {
  const $gameRegion = get(gameRegion);

  return [2, 5, 8, 11].includes($gameRegion);
}

export function onSlotChange(slotIndex: number): void {
  updatePersonaNames(slotIndex);
}

function updatePersonaNames(slotIndex: number): void {
  const values = getPersonaNames("party", slotIndex);

  updateResources("personaNames", values);
}
