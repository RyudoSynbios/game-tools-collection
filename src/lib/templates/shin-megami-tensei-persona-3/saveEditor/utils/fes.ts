import { applyShift } from "$lib/utils/parser";

import type {
  Item,
  ItemBitflags,
  ItemInt,
  ItemSection,
  ItemTabs,
} from "$lib/types";

const shifts = [{ offset: 0x639d, shift: 0xc }];

export function fesParseItemAdapter(item: Item): void {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id === "items") {
    const itemTabs = item as ItemTabs;

    itemTabs.items[4].hidden = false;
  } else if ("id" in item && item.id === "itemQuantity") {
    const itemInt = item as ItemInt;

    itemInt.hidden = false;
  } else if ("id" in item && item.id?.match(/keyItems|requests/)) {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags = itemBitflags.flags.map((flag) => ({
      ...flag,
      hidden: false,
    }));
  } else if ("id" in item && item.id === "socialLink") {
    const itemSection = item as ItemSection;

    itemSection.hidden = false;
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
