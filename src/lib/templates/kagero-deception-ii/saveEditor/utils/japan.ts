import { applyShift } from "$lib/utils/parser";

import type { Item, ItemString } from "$lib/types";

const shifts = [
  { offset: 0x00d, shift: -0x3 },
  { offset: 0x631, shift: -0x38 },
  { offset: 0x6fe, shift: -0x4 },
  { offset: 0x80d, shift: -0xc },
  { offset: 0x86d, shift: -0xc },
  { offset: 0x8cd, shift: -0xc },
  { offset: 0x92d, shift: -0xc },
  { offset: 0x98d, shift: -0xc },
  { offset: 0x9ed, shift: -0xc },
  { offset: 0xa4d, shift: -0xc },
  { offset: 0xaad, shift: -0xc },
  { offset: 0xb6d, shift: -0x18 },
];

export function japanParseItemAdapter(item: Item): Item {
  if (item.type === "checksum") {
    return item;
  }

  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id?.match(/name/)) {
    const itemString = item as ItemString;

    itemString.length = 0x8;
    itemString.fallback = 0x0;

    return itemString;
  }

  return item;
}
