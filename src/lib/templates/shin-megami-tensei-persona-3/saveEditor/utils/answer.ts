import type { Item, ItemContainer, ItemString, ItemTab } from "$lib/types";

export function answerParseItemAdapter(item: Item): void {
  if ("id" in item && item.id === "journeyOnly") {
    const itemTab = item as ItemTab;

    itemTab.hidden = true;
  } else if ("id" in item && item.id === "name") {
    const itemString = item as ItemString;

    itemString.hidden = true;
  } else if ("id" in item && item.id === "party") {
    const itemContainer = item as ItemContainer;

    itemContainer.prependSubinstance![0].name = "Aigis";
  }
}
