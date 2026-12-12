import { sha1 } from "js-sha1";
import { get } from "svelte/store";

import { dataView, dataViewAlt, gameMetas } from "$lib/stores";
import { getInt, getString, intToArray, setInt } from "$lib/utils/bytes";
import { formatChecksum } from "$lib/utils/checksum";
import { cloneDataView, mergeUint8Arrays } from "$lib/utils/format";
import { getItem, updateResources } from "$lib/utils/parser";
import { getRegions } from "$lib/utils/validator";

import type { ItemChecksum, ItemString, Resource } from "$lib/types";

import { decrypt, encrypt, extractSaveData } from "./utils/crypto";

export function overrideGetRegions(dataView: DataView): string[] {
  const regions = getRegions(dataView);

  if (regions.length === 0) {
    return [];
  }

  const isValid = [...Array(3).keys()].some((index) => {
    const check1 = getInt(0x6040 + index * 0x1e000, "uint32", {}, dataView);
    const check2 = getInt(0x604c + index * 0x1e000, "uint32", {}, dataView);

    return check1 === 0x101 && check2 !== 0xfffe;
  });

  if (isValid) {
    return regions;
  }

  return [];
}

export function initShifts(): number[] {
  const $gameMetas = get(gameMetas);

  let offset = 0x0;
  let bestSaveCount = 0;

  for (let i = 0x6040; i < 0x60040; i += 0x1e000) {
    const saveCount = getInt(0x4 + i, "uint32", { bigEndian: true });

    if (saveCount > bestSaveCount) {
      offset = i;
      bestSaveCount = saveCount;
    }
  }

  $gameMetas.offset = offset;

  return [offset];
}

export function beforeItemsParsing(): void {
  const $dataView = get(dataView);
  const $gameMetas = get(gameMetas);

  const data = new Uint8Array($dataView.buffer);

  const { extractedData, checksum } = extractSaveData(data);

  const decryptedData = decrypt(extractedData, checksum);

  data.set(decryptedData, $gameMetas.offset + 0x18);

  dataView.set(new DataView(data.buffer));
}

export function beforeChecksum(): void {
  const $dataView = get(dataView);
  const $dataViewAlt = get(dataViewAlt);

  const data = new Uint8Array(cloneDataView($dataView).buffer);

  const { headerData, extractedData, unknown } = extractSaveData(data);

  headerData.set(intToArray(0x0, "uint32"), 0xc);

  const hash = new Uint8Array(
    sha1.arrayBuffer(mergeUint8Arrays(headerData, extractedData)),
  );

  const encryptedData = encrypt(extractedData, hash);

  const tmp = mergeUint8Arrays(headerData, encryptedData, unknown, hash);

  $dataViewAlt.tmp = new DataView(tmp.buffer);
}

// prettier-ignore
export function generateChecksum(item: ItemChecksum): number {
  const $dataViewAlt = get(dataViewAlt);

  let checksum = 0x0;

  if (item.id === "checksumSystem") {
    for (let i = 0x0; i < 0x20; i += 0x4) {
      checksum += getInt(i, "uint32", { bigEndian: true }, $dataViewAlt.tmp);
    }

    checksum = -checksum;

    setInt(0xc, "uint32", checksum, { bigEndian: true }, "tmp");
  } else {
    const [index] = item.id!.splitInt();

    checksum = getInt(0x1dfec + index * 0x4, "uint32", { bigEndian: true }, $dataViewAlt.tmp);
  }

  return formatChecksum(checksum, item.dataType);
}

export function beforeSaving(): ArrayBufferLike {
  const $dataView = get(dataView);
  const $dataViewAlt = get(dataViewAlt);
  const $gameMetas = get(gameMetas);

  const data = new Uint8Array(cloneDataView($dataView).buffer);

  const extractedData = new Uint8Array($dataViewAlt.tmp.buffer);

  data.set(extractedData, $gameMetas.offset);

  return data.buffer;
}

export function getPokemonNames(type: string): Resource {
  const names: Resource = {};

  const nameItem = getItem(`name-pokemonName-${type}-0`) as ItemString;

  let count = 0x6;

  if (type.match(/box/)) {
    count = 30;
  }

  for (let i = 0x0; i < count; i += 0x1) {
    names[i] = getString(
      nameItem.offset + i * 0x138,
      nameItem.length,
      nameItem.letterDataType,
      {
        letterBigEndian: nameItem.letterBigEndian,
        endCode: nameItem.endCode,
      },
    );
  }

  return names;
}

export function onBoxChange(tabIndex: number): void {
  let type = "party";

  if (tabIndex > 0) {
    type = `box${tabIndex - 1}`;
  }

  updatePokemonNames(type);
}

export function updatePokemonNames(type: string): void {
  const values = getPokemonNames(type);

  updateResources("pokemonNames", values);
}
