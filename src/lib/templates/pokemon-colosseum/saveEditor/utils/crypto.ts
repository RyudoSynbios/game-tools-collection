import { sha1 } from "js-sha1";
import { get } from "svelte/store";

import { gameMetas } from "$lib/stores";

const BLOCK_SIZE = 0x14;

export function extractSaveData(data: Uint8Array) {
  const $gameMetas = get(gameMetas);

  const offset = $gameMetas.offset;

  const headerData = data.slice(offset, offset + 0x18);
  const extractedData = data.slice(offset + 0x18, offset + 0x1dfd8);
  const unknown = data.slice(offset + 0x1dfd8, offset + 0x1dfec);
  const checksum = data.slice(offset + 0x1dfec, offset + 0x1e000);

  return { headerData, extractedData, unknown, checksum };
}

export function decrypt(
  encryptedData: Uint8Array,
  initialKey: Uint8Array,
): Uint8Array {
  let key = new Uint8Array(initialKey);

  for (let i = 0x0; i < BLOCK_SIZE; i += 0x1) {
    key[i] = ~key[i];
  }

  for (let i = 0x0; i < encryptedData.length; i += BLOCK_SIZE) {
    const encryptedBlock = new Uint8Array(
      encryptedData.slice(i, i + BLOCK_SIZE),
    );

    for (let j = 0x0; j < BLOCK_SIZE; j += 0x1) {
      encryptedData[i + j] ^= key[j];
    }

    key = new Uint8Array(sha1.arrayBuffer(encryptedBlock));
  }

  return encryptedData;
}

export function encrypt(
  decryptedData: Uint8Array,
  initialKey: Uint8Array,
): Uint8Array {
  let key = new Uint8Array(initialKey);

  for (let i = 0x0; i < BLOCK_SIZE; i += 0x1) {
    key[i] = ~key[i];
  }

  for (let i = 0x0; i < decryptedData.length; i += BLOCK_SIZE) {
    for (let j = 0x0; j < BLOCK_SIZE; j += 0x1) {
      decryptedData[i + j] ^= key[j];
    }

    const encryptedBlock = new Uint8Array(
      decryptedData.slice(i, i + BLOCK_SIZE),
    );

    key = new Uint8Array(sha1.arrayBuffer(encryptedBlock));
  }

  return decryptedData;
}
