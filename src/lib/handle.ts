const COLORS = [
  "red",
  "blue",
  "green",
  "purple",
  "orange",
  "pink",
  "teal",
  "yellow",
  "black",
  "white",
  "silver",
  "gold",
] as const;

const ANIMALS = [
  "otter",
  "panda",
  "fox",
  "cat",
  "dog",
  "turtle",
  "frog",
  "koala",
  "bear",
  "owl",
  "dolphin",
  "rabbit",
  "seal",
  "tiger",
  "penguin",
] as const;

export function randomHandle() {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]!;
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]!;
  const suffix = Math.floor(Math.random() * 100)
    .toString()
    .padStart(2, "0");
  return `${color}-${animal}-${suffix}`;
}

export function randomSixDigitCode() {
  return Math.floor(Math.random() * 1_000_000)
    .toString()
    .padStart(6, "0");
}
