import moment from "moment";
import { get } from "svelte/store";

import { gameRegion } from "$lib/stores";
import { copyBytes, dataTypeToLength, getInt, setInt } from "$lib/utils/bytes";
import { formatChecksum } from "$lib/utils/checksum";
import {
  customGetRegions,
  getRegionSaves,
  repackFile,
  resetState,
  unpackFile,
  type Save,
} from "$lib/utils/common/playstation2";
import { getClosestItem, getItem, updateResources } from "$lib/utils/parser";
import { getRegionIndex, getRegionName } from "$lib/utils/validator";

import type {
  Item,
  ItemBitflag,
  ItemBitflags,
  ItemChecksum,
  ItemContainer,
  ItemInt,
  ItemSection,
  ItemString,
  ItemTab,
  Resource,
  ResourceGroups,
} from "$lib/types";

import { answerParseItemAdapter } from "./utils/answer";
import { asiaParseItemAdapter } from "./utils/asia";
import { COMPENDIUM_COUNT } from "./utils/constants";
import { fesParseItemAdapter } from "./utils/fes";
import {
  arcanaList,
  characterLevels,
  difficultyList,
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
  const regions: string[] = [];
  const regionsTmp = customGetRegions();

  if (regionsTmp.length === 0) {
    return [];
  }

  regionsTmp.forEach((region) => {
    if (!region.match(/theJourney|theAnswer/)) {
      regions.push(region);
      return;
    }

    const saves = getCustomRegionSaves(region);

    if (saves.length > 0) {
      regions.push(region);
    }
  });

  return regions;
}

export function onInitFailed(): void {
  resetState();
}

export function overrideParseItem(item: Item): Item | ItemTab {
  if ("id" in item && item.id === "slots") {
    const itemContainer = item as ItemContainer;

    const saves = getCustomRegionSaves();

    itemContainer.instances = saves.length;

    return itemContainer;
  } else if ("id" in item && item.id?.match(/compendiumList-/)) {
    const itemBitflags = item as ItemBitflags;

    const [index] = item.id.splitInt();

    itemBitflags.flags = itemBitflags.flags.map((flag) => ({
      ...flag,
      bit: 0,
      label: flag.bit === 0x75 && isFesSave() ? "Helel" : flag.label,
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
    const saves = getCustomRegionSaves();

    return [true, [saves[index].offset]];
  }

  return [false, undefined];
}

export function overrideItem(item: Item): Item {
  if ("id" in item && item.id?.match(/personaStats/)) {
    const itemInt = item as ItemInt;

    let sectionIndex = 0;
    let itemIndex = 1;

    const tabItem = getClosestItem(/statusTab-/, item) as ItemTab;

    const [, type] = tabItem.id!.split("-");

    if (type === "party") {
      sectionIndex = 1;
      itemIndex = 3;
    }

    const sectionItem = tabItem.items[sectionIndex] as ItemSection;
    const personaItem = sectionItem.items[itemIndex] as ItemInt;

    const personaIndex = getInt(personaItem.offset, "uint16");

    itemInt.disabled = personaIndex === 0x0;

    return itemInt;
  }

  return item;
}

export function overrideGetInt(item: Item): [boolean, number | undefined] {
  if ("id" in item && item.id === "difficulty") {
    const itemInt = item as ItemInt;

    const difficulty = getDifficulty(itemInt.offset);

    return [true, difficulty];
  } else if ("id" in item && item.id?.match(/date-/)) {
    const itemInt = item as ItemInt;

    const [, type] = item.id.split("-");

    const date = getDate(itemInt.offset);

    return [true, date[type]];
  } else if ("id" in item && item.id === "sLinkStatus") {
    const itemInt = item as ItemInt;

    const isReverse = getInt(itemInt.offset, "bit", { bit: itemInt.bit });
    const isBroken = getInt(itemInt.offset + 0x8, "bit", { bit: itemInt.bit });

    if (isBroken) {
      return [true, 0x2];
    } else if (isReverse) {
      return [true, 0x1];
    }

    return [true, 0x0];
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

    updateSavePreviews("difficulty", itemInt);

    return true;
  } else if ("id" in item && item.id?.match(/date-/)) {
    const itemInt = item as ItemInt;

    const [, type] = item.id.split("-");

    const date = getDate(itemInt.offset);

    date[type] = parseInt(value);

    let formatedDate = moment(
      `${date.year}-${date.month.leading0(1)}-${date.day.leading0(1)}`,
    );

    if (!formatedDate.isValid()) {
      formatedDate = moment(`${date.year}-${date.month.leading0(1)}`);
      formatedDate.set("date", formatedDate.daysInMonth());
    }

    const days = Math.max(
      0,
      Math.min(formatedDate.diff("2009-04-05", "days"), 360),
    );

    setInt(itemInt.offset, "uint16", days);

    return true;
  } else if ("id" in item && item.id === "sLinkStatus") {
    const itemInt = item as ItemInt;

    const status = parseInt(value);

    switch (status) {
      case 0x0:
        setInt(itemInt.offset, "bit", 0x0, { bit: itemInt.bit }); // Reverse
        setInt(itemInt.offset + 0x8, "bit", 0x0, { bit: itemInt.bit }); // Broken
        break;
      case 0x1:
        setInt(itemInt.offset, "bit", 0x1, { bit: itemInt.bit }); // Reverse
        setInt(itemInt.offset + 0x8, "bit", 0x0, { bit: itemInt.bit }); // Broken
        break;
      case 0x2:
        setInt(itemInt.offset, "bit", 0x0, { bit: itemInt.bit }); // Reverse
        setInt(itemInt.offset + 0x8, "bit", 0x1, { bit: itemInt.bit }); // Broken
        break;
    }

    return true;
  }

  return false;
}

export function afterSetInt(item: Item, flag: ItemBitflag): void {
  if ("id" in item && item.id?.match(/firstName|lastName/)) {
    const itemString = item as ItemString;

    updateSavePreviews(item.id, itemString);
  } else if ("id" in item && item.id?.match(/cycle-/)) {
    const itemInt = item as ItemInt;

    updateSavePreviews("cycle", itemInt);
  } else if ("id" in item && item.id === "playtime") {
    const itemInt = item as ItemInt;

    updateSavePreviews("playtime", itemInt);
  } else if ("id" in item && item.id?.match(/date-/)) {
    const itemInt = item as ItemInt;

    copyBytes(itemInt.offset, itemInt.offset + 0x1f, 0x2);

    updateSavePreviews("date", itemInt);
  } else if ("id" in item && item.id?.match(/time-/)) {
    const itemInt = item as ItemInt;

    copyBytes(itemInt.offset, itemInt.offset + 0x1f, 0x1);

    updateSavePreviews("time", itemInt);
  } else if ("id" in item && item.id === "levelReached") {
    const itemInt = item as ItemInt;

    const flagsItem = getClosestItem("levelReachedFlags", item) as ItemBitflags;

    const levels = getInt(itemInt.offset, "uint32");

    flagsItem.flags.forEach((flag) => {
      setInt(flag.offset, "bit", levels >= parseInt(flag.label) ? 1 : 0, {
        bit: flag.bit,
      });
    });
  } else if ("id" in item && item.id === "level") {
    const itemInt = item as ItemInt;

    const level = getInt(itemInt.offset, "uint8");
    const experience = characterLevels[level - 1] || characterLevels[0];

    setInt(itemInt.offset + 0x3e, "uint32", experience);

    updateSavePreviews("level", itemInt);
  } else if ("id" in item && item.id === "experience") {
    const itemInt = item as ItemInt;

    const experience = getInt(itemInt.offset, "uint32");

    let level = 1;

    for (let i = 0; i < characterLevels.length; i += 1) {
      if (
        experience >= characterLevels[i] &&
        (!characterLevels[i + 1] || experience < characterLevels[i + 1])
      ) {
        level += i;
      }
    }

    const levelItem = getClosestItem("level", item) as ItemInt;

    setInt(levelItem.offset, "uint8", level);

    updateSavePreviews("level", levelItem);
  } else if ("id" in item && item.id?.match(/characterStatus-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    const generalItem = getClosestItem("generalTab", item) as ItemTab;
    const partyItem = getItem("partyStatus", generalItem.items) as ItemSection;

    const joined = getInt(itemInt.offset, "bit", { bit: 0 });

    partyItem.items.forEach((item) => {
      const itemBitflags = item as ItemBitflags;

      const flag = itemBitflags.flags[index];

      if (flag) {
        setInt(flag.offset, "bit", joined, { bit: flag.bit });
      }
    });
  } else if ("id" in item && item.id?.match(/persona-/)) {
    const itemInt = item as ItemInt;

    const [, type] = item.id.split("-");
    const [slotIndex] = item.id.splitInt();

    updatePersonaData(itemInt.offset);

    if (type === "personas") {
      updatePersonaNames(slotIndex);
    }
  } else if ("id" in item && item.id?.match(/equipment-/)) {
    const itemInt = item as ItemInt;

    const [, type] = item.id.split("-");
    const [slotIndex] = item.id.splitInt();

    const equipmentIndex = getInt(itemInt.offset, "uint16");

    const equipment = equipmentList.find(
      (equipment) => equipment.index === equipmentIndex,
    );

    // prettier-ignore
    if (equipment) {
      let value1 = equipment.value1?.[0] || 0x0;

      if (equipment.value1?.[1] && isFesSave()) {
        value1 = equipment.value1?.[1]
      }

      setInt(itemInt.offset + 0x4, "uint16", equipment.subtype || 0x0);
      setInt(itemInt.offset + 0x6, "uint16", equipment.type === 0x3 ? 0x4 : equipment.type);
      setInt(itemInt.offset + 0x9, "uint8", 0x0);
      setInt(itemInt.offset + 0xa, "uint16", equipment.type === 0x0 ? value1 : 0x0); // Attack
      setInt(itemInt.offset + 0xc, "uint16", equipment.type === 0x0 ? equipment.value2! : 0x0); // Hit
      setInt(itemInt.offset + 0xe, "uint16", equipment.type === 0x1 ? value1 : 0x0); // Defense
      setInt(itemInt.offset + 0x10, "uint16", equipment.type === 0x2 ? value1 : 0x0); // Evasion
    }

    if (type === "inventory") {
      updateInventoryNames(slotIndex);
    }
  } else if ("id" in item && item.id?.match(/compendiumList-/)) {
    const itemBitflags = item as ItemBitflags;

    const refItem = itemBitflags.parent?.items[0] as ItemBitflags;

    const index = (flag.offset - refItem.flags[0].offset) / 0x34;

    updateCompendium(flag.offset, index + 0x1);
  } else if ("id" in item && item.id?.match(/registered-/)) {
    const itemInt = item as ItemInt;

    const [index] = item.id.splitInt();

    updateCompendium(itemInt.offset, index + 0x1);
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

export function getDate(offset: number): Record<string, number> {
  const days = getInt(offset, "uint16");

  const date = moment("2009-04-05").add(days, "days");

  return {
    year: date.year(),
    month: date.month() + 1,
    day: date.date(),
  };
}

export function getDifficulty(offset: number): number {
  const easy = getInt(offset, "bit", { bit: 1 });
  const hard = getInt(offset + 0x1, "bit", { bit: 1 });

  if (hard) {
    return 0x2;
  } else if (easy) {
    return 0x1;
  }

  return 0x0;
}

function getCustomRegionSaves(region?: string): Save[] {
  let saves: Save[] = [];

  if (region) {
    saves = getRegionSaves(false, getRegionIndex(region));
  } else {
    saves = getRegionSaves();
  }

  if (!region && !isFesSave()) {
    return saves;
  }

  if (!region) {
    region = getRegionName();
  }

  if (region.match(/theJourney/)) {
    return saves.filter((save) => !save.file.name.match(/SaveG/));
  } else if (region.match(/theAnswer/)) {
    return saves.filter((save) => save.file.name.match(/SaveG/));
  }

  return [];
}

export function getInventoryNames(type: string, slotIndex: number): Resource {
  if (slotIndex === undefined) {
    return {};
  }

  const names: Resource = {};

  const itemEquipment = getItem(
    `equipment-inventory-${slotIndex}-0`,
  ) as ItemInt;

  for (let i = 0x0; i < 0x12c; i += 0x1) {
    const equipmentIndex = getInt(itemEquipment.offset + i * 0x14, "uint16");

    const equipment = equipmentList.find(
      (equipment) => equipment.index === equipmentIndex,
    );

    if (!equipment) continue;

    if (
      (equipment.type === 0x0 && type === "weapons") ||
      (equipment.type === 0x1 && type === "bodies") ||
      (equipment.type === 0x2 && type === "feets") ||
      (equipment.type === 0x3 && type === "accessories")
    ) {
      names[i] = getResourceName(equipment);
    }
  }

  return names;
}

export function getPersonaNames(type: string, slotIndex: number): Resource {
  const names: Resource = {};

  if (type === "personas") {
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
        names[i] = getResourceName(persona);
      }
    }

    return names;
  }

  const minus1 = type === "compendium" ? 0x1 : 0x0;

  personaList.forEach((persona) => {
    if (!persona.fes || (persona.fes && isFesSave())) {
      names[persona.index - minus1] = getResourceName(persona);
    }
  });

  if (type === "party") {
    names[0x0] = "-";
  }

  return names;
}

export function getPersonasResourceGroups(): ResourceGroups {
  return arcanaList.reduce((groups: ResourceGroups, arcana) => {
    groups.push({
      name: arcana.name,
      options: personaList
        .filter((persona) => {
          return (
            (!isFesSave() && persona.arcana[0] === arcana.index) ||
            (isFesSave() && persona.arcana[1] === arcana.index)
          );
        })
        .map((persona) => persona.index),
    });

    return groups;
  }, []);
}

function getResourceName(resource: { name: string | string[] }): string {
  if (!Array.isArray(resource.name)) {
    return resource.name;
  }

  if (resource.name[1] && isFesSave()) {
    return resource.name[1];
  }

  return resource.name[0];
}

export function getResourceNames(type: string): Resource {
  const names: Resource = {};

  let table: { index: number; name: string | string[]; fes?: boolean }[] = [];

  switch (type) {
    case "difficulties":
      table = difficultyList;
      break;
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
      const index = item.index + (type === "requests" ? 0x1 : 0x0);

      names[index] = getResourceName(item);
    }
  });

  if (type === "requests") {
    names[0xffff] = "-";
  } else if (type !== "difficulties") {
    names[0x0] = "-";
  }

  return names;
}

export function getSlotNames(): Resource {
  const saves = getCustomRegionSaves();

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

export function isJapanSave(): boolean {
  const $gameRegion = get(gameRegion);

  return [6, 7, 8].includes($gameRegion);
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
  updateInventoryNames(slotIndex);
  updatePersonaNames(slotIndex);
}

function updateCompendium(offset: number, index: number): void {
  const registered = getInt(offset, "bit", { bit: 0 });

  setInt(offset + 0x2, "uint16", registered ? index : 0x0);

  updatePersonaData(offset + 0x2);
}

function updateInventoryNames(slotIndex: number): void {
  const values1 = getInventoryNames("accessories", slotIndex);
  const values2 = getInventoryNames("bodies", slotIndex);
  const values3 = getInventoryNames("feets", slotIndex);
  const values4 = getInventoryNames("weapons", slotIndex);

  updateResources("inventoryAccessoryNames", values1);
  updateResources("inventoryBodyNames", values2);
  updateResources("inventoryFeeetNames", values3);
  updateResources("inventoryWeaponNames", values4);
}

function updatePersonaData(offset: number): void {
  const peronaIndex = getInt(offset, "uint16");
  const level = getInt(offset + 0x2, "uint8");

  if (peronaIndex !== 0x0 && level === 0x0) {
    setInt(offset - 0x2, "bit", 1, { bit: 0 }); // Joined
    setInt(offset + 0x2, "uint8", 1); // Level
  } else if (peronaIndex === 0x0) {
    for (let i = offset - 0x2; i < offset + 0x32; i += 0x4) {
      setInt(i, "uint32", 0x0);
    }
  }
}

function updatePersonaNames(slotIndex: number): void {
  const values = getPersonaNames("personas", slotIndex);

  updateResources("personaNames", values);
}

function updateSavePreviews(type: string, item: ItemInt | ItemString): void {
  const generalItem = getClosestItem("generalTab", item) as ItemTab;
  const spItem = getItem("savePreviews", generalItem.items) as ItemSection;

  const items = spItem.items as ItemInt[];

  let index = -1;
  let length = 0x0;

  if (item.dataType === "string") {
    length = item.length;
  } else {
    length = dataTypeToLength(item.dataType);
  }

  if (type === "difficulty") {
    const difficulty = getDifficulty(item.offset);

    setInt(items[3].offset, "uint8", difficulty);

    return;
  }

  switch (type) {
    case "firstName":
      index = 0;
      break;
    case "lastName":
      index = 1;
      break;
    case "cycle":
      index = 2;
      break;
    case "playtime":
      index = 4;
      break;
    case "date":
      index = 5;
      break;
    case "time":
      index = 6;
      break;
    case "level":
      index = 7;
      break;
  }

  copyBytes(item.offset, items[index].offset, length);
}
