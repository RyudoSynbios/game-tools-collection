import type {
  Item,
  ItemBitflags,
  ItemContainer,
  ItemInt,
  ItemString,
  ItemTab,
} from "$lib/types";

export function answerParseItemAdapter(item: Item): void {
  if ("id" in item && item.id?.match(/journeyOnly/)) {
    const itemTab = item as ItemTab;

    itemTab.hidden = true;
  } else if ("id" in item && item.id?.match(/firstName|lastName/)) {
    const itemString = item as ItemString;

    itemString.hidden = true;
  } else if ("id" in item && item.id === "levelReached") {
    const itemInt = item as ItemInt;

    itemInt.hidden = true;
  } else if ("id" in item && item.id === "velvetRoom") {
    const itemBitflags = item as ItemBitflags;

    itemBitflags.flags[1].hidden = true;
    itemBitflags.flags[2].hidden = true;
  } else if ("id" in item && item.id === "party") {
    const itemContainer = item as ItemContainer;

    itemContainer.prependSubinstance![0].name = "Aigis";
  }
}
