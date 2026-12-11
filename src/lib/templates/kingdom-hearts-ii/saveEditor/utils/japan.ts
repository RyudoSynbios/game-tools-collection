import { applyShift } from "$lib/utils/parser";

import type { Item, ItemChecksum, ItemContainer } from "$lib/types";

const shifts = [
  { offset: 0x22c4, shift: 0x9c },
  { offset: 0x3000, shift: 0x100 },
  { offset: 0x324c, shift: 0x104 },
  { offset: 0x370c, shift: 0x1c },
  { offset: 0x3714, shift: 0x20 },
  { offset: 0x3728, shift: 0x20 },
  { offset: 0x38f0, shift: 0x20 },
  { offset: 0x3a1c, shift: 0x34 },
];

export function japanParseItemAdapter(item: Item): Item {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id === "checksum") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.control.offsetEnd += 0x350;

    return itemChecksum;
  } else if ("id" in item && item.id === "party") {
    const itemContainer = item as ItemContainer;

    itemContainer.length = 0x100;

    return itemContainer;
  }

  return item;
}
