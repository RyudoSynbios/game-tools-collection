import { applyShift } from "$lib/utils/parser";

import type { Item, ItemBitflags } from "$lib/types";

const shifts = [{ offset: 0x639d, shift: 0xc }];

export function fesParseItemAdapter(item: Item): void {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id === "requests") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags = itemBitflags.flags.map((flag) => ({
      ...flag,
      hidden: false,
    }));
  } else if ("id" in item && item.id === "dictionary") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags = itemBitflags.flags.map((flag, index) => {
      let label = flag.label;

      if (index === 31) {
        label = "The Kirijo Family";
      } else if (index === 46) {
        label = "Strega (5)";
      }

      return {
        ...flag,
        label,
        hidden: false,
      };
    });
  }
}
