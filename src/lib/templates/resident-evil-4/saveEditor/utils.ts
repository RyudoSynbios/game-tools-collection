import { get } from "svelte/store";

import { dataView, gamePlatform } from "$lib/stores";
import {
  deleteTableEntry,
  extractBigBinary,
  extractBinary,
  getInt,
  getString,
  injectBigBinary,
  injectBinary,
  setInt,
} from "$lib/utils/bytes";
import { formatChecksum } from "$lib/utils/checksum";
import {
  customGetRegions,
  getRegionSaves,
  isPlaystation2SaveFile,
  repackFile,
  resetState,
  unpackFile,
} from "$lib/utils/common/playstation2";
import { getClosestItem, getItem, updateResources } from "$lib/utils/parser";
import { checkValidator, getRegions } from "$lib/utils/validator";

import type {
  Item,
  ItemBitflag,
  ItemBitflagChecked,
  ItemBitflags,
  ItemChecksum,
  ItemContainer,
  ItemGroup,
  ItemInt,
  ItemTab,
  Resource,
} from "$lib/types";

import AttacheCase from "./components/AttacheCase.svelte";
import { WEAPON_TUNE_INDEXES } from "./utils/constants";
import {
  nintendoParseContainerAdapter,
  nintendoParseItemAdapter,
} from "./utils/nintendo";
import {
  playstation2ParseContainerAdapter,
  playstation2ParseItemAdapter,
} from "./utils/playstation2";
import { itemList, locationList } from "./utils/resource";

export function getComponent(
  component: string,
): typeof AttacheCase | undefined {
  switch (component) {
    case "AttacheCase":
      return AttacheCase;
  }
}

export function setGamePlatform(dataView: DataView, fileName: string): void {
  if (isPlaystation2SaveFile(dataView)) {
    gamePlatform.set(2);
  } else if (fileName.match(/^bh4_(system|data([0-9]+))$/)) {
    gamePlatform.set(1);
  } else {
    gamePlatform.set(0);
  }
}

export function beforeInitDataView(dataView: DataView): DataView {
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform === 2) {
    return unpackFile(dataView);
  }

  return dataView;
}

export function overrideGetRegions(dataView: DataView): string[] {
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform === 2) {
    return customGetRegions();
  }

  return getRegions(dataView);
}

export function onInitFailed(): void {
  resetState();
}

export function overrideParseItem(item: Item): Item | ItemTab {
  const $gamePlatform = get(gamePlatform);

  if ("id" in item && item.id === "slots" && hasSystem()) {
    const itemContainer = item as ItemContainer;

    itemContainer.prependSubinstance![0].disabled = false;
  } else if ("id" in item && item.id === "checksumSystem" && hasSystem()) {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.disabled = false;
  } else if ("id" in item && item.id?.match(/checksumSlot-/) && hasSlot()) {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.disabled = false;
  } else if ("id" in item && item.id === "gamecubeOnly") {
    const itemInt = item as ItemInt;

    itemInt.hidden = $gamePlatform !== 0;
  } else if ("id" in item && item.id?.match(/gamecubeExclude/)) {
    const itemInt = item as ItemInt;

    itemInt.hidden = $gamePlatform === 0;
  } else if (
    "id" in item &&
    item.id?.match(/unlockables-/) &&
    $gamePlatform !== 0
  ) {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags[1].hidden = false;
    itemBitflags.flags[2].separator = false;
    itemBitflags.flags[3].hidden = false;
    itemBitflags.flags[5].hidden = false;
    itemBitflags.flags[7].hidden = false;
  }

  if ($gamePlatform === 2) {
    playstation2ParseItemAdapter(item);
  } else {
    nintendoParseItemAdapter(item);
  }

  return item;
}

export function overrideParseContainerItemsShifts(
  item: ItemContainer,
  shifts: number[],
  index: number,
): [boolean, number[] | undefined] {
  const $gamePlatform = get(gamePlatform);

  if (item.id === "systems" && !hasSystem()) {
    return [true, [-1]];
  } else if (item.id === "slots" && !hasSlot()) {
    return [true, [-1]];
  }

  if ($gamePlatform === 2) {
    return playstation2ParseContainerAdapter(item, shifts, index);
  }

  return nintendoParseContainerAdapter(item, shifts, index);
}

export function onReady(): void {
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform !== 0) {
    updateResources("costumeSets", {
      0x0: "Normal",
      0x1: "Special 1",
      0x2: "Special 2",
    });
  }
}

export function overrideItem(item: Item): Item {
  if ("id" in item && item.id?.match(/chapter-/)) {
    const itemInt = item as ItemInt;

    itemInt.resource = isSeparateWays(item)
      ? "separateWaysChapters"
      : "chapters";

    return itemInt;
  } else if (
    "id" in item &&
    item.id?.match(/separateWaysExcluded|difficulty/)
  ) {
    const itemInt = item as ItemGroup | ItemInt;

    itemInt.hidden = isSeparateWays(item);

    return itemInt;
  } else if ("id" in item && item.id?.match(/separateWaysOnly/)) {
    const itemInt = item as ItemInt;

    itemInt.hidden = !isSeparateWays(item);

    return itemInt;
  } else if ("id" in item && item.id === "item-bitflags-main") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.hidden = isSeparateWays(item);

    return itemBitflags;
  } else if ("id" in item && item.id === "item-bitflags-separateWays") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.hidden = !isSeparateWays(item);

    return itemBitflags;
  }

  return item;
}

export function overrideGetInt(
  item: Item,
): [boolean, number | ItemBitflagChecked[] | undefined] {
  if ("id" in item && item.id === "mercenariesRank") {
    const itemInt = item as ItemInt;

    const { bitStart, bitLength } = itemInt.binary!;

    const low = getInt(itemInt.offset + 0x4, "uint32", {
      bigEndian: itemInt.bigEndian,
    });
    const high = getInt(itemInt.offset, "uint32", {
      bigEndian: itemInt.bigEndian,
    });

    const rank = extractBigBinary(low, high, bitStart, bitLength);

    return [true, rank];
  } else if ("id" in item && item.id?.match(/chapter-/)) {
    const generalItem = getClosestItem("generalTab", item) as ItemTab;
    const typeItem = getItem(/saveType-/, generalItem.items) as ItemInt;

    const saveType = getInt(typeItem.offset, "uint8");

    const clearedChapter = isSeparateWays(item) ? 0x19 : 0x13;

    if (saveType === 0x3) {
      return [true, clearedChapter];
    }
  } else if ("id" in item && item.id?.match(/location/)) {
    const itemInt = item as ItemInt;

    let index = getInt(itemInt.offset, "uint16", {
      bigEndian: itemInt.bigEndian,
    });

    const positionZItem = getClosestItem("position-z", item) as ItemInt;

    const positionZ = getInt(positionZItem.offset, "float32", {
      bigEndian: itemInt.bigEndian,
    });

    if ((index === 0x10f || index === 0x214) && positionZ < 0) {
      index |= 0x1000;
    }

    // If cleared game, display the previous location
    if (index === 0x333) {
      index = 0x331;
    } else if (index === 0x051e) {
      index = 0x051c;
    }

    return [true, index];
  } else if ("id" in item && item.id?.match(/item-bitflags/)) {
    const itemBitflags = item as ItemBitflags;

    const inventory = getInventory(itemBitflags.flags[0].offset);

    const flags = itemBitflags.flags.map((flag) => {
      const item = inventory.find((item) => item.itemIndex === flag.bit);

      return {
        ...flag,
        checked: Boolean(item),
      };
    });

    return [true, flags];
  } else if ("id" in item && item.id?.match(/item-quantity-/)) {
    const itemInt = item as ItemInt;

    const [itemIndex] = item.id.splitInt();

    const inventory = getInventory(itemInt.offset);

    const itemV = inventory.find((item) => item.itemIndex === itemIndex);

    return [true, itemV?.quantity || 0];
  } else if ("id" in item && item.id === "hitPercentage") {
    const itemInt = item as ItemInt;

    let percent = 0;

    const hitsLanded = getInt(itemInt.offset, "uint32", {
      bigEndian: itemInt.bigEndian,
    });
    const total = getInt(itemInt.offset + 0x8, "uint32", {
      bigEndian: itemInt.bigEndian,
    });

    if (total > 0x0 && hitsLanded <= total) {
      percent = Math.round((hitsLanded / total) * 100);
    }

    return [true, percent];
  }

  return [false, undefined];
}

export function overrideSetInt(
  item: Item,
  value: string,
  flag: ItemBitflag,
): boolean {
  if ("id" in item && item.id === "mercenariesRank") {
    const itemInt = item as ItemInt;

    const rank = parseInt(value);

    const { bitStart, bitLength } = itemInt.binary!;

    const low = getInt(itemInt.offset + 0x4, "uint32", {
      bigEndian: itemInt.bigEndian,
    });
    const high = getInt(itemInt.offset, "uint32", {
      bigEndian: itemInt.bigEndian,
    });

    const bigint = injectBigBinary(low, high, rank, bitStart, bitLength);

    setInt(itemInt.offset + 0x4, "uint32", bigint.low, {
      bigEndian: itemInt.bigEndian,
    });
    setInt(itemInt.offset, "uint32", bigint.high, {
      bigEndian: itemInt.bigEndian,
    });

    return true;
  } else if ("id" in item && item.id?.match(/location/)) {
    const itemInt = item as ItemInt;

    const index = parseInt(value);

    const location = locationList.find((location) => location.index === index);

    // prettier-ignore
    if (location) {
      const positionXItem = getClosestItem("position-x", item) as ItemInt;
      const positionOItem = getClosestItem("position-o", item) as ItemInt;
      const mapItem = getClosestItem("mapRelated", item) as ItemInt;

      setInt(itemInt.offset, "uint16", index & 0xfff, { bigEndian: itemInt.bigEndian });
      setInt(positionXItem.offset, "float32", location.coordinates[0], { bigEndian: itemInt.bigEndian });
      setInt(positionXItem.offset + 0x4, "float32", location.coordinates[1], { bigEndian: itemInt.bigEndian });
      setInt(positionXItem.offset + 0x8, "float32", location.coordinates[2], { bigEndian: itemInt.bigEndian });
      setInt(positionOItem.offset, "float32", location.orientation, { bigEndian: itemInt.bigEndian });

      if (isSeparateWays(item)) {
        return true;
      }

      // Map
      switch (location.area) {
        case 0x0:
          setInt(mapItem.offset, "bit", 0, { bit: 0 });
          setInt(mapItem.offset, "bit", 0, { bit: 6 });
          setInt(mapItem.offset, "bit", 0, { bit: 7 });
          break;
        case 0x1:
          setInt(mapItem.offset, "bit", 0, { bit: 0 });
          setInt(mapItem.offset, "bit", 1, { bit: 6 });
          setInt(mapItem.offset, "bit", 1, { bit: 7 });
          break;
        case 0x2:
          setInt(mapItem.offset, "bit", 1, { bit: 0 });
          setInt(mapItem.offset, "bit", 1, { bit: 6 });
          setInt(mapItem.offset, "bit", 1, { bit: 7 });
          break;
      }
    }

    return true;
  } else if ("id" in item && item.id?.match(/item-bitflags/)) {
    const itemBitflags = item as ItemBitflags;

    const index = itemBitflags.flags.findIndex((item) => item.bit === flag.bit);

    updateInventory(flag.offset, flag.bit, "quantity", value ? 1 : 0);

    if (value) {
      updateInventory(flag.offset, flag.bit, "order", index + 1);
    }

    return true;
  } else if ("id" in item && item.id?.match(/item-quantity-/)) {
    const itemInt = item as ItemInt;

    const [itemIndex] = item.id.splitInt();

    const quantity = parseInt(value);

    updateInventory(itemInt.offset, itemIndex, "quantity", quantity);

    return true;
  }

  return false;
}

export function afterSetInt(item: Item): void {
  if ("id" in item && item.id === "mercenariesHighScore") {
    const itemInt = item as ItemInt;

    const highScore = getInt(itemInt.offset, "uint32", {
      bigEndian: itemInt.bigEndian,
      binary: itemInt.binary,
    });

    setInt(itemInt.offset, "uint32", highScore ? 0x1 : 0x0, {
      bigEndian: itemInt.bigEndian,
      binary: { bitStart: 28, bitLength: 4 },
    });
  } else if ("id" in item && item.id?.match(/chapter-/)) {
    const itemInt = item as ItemInt;

    const generalItem = getClosestItem("generalTab", item) as ItemTab;
    const typeItem = getItem(/saveType-/, generalItem.items) as ItemInt;
    const typePItem = getItem(/saveTypePreview-/, generalItem.items) as ItemInt;

    const chapter = getInt(itemInt.offset, "uint8");

    let saveType = 0x1;

    if ([0x13, 0x19].includes(chapter)) {
      saveType = 0x3;
    }

    setInt(typeItem.offset, "uint8", saveType);
    setInt(typePItem.offset, "uint8", saveType);
  }
}

const dataArray = [
  0x00000000, 0x04c11db7, 0x09823b6e, 0x0d4326d9, 0x130476dc, 0x17c56b6b,
  0x1a864db2, 0x1e475005, 0x2608edb8, 0x22c9f00f, 0x2f8ad6d6, 0x2b4bcb61,
  0x350c9b64, 0x31cd86d3, 0x3c8ea00a, 0x384fbdbd, 0x4c11db70, 0x48d0c6c7,
  0x4593e01e, 0x4152fda9, 0x5f15adac, 0x5bd4b01b, 0x569796c2, 0x52568b75,
  0x6a1936c8, 0x6ed82b7f, 0x639b0da6, 0x675a1011, 0x791d4014, 0x7ddc5da3,
  0x709f7b7a, 0x745e66cd, 0x9823b6e0, 0x9ce2ab57, 0x91a18d8e, 0x95609039,
  0x8b27c03c, 0x8fe6dd8b, 0x82a5fb52, 0x8664e6e5, 0xbe2b5b58, 0xbaea46ef,
  0xb7a96036, 0xb3687d81, 0xad2f2d84, 0xa9ee3033, 0xa4ad16ea, 0xa06c0b5d,
  0xd4326d90, 0xd0f37027, 0xddb056fe, 0xd9714b49, 0xc7361b4c, 0xc3f706fb,
  0xceb42022, 0xca753d95, 0xf23a8028, 0xf6fb9d9f, 0xfbb8bb46, 0xff79a6f1,
  0xe13ef6f4, 0xe5ffeb43, 0xe8bccd9a, 0xec7dd02d, 0x34867077, 0x30476dc0,
  0x3d044b19, 0x39c556ae, 0x278206ab, 0x23431b1c, 0x2e003dc5, 0x2ac12072,
  0x128e9dcf, 0x164f8078, 0x1b0ca6a1, 0x1fcdbb16, 0x018aeb13, 0x054bf6a4,
  0x0808d07d, 0x0cc9cdca, 0x7897ab07, 0x7c56b6b0, 0x71159069, 0x75d48dde,
  0x6b93dddb, 0x6f52c06c, 0x6211e6b5, 0x66d0fb02, 0x5e9f46bf, 0x5a5e5b08,
  0x571d7dd1, 0x53dc6066, 0x4d9b3063, 0x495a2dd4, 0x44190b0d, 0x40d816ba,
  0xaca5c697, 0xa864db20, 0xa527fdf9, 0xa1e6e04e, 0xbfa1b04b, 0xbb60adfc,
  0xb6238b25, 0xb2e29692, 0x8aad2b2f, 0x8e6c3698, 0x832f1041, 0x87ee0df6,
  0x99a95df3, 0x9d684044, 0x902b669d, 0x94ea7b2a, 0xe0b41de7, 0xe4750050,
  0xe9362689, 0xedf73b3e, 0xf3b06b3b, 0xf771768c, 0xfa325055, 0xfef34de2,
  0xc6bcf05f, 0xc27dede8, 0xcf3ecb31, 0xcbffd686, 0xd5b88683, 0xd1799b34,
  0xdc3abded, 0xd8fba05a, 0x690ce0ee, 0x6dcdfd59, 0x608edb80, 0x644fc637,
  0x7a089632, 0x7ec98b85, 0x738aad5c, 0x774bb0eb, 0x4f040d56, 0x4bc510e1,
  0x46863638, 0x42472b8f, 0x5c007b8a, 0x58c1663d, 0x558240e4, 0x51435d53,
  0x251d3b9e, 0x21dc2629, 0x2c9f00f0, 0x285e1d47, 0x36194d42, 0x32d850f5,
  0x3f9b762c, 0x3b5a6b9b, 0x0315d626, 0x07d4cb91, 0x0a97ed48, 0x0e56f0ff,
  0x1011a0fa, 0x14d0bd4d, 0x19939b94, 0x1d528623, 0xf12f560e, 0xf5ee4bb9,
  0xf8ad6d60, 0xfc6c70d7, 0xe22b20d2, 0xe6ea3d65, 0xeba91bbc, 0xef68060b,
  0xd727bbb6, 0xd3e6a601, 0xdea580d8, 0xda649d6f, 0xc423cd6a, 0xc0e2d0dd,
  0xcda1f604, 0xc960ebb3, 0xbd3e8d7e, 0xb9ff90c9, 0xb4bcb610, 0xb07daba7,
  0xae3afba2, 0xaafbe615, 0xa7b8c0cc, 0xa379dd7b, 0x9b3660c6, 0x9ff77d71,
  0x92b45ba8, 0x9675461f, 0x8832161a, 0x8cf30bad, 0x81b02d74, 0x857130c3,
  0x5d8a9099, 0x594b8d2e, 0x5408abf7, 0x50c9b640, 0x4e8ee645, 0x4a4ffbf2,
  0x470cdd2b, 0x43cdc09c, 0x7b827d21, 0x7f436096, 0x7200464f, 0x76c15bf8,
  0x68860bfd, 0x6c47164a, 0x61043093, 0x65c52d24, 0x119b4be9, 0x155a565e,
  0x18197087, 0x1cd86d30, 0x029f3d35, 0x065e2082, 0x0b1d065b, 0x0fdc1bec,
  0x3793a651, 0x3352bbe6, 0x3e119d3f, 0x3ad08088, 0x2497d08d, 0x2056cd3a,
  0x2d15ebe3, 0x29d4f654, 0xc5a92679, 0xc1683bce, 0xcc2b1d17, 0xc8ea00a0,
  0xd6ad50a5, 0xd26c4d12, 0xdf2f6bcb, 0xdbee767c, 0xe3a1cbc1, 0xe760d676,
  0xea23f0af, 0xeee2ed18, 0xf0a5bd1d, 0xf464a0aa, 0xf9278673, 0xfde69bc4,
  0x89b8fd09, 0x8d79e0be, 0x803ac667, 0x84fbdbd0, 0x9abc8bd5, 0x9e7d9662,
  0x933eb0bb, 0x97ffad0c, 0xafb010b1, 0xab710d06, 0xa6322bdf, 0xa2f33668,
  0xbcb4666d, 0xb8757bda, 0xb5365d03, 0xb1f740b4,
];

export function generateChecksum(item: ItemChecksum): number {
  let checksum = 0x0;

  for (let i = item.control.offsetStart; i < item.control.offsetEnd; i += 0x1) {
    const index = (getInt(i, "uint8") ^ (checksum >> 0x18)) & 0xff;

    checksum = (checksum << 0x8) ^ dataArray[index];
  }

  return formatChecksum(checksum, item.dataType);
}

export function beforeSaving(): ArrayBufferLike {
  const $dataView = get(dataView);
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform === 2) {
    return repackFile();
  }

  return $dataView.buffer;
}

export function onReset(): void {
  resetState();
}

export function getItemNames(slotIndex: number): Resource {
  const $gamePlatform = get(gamePlatform);

  if (typeof slotIndex === "string") {
    return {};
  }

  const names: Resource = {};

  const weaponItem = getItem(`equippedWeapon-${slotIndex}`) as ItemInt;

  const index = isSeparateWays(weaponItem) ? 1 : 0;

  itemList
    .filter((item) => item.type <= 0x4)
    .forEach((item) => {
      if (
        ($gamePlatform !== 0 && item.characters![index] === "/") ||
        item.characters![index] === "x"
      ) {
        names[item.index] = item.name;
      }
    });

  names[0xffff] = "-";

  return names;
}

export function getSlotNames(): Resource {
  const $gamePlatform = get(gamePlatform);

  const names: Resource = { 0x0: "No Slot" };

  if (!hasSlot()) {
    return names;
  }

  if ($gamePlatform === 2) {
    const saves = getRegionSaves();

    const names = saves.reduce((names: Resource, save, index) => {
      if (save.file.name.match(/SYS$/)) {
        return names;
      }

      const [, slotIndex] = save.file.name.split("DATA");

      names[index] = `Slot ${parseInt(slotIndex)}`;

      return names;
    }, {});

    return names;
  }

  const validator = [
    0x62, 0x69, 0x6f, 0x68, 0x61, 0x7a, 0x61, 0x72, 0x64, 0x34,
  ]; // "biohazard4"

  let offset = 0x0;

  if ($gamePlatform === 1) {
    offset = checkValidator(validator, 0x0) ? 0xf : 0x25;
  } else {
    offset = checkValidator(validator, 0x40) ? 0x4f : 0x65;
  }

  const slotIndex = parseInt(getString(offset, 0x2, "uint8"));

  names[0x0] = `Slot ${slotIndex}`;

  return names;
}

export function convertPosition(
  axis: "x" | "y",
  position: number,
  size: number,
  to: "grid" | "inventory",
): number {
  if (to === "grid") {
    return (position - (size - 1)) / 2;
  }

  position = Math.max(0, Math.min(position, axis === "x" ? 14 : 7));

  return position * 2 + (size - 1);
}

export interface InventoryItem {
  index: number;
  itemIndex: number;
  quantity: number;
  displayed: boolean;
  name?: string;
  type?: number;
  size?: number[];
  tune?: number[];
  maxTune?: number[];
  position?: number[];
  rotation?: number;
}

export function getInventory(
  offset: number,
  detailed = false,
): InventoryItem[] {
  const $gamePlatform = get(gamePlatform);

  const inventory: InventoryItem[] = [];

  const bigEndian = $gamePlatform < 2;

  for (let i = 0x0; i < 0x17f; i += 0x1) {
    const itemIndex = getInt(offset + i * 0xc, "uint16", { bigEndian });
    const quantity = getInt(offset + 0x2 + i * 0xc, "uint16", { bigEndian });
    const displayed = getInt(offset + 0xb + i * 0xc, "uint8") === 0x1;

    let item: InventoryItem = { index: i, itemIndex, quantity, displayed };

    if (!detailed) {
      inventory.push(item);
      continue;
    }

    const itemDetails = itemList.find((item) => item.index === itemIndex);

    if (!item.displayed || !itemDetails) {
      inventory.push(item);
      continue;
    }

    let positionX = getInt(offset + 0x8 + i * 0xc, "uint8");
    let positionY = getInt(offset + 0x9 + i * 0xc, "uint8");
    const rotation = getInt(offset + 0xa + i * 0xc, "uint8");

    let size = itemDetails.size!;

    if (rotation % 2) {
      size = size.toReversed();
    }

    positionX = convertPosition("x", positionX, size[0], "grid");
    positionY = convertPosition("y", positionY, size[1], "grid");

    item.name = itemDetails.name;
    item.type = itemDetails.type;
    item.size = size;
    item.position = [positionX, positionY];
    item.rotation = rotation;

    if (!itemDetails.maxTune) {
      inventory.push(item);
      continue;
    }

    const tuneIndexes = WEAPON_TUNE_INDEXES[bigEndian ? 0 : 1];

    const tune = getInt(offset + 0x2 + i * 0xc, "uint16");
    let ammo = getInt(offset + 0x4 + i * 0xc, "uint16", { bigEndian });

    if ($gamePlatform === 2) {
      ammo = extractBinary(ammo, 3, 12);
    }

    const firingSpeed = extractBinary(tune, tuneIndexes[0], 4) + 1;
    const firepower = extractBinary(tune, tuneIndexes[1], 4) + 1;
    const capacity = extractBinary(tune, tuneIndexes[2], 4) + 1;
    const reloadSpeed = extractBinary(tune, tuneIndexes[3], 4) + 1;

    inventory.push({
      ...item,
      quantity: ammo,
      tune: [firepower, firingSpeed, reloadSpeed, capacity],
      maxTune: itemDetails.maxTune,
    });
  }

  return inventory;
}

export function updateInventory(
  offset: number,
  itemIndex: number,
  type: string,
  value: number,
  index?: number,
): void {
  const inventory = getInventory(offset);

  if (index === undefined) {
    index = inventory.findIndex((item) => item.itemIndex === itemIndex);
  }

  if (value && index !== -1) {
    updateItemValue(offset + index * 0xc, type, value);
  } else if (value) {
    const index = inventory.findIndex((item) => item.itemIndex === 0xffff);

    if (index !== -1) {
      updateItemValue(offset + index * 0xc, "item", itemIndex);
      updateItemValue(offset + index * 0xc, type, value);
    }
  } else if (index !== -1) {
    deleteTableEntry(offset, index, 0x17f, 0xc, 0x0);
    updateItemValue(offset + 0x17e * 0xc, "item", 0xffff);
  }
}

export function updateItemValue(
  offset: number,
  type: string,
  value: number,
): void {
  const $gamePlatform = get(gamePlatform);

  const bigEndian = $gamePlatform < 2;

  const tuneIndexes = WEAPON_TUNE_INDEXES[bigEndian ? 0 : 1];

  const tune = getInt(offset + 0x2, "uint16");
  const ammo = getInt(offset + 0x4, "uint16");

  switch (type) {
    case "item":
      setInt(offset, "uint16", value, { bigEndian });
      break;
    case "quantity":
      setInt(offset + 0x2, "uint16", value, { bigEndian });
      break;
    case "firingSpeed":
      value = injectBinary(tune, value - 1, "uint16", tuneIndexes[0], 4);
      setInt(offset + 0x2, "uint16", value);
      break;
    case "firepower":
      value = injectBinary(tune, value - 1, "uint16", tuneIndexes[1], 4);
      setInt(offset + 0x2, "uint16", value);
      break;
    case "capacity":
      value = injectBinary(tune, value - 1, "uint16", tuneIndexes[2], 4);
      setInt(offset + 0x2, "uint16", value);
      break;
    case "reloadSpeed":
      value = injectBinary(tune, value - 1, "uint16", tuneIndexes[3], 4);
      setInt(offset + 0x2, "uint16", value);
      break;
    case "ammo":
      if ($gamePlatform === 2) {
        value = injectBinary(ammo, value, "uint16", 3, 12);
      }
      setInt(offset + 0x4, "uint16", value, { bigEndian });
      break;
    case "order":
      setInt(offset + 0x4, "uint16", value, { bigEndian });
      break;
    case "positionX":
      setInt(offset + 0x8, "uint8", value);
      break;
    case "positionY":
      setInt(offset + 0x9, "uint8", value);
      break;
    case "rotation":
      setInt(offset + 0xa, "uint8", value);
      break;
    case "displayed":
      setInt(offset + 0xb, "uint8", value);
      break;
  }
}

function hasSlot(): boolean {
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform === 2) {
    const saves = getRegionSaves();

    return saves.findIndex((save) => save.file.name.match(/DATA/)) !== -1;
  } else if ($gamePlatform === 1) {
    return (
      getString(0x20, 0x4, "uint8").toLowerCase() === "file" ||
      getString(0xb, 0x4, "uint8").toLowerCase() === "file"
    );
  }

  return (
    getString(0x60, 0x4, "uint8").toLowerCase() === "file" ||
    getString(0x4b, 0x4, "uint8").toLowerCase() === "file"
  );
}

export function hasSystem(): boolean {
  const $gamePlatform = get(gamePlatform);

  if ($gamePlatform === 2) {
    const saves = getRegionSaves();

    return saves.findIndex((save) => save.file.name.match(/SYS$/)) !== -1;
  } else if ($gamePlatform === 1) {
    return (
      getString(0x20, 0x6, "uint8").toLowerCase() === "system" ||
      getString(0xb, 0x8, "uint8", { encoding: "windows31J" }) === "システム"
    );
  }

  return (
    getString(0x60, 0x6, "uint8").toLowerCase() === "system" ||
    getString(0x4b, 0x8, "uint8", { encoding: "windows31J" }) === "システム"
  );
}

function isSeparateWays(item: Item): boolean {
  const generalItem = getClosestItem("generalTab", item) as ItemTab;
  const chapterItem = getItem(/chapter-/, generalItem.items) as ItemInt;

  return getInt(chapterItem.offset, "uint8") >= 0x14;
}

export function onSlotChange(slotIndex: number): void {
  if (slotIndex === 0) {
    return;
  }

  slotIndex -= 1;

  updateItemNames(slotIndex);
}

export function updateItemNames(slotIndex: number): void {
  const values = getItemNames(slotIndex);

  updateResources("items", values);
}
