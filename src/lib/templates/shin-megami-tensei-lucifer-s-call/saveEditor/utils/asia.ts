import { applyShift } from "$lib/utils/parser";

import type { Item, ItemContainer, ItemString } from "$lib/types";

import { isManiax } from "../utils";
import { COMPENDIUM_COUNT } from "./constants";

const shifts = [
  { offset: 0x0024, shift: -0x4 },
  { offset: 0x657c, shift: -0x2400 },
  { offset: 0x65a4, shift: -0x10 },
  { offset: 0x65c4, shift: -0x10 },
  { offset: 0x65e4, shift: -0x10 },
  { offset: 0x6604, shift: -0x10 },
  { offset: 0x6624, shift: -0x10 },
  { offset: 0x6658, shift: 0x4 },
];

export function asiaParseItemAdapter(item: Item): Item {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id?.match(/^name-/)) {
    const itemString = item as ItemString;

    const [, type] = item.id.split("-");

    if (type !== "nickname") {
      itemString.length = 0x10;
    }

    itemString.resource = "letters";

    return itemString;
  } else if ("id" in item && item.id?.match(/compendium-/) && !isManiax()) {
    const itemContainer = item as ItemContainer;

    itemContainer.instances = COMPENDIUM_COUNT[0];

    return itemContainer;
  }

  return item;
}
