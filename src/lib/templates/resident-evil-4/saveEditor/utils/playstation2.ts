import { getRegionSaves, getSlotShifts } from "$lib/utils/common/playstation2";

import type { Item, ItemChecksum, ItemContainer, ItemInt } from "$lib/types";

import { hasSystem } from "../utils";

export function playstation2ParseContainerAdapter(
  item: ItemContainer,
  shifts: number[],
  index: number,
): [boolean, number[] | undefined] {
  if (item.id === "systems") {
    const saves = getRegionSaves();

    return getSlotShifts(saves.length - 1);
  } else if (item.id === "slots") {
    return getSlotShifts(index);
  } else if (item.id === "inventory") {
    return [true, [...shifts, -0x20c, index * item.length]];
  } else if (item.id === "statistics") {
    return [true, [...shifts, 0x108]];
  }

  return [false, undefined];
}

export function playstation2ParseItemAdapter(item: Item): void {
  if ("id" in item && item.id === "slots") {
    const itemContainer = item as ItemContainer;

    const saves = getRegionSaves();

    const count = Math.max(1, saves.length - (hasSystem() ? 1 : 0));

    itemContainer.instances = count;
  } else if ("id" in item && item.id === "checksumSlot-1") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.control.offsetEnd -= 0x1e0;
  } else if ("id" in item && item.id === "checksumSlot-2") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.offset -= 0x259c;
    itemChecksum.control.offsetEnd -= 0x259c;
  } else if ("id" in item && item.id?.match(/ps2Shift-/)) {
    const itemInt = item as ItemInt;

    const [shift] = item.id.splitInt();

    itemInt.offset -= shift;
  } else if ("id" in item && item.id === "difficulty") {
    const itemInt = item as ItemInt;

    itemInt.offset -= 0x33e6;
  } else if ("id" in item && item.id === "mapRelated") {
    const itemInt = item as ItemInt;

    itemInt.offset += 0xf0;
  } else if ("id" in item && item.id === "location") {
    const itemInt = item as ItemInt;

    itemInt.offset -= 0x38;
  } else if ("id" in item && item.id === "position-o") {
    const itemInt = item as ItemInt;

    itemInt.offset -= 0x10;
  } else if ("id" in item && item.id?.match(/position-/)) {
    const itemInt = item as ItemInt;

    itemInt.offset -= 0x14;
  }
}
