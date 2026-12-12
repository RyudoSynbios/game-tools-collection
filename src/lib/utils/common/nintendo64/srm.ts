import { getInt } from "$lib/utils/bytes";
import debug from "$lib/utils/debug";

export const EEP_SIZE = 0x800;
export const MPK_SIZE = 0x20000;
export const SRA_SIZE = 0x8000;
export const FLA_SIZE = 0x20000;

export type Format = "eep" | "fla" | "mpk" | "sra";

export default class SRM {
  private dataView: DataView;
  private _root: Record<Format, Uint8Array>;

  constructor(dataView: DataView) {
    this.dataView = dataView;
    this._root = {
      eep: new Uint8Array(EEP_SIZE),
      mpk: new Uint8Array(MPK_SIZE),
      sra: new Uint8Array(SRA_SIZE),
      fla: new Uint8Array(FLA_SIZE),
    };

    if (!isSrm(dataView)) {
      debug.error("Not a valid VMU file.");
      return;
    }

    this.generateRoot();
  }

  get root() {
    return this._root;
  }

  private generateRoot(): void {
    const buffer = new Uint8Array(this.dataView.buffer);

    let offset = 0x0;

    Object.entries(this._root).forEach(([key, value]) => {
      this._root[key as Format] = buffer.slice(
        offset,
        offset + value.byteLength,
      );
      offset += value.byteLength;
    });
  }

  public isInitialized(): boolean {
    return this._root.eep.byteLength > 0;
  }

  public writeFile(format: Format, binary: Uint8Array): void {
    const buffer = new Uint8Array(this.dataView.buffer);

    buffer.set(binary, getSrmFormatOffset(format));

    this.dataView = new DataView(buffer.buffer);
  }

  public repack(): ArrayBufferLike {
    return this.dataView.buffer;
  }

  public destroy(): void {
    this.dataView = new DataView(new ArrayBuffer(0));
    this._root = {
      eep: new Uint8Array(),
      mpk: new Uint8Array(),
      sra: new Uint8Array(),
      fla: new Uint8Array(),
    };
  }
}

export function getSrmFormatOffset(format: Format): number {
  switch (format) {
    case "eep":
      return 0x0;
    case "mpk":
      return EEP_SIZE;
    case "sra":
      return EEP_SIZE + MPK_SIZE;
    case "fla":
      return EEP_SIZE + MPK_SIZE + SRA_SIZE;
  }
}

export function getSrmFormatSize(format: Format): number {
  switch (format) {
    case "eep":
      return EEP_SIZE;
    case "mpk":
      return MPK_SIZE;
    case "sra":
      return SRA_SIZE;
    case "fla":
      return FLA_SIZE;
  }
}

export function isSrm(dataView: DataView): boolean {
  return dataView.byteLength === 0x48800;
}

export function isSrmMpk(dataView: DataView): boolean {
  if (isSrm(dataView)) {
    for (let i = 0x0; i < 0x10; i += 0x1) {
      if (getInt(0xb00 + i * 0x20, "uint8", {}, dataView) !== 0x0) {
        return true;
      }
    }
  }

  return false;
}
