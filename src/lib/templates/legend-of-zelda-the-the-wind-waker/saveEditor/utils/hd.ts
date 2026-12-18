import type {
  Item,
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
  }
}
