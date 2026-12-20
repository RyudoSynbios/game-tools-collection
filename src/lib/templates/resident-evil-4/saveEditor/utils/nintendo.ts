import { get } from "svelte/store";

import { gamePlatform } from "$lib/stores";
import { byteswapOffset } from "$lib/utils/bytes";

import type { Item, ItemChecksum, ItemContainer, ItemInt } from "$lib/types";

export function nintendoParseContainerAdapter(
  item: ItemContainer,
  shifts: number[],
  index: number,
): [boolean, number[] | undefined] {
  const $gamePlatform = get(gamePlatform);

  if (item.id === "systems") {
    const shift = $gamePlatform === 1 ? 0x1e40 : 0x1e80;

    return [true, [...shifts, shift]];
  } else if (item.id === "slots") {
    const shift = $gamePlatform === 1 ? 0x2000 : 0x2040;

    return [true, [...shifts, shift]];
  }

  return [false, undefined];
}

export function nintendoParseItemAdapter(item: Item): void {
  if (item.type === "bitflags" && item.id === "byteswap") {
    item.flags.forEach((flag) => {
      flag.offset = byteswapOffset(flag.offset);
    });
  } else if ("dataType" in item && item.dataType === "bit") {
    item.offset = byteswapOffset(item.offset);
  } else if (
    "dataType" in item &&
    ["uint16", "uint32", "float32"].includes(item.dataType)
  ) {
    const itemInt = item as ItemInt;

    itemInt.bigEndian = true;
  }

  if ("id" in item && item.id === "checksumSystem") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.control.offsetStart -= 0x1e40;
  } else if ("id" in item && item.id === "checksumSlot-2") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.control.offsetStart -= 0x2000;
  }
}
