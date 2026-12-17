export const itemQuantites: {
  [key: string]: {
    shift: number;
    dataType: "uint8" | "uint16";
    maxValues: number[];
  };
} = {
  rupees: {
    shift: -0x18,
    dataType: "uint16",
    maxValues: [99, 300, 500, 999],
  },
  bombs: {
    shift: 0x2,
    dataType: "uint8",
    maxValues: [10, 30, 50, 99],
  },
  arrows: {
    shift: 0x2,
    dataType: "uint8",
    maxValues: [30, 50, 70, 99],
  },
};
