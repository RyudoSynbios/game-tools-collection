<script lang="ts">
  import Autocomplete from "$lib/components/Autocomplete.svelte";
  import Input from "$lib/components/Input.svelte";
  import Message from "$lib/components/Items/Message.svelte";
  import Select from "$lib/components/Select.svelte";
  import { dataView } from "$lib/stores";
  import { deleteTableEntry } from "$lib/utils/bytes";
  import { isInRange, isObjEmpty, objToArrayKeyValue } from "$lib/utils/format";
  import { getItem, getResource } from "$lib/utils/parser";

  import type {
    ItemInt,
    ObjectKeyValue,
    Resource,
    WithRequired,
  } from "$lib/types";

  import {
    convertPosition,
    getInventory,
    updateItemValue,
    type InventoryItem,
  } from "../utils";
  import { ATTACHE_CASE_SIZES } from "../utils/constants";
  import { itemList, itemsGroups, itemsOrder } from "../utils/resource";

  export let slotIndex: number;

  type InventoryACItem = WithRequired<
    InventoryItem,
    "name" | "type" | "size" | "position" | "rotation"
  >;

  let gridEl: HTMLDivElement;
  let isGridFocused = false;

  let offset = 0x0;
  let inventory: InventoryItem[] = [];
  let options: ObjectKeyValue<string>[] = [];

  let maxSize = ATTACHE_CASE_SIZES[0];
  let cellsErrors: Record<string, boolean> = {};
  let items: InventoryACItem[] = [];
  let selectedItem: InventoryACItem | undefined = undefined;
  let position: number[] = [];

  function getImgInfos(item: InventoryACItem) {
    const rotation = item.rotation % 2;

    let ammo: number | undefined = undefined;

    if ((item.type === 0x0 && item.maxTune) || item.type === 0x2) {
      ammo = item.quantity;
    }

    return {
      top: item.position[1] * 32,
      left: item.position[0] * 32,
      width: item.size[0] * 32,
      height: item.size[1] * 32,
      translateX: rotation * item.size[0] * 32,
      rotation,
      ammo,
    };
  }

  function checkErrors(item: InventoryACItem): void {
    let error = false;

    const { position, size } = item;

    if (
      position[0] + size[0] > maxSize[0] ||
      position[1] + size[1] > maxSize[1]
    ) {
      error = true;
    }

    for (let i = position[0]; i < position[0] + size[0]; i += 1) {
      for (let j = position[1]; j < position[1] + size[1]; j += 1) {
        if (getItemsByPosition(items, i, j).length > 1) {
          error = true;
        }
      }
    }

    if (error) {
      for (let i = position[0]; i < position[0] + size[0]; i += 1) {
        for (let j = position[1]; j < position[1] + size[1]; j += 1) {
          cellsErrors[`${i}-${j}`] = true;
        }
      }
    }
  }

  // prettier-ignore
  function getItemsByPosition(
    items: InventoryACItem[],
    column: number,
    row: number,
  ): InventoryACItem[] {
    return items.filter(
      (item) =>
        isInRange(column, item.position[0], item.position[0] + item.size[0] - 1) &&
        isInRange(row, item.position[1], item.position[1] + item.size[1] - 1),
    );
  }

  function handleCellClick(column: number, row: number): void {
    isGridFocused = true;

    selectedItem = getItemsByPosition(items, column, row)[0];

    if (selectedItem) {
      position[0] = selectedItem.position[0];
      position[1] = selectedItem.position[1];
    } else {
      position[0] = column;
      position[1] = row;
    }
  }

  function handleGridFocusOff(event: Event): void {
    if (!gridEl.contains(event.target as Element)) {
      isGridFocused = false;
    }
  }

  function handleItemChange(event: Event, type: string): void {
    const value = parseInt((event.target as HTMLInputElement).value);

    updateItem(type, value);
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (!isGridFocused || !selectedItem) {
      return;
    }

    if (
      ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].includes(event.key)
    ) {
      event.preventDefault();

      const itemPosition = [
        selectedItem.position[0] + 1,
        selectedItem.position[1] + 1,
      ];

      switch (event.key) {
        case "ArrowUp":
          updateItem("positionY", itemPosition[1] - 1);
          break;
        case "ArrowRight":
          updateItem("positionX", itemPosition[0] + 1);
          break;
        case "ArrowDown":
          updateItem("positionY", itemPosition[1] + 1);
          break;
        case "ArrowLeft":
          updateItem("positionX", itemPosition[0] - 1);
          break;
      }
    } else if (selectedItem && ["Backspace", "Delete"].includes(event.key)) {
      event.preventDefault();

      updateItem("item", 0xffff);
    }
  }

  // prettier-ignore
  function updateItem(type: string, value: number): void {
    // Add
    if (!selectedItem) {
      const item = itemList.find((item) => item.index === value);
      const index = inventory.findIndex((item) => item.itemIndex === 0xffff);

      const positionX = convertPosition("x", position[0], item!.size![0], "inventory");
      const positionY = convertPosition("y", position[1], item!.size![1], "inventory");

      updateItemValue(offset + index * 0xc, "item", value);
      updateItemValue(offset + index * 0xc, "positionX", positionX);
      updateItemValue(offset + index * 0xc, "positionY", positionY);
      updateItemValue(offset + index * 0xc, "displayed", 1);

      if (!item!.maxTune) {
        updateItemValue(offset + index * 0xc, "quantity", 1);
      }

      selectedItem = inventory[index] as InventoryACItem;

      return;
    }

    // Remove
    if (type === "item" && value === 0xffff) {
      deleteTableEntry(offset, selectedItem.index, 0x17f, 0xc, 0x0);
      updateItemValue(offset + 0x17e * 0xc, "item", 0xffff);

      selectedItem = undefined;
      return;
    }

    // If item or rotation changes, we recalculate the position
    if (["item", "rotation"].includes(type)) {
      const itemIndex = type === "item" ? value : selectedItem.itemIndex

      const item = itemList.find((item) => item.index === itemIndex);
      
      let size = item?.size || selectedItem.size;

      if (type === "rotation" && value % 2) {
        size = size.toReversed();
      }

      const positionX = convertPosition("x", position[0], size[0], "inventory");
      const positionY = convertPosition("y", position[1], size[1], "inventory");

      updateItemValue(offset + selectedItem.index * 0xc, "positionX", positionX);
      updateItemValue(offset + selectedItem.index * 0xc, "positionY", positionY);
    }

    if (type === "item") {
      const quantity = selectedItem.maxTune ? 0 : 1;

      updateItemValue(offset + selectedItem.index * 0xc, "quantity", quantity);
    } else if (type === "quantity" && selectedItem.type === 0x0) {
      type = "ammo";
    } else if (type === "positionX") {
      value = convertPosition("x", value - 1, selectedItem.size[0], "inventory");
    } else if (type === "positionY") {
      value = convertPosition("y", value - 1, selectedItem.size[1], "inventory");
    }

    updateItemValue(offset + selectedItem.index * 0xc, type, value);
  }

  $: {
    $dataView;

    const resource = getResource("items") as Resource;

    options = objToArrayKeyValue(resource, itemsOrder);

    const weaponItem = getItem(`equippedWeapon-${slotIndex}`) as ItemInt;

    offset = weaponItem.offset + 0x10;

    inventory = getInventory(offset, true);

    maxSize = ATTACHE_CASE_SIZES[0];
    cellsErrors = {};
    items = [];

    // Retrieve current attaché case size
    itemList
      .filter((item) => item.type === 0x5 && item.subtype === 0x0)
      .forEach((item, index) => {
        if (inventory.find((ivItem) => ivItem.itemIndex === item.index)) {
          maxSize = ATTACHE_CASE_SIZES[index];
        }
      });

    items = inventory.filter(
      (item) => item.displayed && item.position && item.size,
    ) as InventoryACItem[];

    items.forEach((item) => {
      checkErrors(item);

      // We update the properties of selectedItem
      if (position[0] === undefined || selectedItem?.index === item.index) {
        selectedItem = item;

        position[0] = selectedItem.position[0];
        position[1] = selectedItem.position[1];
      }
    });
  }
</script>

<svelte:window on:click={handleGridFocusOff} on:keydown={handleKeyDown} />

<!-- svelte-ignore a11y-click-events-have-key-events -->
<!-- svelte-ignore a11y-no-static-element-interactions -->
<!-- prettier-ignore -->
<div class="gtc-attachecase">
  <div class="gtc-attachecase-content">
    <div class="gtc-attachecase-items">
      {#each items as item}
        {@const { top, left, width, height, translateX, rotation, ammo } = getImgInfos(item)}
        <div style={`top: ${top}px; left: ${left}px; width: ${width}px; height: ${height}px;`}>
          <img
            src={`/img/games/resident-evil-4/assets/${item.itemIndex.toHex(3)}.png`}
            alt={item.name}
            style={`transform: translateX(${translateX}px) rotate(${rotation * 90}deg);`}
          />
          {#if ammo !== undefined}
            <span>{ammo}</span>
          {/if}
        </div>
      {/each}
    </div>
    <div class="gtc-attachecase-grid" bind:this={gridEl}>
      {#each [...Array(ATTACHE_CASE_SIZES[3][1]).keys()] as row}
        <div class="gtc-attachecase-row">
          {#each [...Array(ATTACHE_CASE_SIZES[3][0]).keys()] as column}
            {@const activeItems = getItemsByPosition(items, column, row)}
            {@const disabled = column >= maxSize[0] || row >= maxSize[1]}
            {@const itemSelected = selectedItem && activeItems.find(item => item.index === selectedItem?.index)}
            {@const selected = itemSelected || (position[0] === column && position[1] === row)}
            <div
              class="gtc-attachecase-cell"
              class:gtc-attachecase-cell-active={activeItems[0]}
              class:gtc-attachecase-cell-disabled={disabled}
              class:gtc-attachecase-cell-error={cellsErrors[`${column}-${row}`]}
              class:gtc-attachecase-cell-selected={selected}
              on:click={() => handleCellClick(column, row)}
            ></div>
          {/each}
        </div>
      {/each}
    </div>
    <div class="gtc-attachecase-form">
      {#if selectedItem}
        <div>
          <Autocomplete
            label="Item"
            value={selectedItem.itemIndex}
            {options}
            groups={itemsGroups}
            onChange={(event) => handleItemChange(event, "item")}
          />
          {#if (selectedItem.type === 0x0 && selectedItem.maxTune) || selectedItem.type === 0x2}
            <Input
              label="Ammo"
              type="number"
              value={selectedItem.quantity}
              min={0}
              max={999}
              onChange={(event) => handleItemChange(event, "quantity")}
            />
          {/if}
        </div>
        {#if selectedItem.maxTune}
          <div>
            <Input
              label="Firepower"
              type="number"
              value={selectedItem.tune?.[0] || 1}
              min={1}
              max={selectedItem.maxTune[0]}
              onChange={(event) => handleItemChange(event, "firepower")}
            />
            <Input
              label="Firing Speed"
              type="number"
              value={selectedItem.tune?.[1] || 1}
              min={1}
              max={selectedItem.maxTune[1]}
              onChange={(event) => handleItemChange(event, "firingSpeed")}
            />
          </div>
          <div>
            <Input
              label="Reload Speed"
              type="number"
              value={selectedItem.tune?.[2] || 1}
              min={1}
              max={selectedItem.maxTune[2]}
              onChange={(event) => handleItemChange(event, "reloadSpeed")}
            />
            <Input
              label="Capacity"
              type="number"
              value={selectedItem.tune?.[3] || 1}
              min={1}
              max={selectedItem.maxTune[3]}
              onChange={(event) => handleItemChange(event, "capacity")}
            />
          </div>
        {/if}
      {:else}
        <Autocomplete
          label="Item"
          value={0xffff}
          {options}
          groups={itemsGroups}
          disabled={position[0] >= maxSize[0] || position[1] >= maxSize[1]}
          onChange={(event) => handleItemChange(event, "item")}
        />
      {/if}
    </div>
  </div>
  <div class="gtc-attachecase-form">
    <div>
      <Input
        label="Position X"
        type="number"
        value={position[0] + 1}
        min={1}
        max={15}
        disabled={!selectedItem}
        onChange={(event) => handleItemChange(event, "positionX")}
      />
      <Input
        label="Position Y"
        type="number"
        value={position[1] + 1}
        min={1}
        max={8}
        disabled={!selectedItem}
        onChange={(event) => handleItemChange(event, "positionY")}
      />
      <Select
        label="Rotation"
        type="number"
        value={(selectedItem?.rotation || 0) % 2}
        options={[
          { key: "0", value: "No" },
          { key: "1", value: "Yes" },
        ]}
        disabled={!selectedItem}
        onChange={(event) => handleItemChange(event, "rotation")}
      />
    </div>
  </div>
</div>

{#if !isObjEmpty(cellsErrors)}
  <Message
    item={{
      type: "message",
      mode: "error",
      message: "One or more items are misplaced.",
    }}
  />
{/if}

<style lang="postcss">
  .gtc-attachecase {
    @apply mb-4 rounded bg-primary-700 p-2;

    & .gtc-attachecase-content {
      @apply relative flex flex-wrap;

      & .gtc-attachecase-items {
        @apply pointer-events-none absolute h-[256px] w-[480px] overflow-hidden;

        & div {
          @apply absolute;

          & img {
            @apply min-w-fit origin-top-left;
          }

          & span {
            @apply absolute bottom-[1px] right-[1px] bg-slate-900 px-0.5 text-xs text-slate-300;
          }
        }
      }

      & .gtc-attachecase-grid {
        @apply mb-4 mr-4;

        & .gtc-attachecase-row {
          @apply flex;

          & .gtc-attachecase-cell {
            @apply h-8 w-8 border-b border-r border-primary-300 bg-primary-800;

            &.gtc-attachecase-cell-active {
              @apply bg-green-900;

              &.gtc-attachecase-cell-selected {
                @apply bg-green-800;
              }
            }

            &.gtc-attachecase-cell-disabled {
              @apply bg-primary-400;

              &:not(.gtc-attachecase-cell-active) {
                &.gtc-attachecase-cell-selected {
                  @apply bg-gray-700;
                }
              }
            }

            &.gtc-attachecase-cell-error {
              @apply bg-red-900;

              &.gtc-attachecase-cell-selected {
                @apply bg-red-800;
              }
            }

            &.gtc-attachecase-cell-selected {
              @apply bg-sky-800;
            }
          }

          &:first-child .gtc-attachecase-cell {
            @apply border-t;
          }

          & .gtc-attachecase-cell:first-child {
            @apply border-l;
          }
        }
      }
    }

    & .gtc-attachecase-form {
      & div {
        @apply flex flex-wrap;
      }

      & :global(.gtc-input) {
        @apply mb-2;
      }
    }
  }
</style>
