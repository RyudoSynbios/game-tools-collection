import { get } from "svelte/store";

import { dataView } from "$lib/stores";

import type {
  Item,
  ItemBitflags,
  ItemBoolean,
  ItemChecksum,
  ItemContainer,
  ItemInt,
  ItemString,
  ItemTab,
} from "$lib/types";

export function hdParseItemAdapter(item: Item): void {
  if ("id" in item && item.id === "checksumSystem") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.disabled = false;
  } else if ("id" in item && item.id === "slots") {
    const itemContainer = item as ItemContainer;

    itemContainer.length = 0xa94;
    itemContainer.disableSubinstanceIf = undefined;
  } else if ("id" in item && item.id === "checksum") {
    const itemChecksum = item as ItemChecksum;

    itemChecksum.offset += 0x324;
    itemChecksum.control.offsetEnd += 0x324;
  } else if ("id" in item && item.id === "name") {
    const itemString = item as ItemString;

    itemString.offset = 0x407c;
    itemString.length = 0x10;
    itemString.letterDataType = "uint16";
    itemString.letterBigEndian = true;
    itemString.regex = undefined;
    itemString.overrideShift = { parent: 1, shift: 0x12 };
  } else if ("id" in item && item.id === "mode") {
    const itemInt = item as ItemInt;

    itemInt.hidden = false;
  } else if ("id" in item && item.id?.match(/worldMapOg|seaChartsOg/)) {
    const itemTab = item as ItemTab;

    itemTab.hidden = true;
  } else if ("id" in item && item.id?.match(/worldMapHd|seaChartsHd/)) {
    const itemTab = item as ItemTab;

    itemTab.hidden = false;
  } else if ("id" in item && item.id === "sailOg") {
    const itemBoolean = item as ItemBoolean;

    itemBoolean.hidden = true;
  } else if ("id" in item && item.id === "sailHd") {
    const itemInt = item as ItemInt;

    itemInt.hidden = false;
  } else if ("id" in item && item.id === "tingleTuner") {
    const itemInt = item as ItemInt;

    itemInt.name = "Tingle Bottle";
  } else if ("id" in item && item.id === "forestWaterTimer") {
    const itemInt = item as ItemInt;

    itemInt.max = 29;
  } else if ("id" in item && item.id === "heartPiecesFlags") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags[35].separator = true;
    itemBitflags.flags[36].hidden = true;
    itemBitflags.flags[38].hidden = false;
  }
}

// Names are truncated depending on their length before the checksum is calculated
export function getHDChecksumData(): DataView {
  const $dataView = get(dataView);

  const data = new Uint8Array($dataView.buffer.slice(0x1fbc, 0x22fe));

  for (let i = 0x0; i < 0x3; i += 0x1) {
    const offset = 0x78 + i * 0x12;

    let length = 0x0;

    for (let j = 0x0; j < 0x10; j += 0x2) {
      if (data[offset + j + 0x1] === 0x0) {
        break;
      }

      length += 0x1;
    }

    length = Math.ceil(length / 0x2) * 0x2;

    for (let j = length; j < 0x10; j += 0x2) {
      data[offset + j] = 0x0;
      data[offset + j + 0x1] = 0x0;
    }
  }

  return new DataView(data.buffer);
}
