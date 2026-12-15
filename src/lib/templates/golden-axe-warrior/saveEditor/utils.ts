import type { Resource } from "$lib/types";

export function getLocationNames(): Resource {
  const names: Resource = {};

  for (let column = 1; column < 16; column += 1) {
    for (let row = 0; row < 15; row += 1) {
      const index = (column << 0x4) | row;

      names[index] = `${row.toLetter()}${column}`;
    }
  }

  return names;
}
