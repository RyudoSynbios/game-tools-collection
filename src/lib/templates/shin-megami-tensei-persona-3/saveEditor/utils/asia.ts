import { applyShift } from "$lib/utils/parser";

import type { Item, ItemChecksum, ItemString } from "$lib/types";

import { isJapanSave } from "../utils";

const shifts = [
  { offset: 0x22, shift: -0xa },
  { offset: 0x34, shift: -0xa },
  { offset: 0x52, shift: -0xa },
  { offset: 0x64, shift: -0xa },
];

export function asiaParseItemAdapter(item: Item): void {
  if (item.type === "bitflags") {
    item.flags.forEach((flag) => {
      flag.offset = applyShift(flag.offset, shifts);
    });
  } else if ("offset" in item) {
    item.offset = applyShift(item.offset, shifts);
  }

  if ("id" in item && item.id === "checksumSavePreview") {
    const ItemChecksum = item as ItemChecksum;

    ItemChecksum.control.offsetEnd -= 0x14;
  } else if ("id" in item && item.id === "checksum") {
    const ItemChecksum = item as ItemChecksum;

    ItemChecksum.control.offsetStart -= 0x14;
    ItemChecksum.control.offsetEnd -= 0x28;
  } else if ("id" in item && item.id?.match(/firstName|lastName/)) {
    const itemString = item as ItemString;

    itemString.length = 0x6;

    if (isJapanSave()) {
      itemString.letterDataType = "uint8";
      itemString.letterBigEndian = false;
      itemString.encoding = "windows31J";
      itemString.resource = undefined;
    }
  }
}
