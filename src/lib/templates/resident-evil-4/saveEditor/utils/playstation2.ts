import { getRegionSaves, getSlotShifts } from "$lib/utils/common/playstation2";

import type { Item, ItemChecksum, ItemContainer } from "$lib/types";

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
  }

  return [false, undefined];
}

export function playstation2ParseItemAdapter(item: Item): void {
  if ("id" in item && item.id === "checksumSlot-1") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.control.offsetEnd -= 0x1e0;
  } else if ("id" in item && item.id === "checksumSlot-2") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.offset -= 0x259c;
    itemChecksum.control.offsetEnd -= 0x259c;
  }
}
