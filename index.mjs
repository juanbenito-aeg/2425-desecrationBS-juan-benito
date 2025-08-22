import Die from "./die.mjs";
import { getDBData } from "./utils.mjs";

const dbData = await getDBData();

const dice = [
  Die.createD3(),
  Die.createD5(),
  Die.createD20(),
  Die.createD100(),
];
