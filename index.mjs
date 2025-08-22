import Die from "./die.mjs";
import TrainingGround from "./trainingGround.mjs";
import Combat from "./combat.mjs";
import { getDBData } from "./utils.mjs";

const dbData = await getDBData();

const dice = [
  Die.createD3(),
  Die.createD5(),
  Die.createD20(),
  Die.createD100(),
];

const trainingGround = new TrainingGround(dbData);
const fighters = [
  trainingGround.createSuperHero(),
  trainingGround.createVillain(),
];

const combat = new Combat(dice, fighters);
combat.execute();
