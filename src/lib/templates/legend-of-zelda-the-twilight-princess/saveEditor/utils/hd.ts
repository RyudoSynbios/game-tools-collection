import { isInRange } from "$lib/utils/format";
import { applyShift } from "$lib/utils/parser";

import type {
  Item,
  ItemBoolean,
  ItemChecksum,
  ItemContainer,
  ItemInt,
  ItemTab,
} from "$lib/types";

const shifts = [
  { offset: 0x4048, shift: 0x2 },
  { offset: 0x4070, shift: -0x2 },
];

export function hdParseItemAdapter(item: Item): void {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      if (isInRange(flag.offset, 0x4238, 0x4838)) {
        flag.offset += 0x100;
      } else if (isInRange(flag.offset, 0x4838, 0x4938)) {
        flag.offset -= 0x600;
      }
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);

    if (isInRange(item.offset, 0x4238, 0x4838)) {
      item.offset += 0x100;
    } else if (isInRange(item.offset, 0x4838, 0x4938)) {
      item.offset -= 0x600;
    }
  }

  if ("id" in item && item.id === "slots") {
    const itemContainer = item as ItemContainer;

    itemContainer.enumeration = undefined;
    itemContainer.instanceType = "section";
    itemContainer.instances = 1;
  } else if ("id" in item && item.id === "checksum") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.offset += 0x36c;
    itemChecksum.control.offsetEnd += 0x36c;
  } else if ("id" in item && item.id === "stamps") {
    const itemTab = item as ItemTab;

    itemTab.hidden = false;
  } else if ("id" in item && item.id === "mode") {
    const itemInt = item as ItemInt;

    itemInt.hidden = false;
  } else if ("id" in item && item.id === "ghostLantern") {
    const itemBoolean = item as ItemBoolean;

    itemBoolean.hidden = false;
  } else if ("id" in item && item.id === "tearsOfLight") {
    const itemInt = item as ItemInt;

    itemInt.max = 12;
  }
}
