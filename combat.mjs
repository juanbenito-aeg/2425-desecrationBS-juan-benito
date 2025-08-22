import { Fighter } from "./constants.mjs";

export default class Combat {
  constructor(dice, fighters) {
    this.dice = dice;
    this.fighters = fighters;
  }

  execute() {
    this.#logCombatStart();

    // |||||||||||| DETERMINE WHO IS THE FIRST ATTACKER
    let currentAttackerIndex =
      this.fighters[Fighter.SUPERHERO].intelligence +
        this.fighters[Fighter.SUPERHERO].combat >
      this.fighters[Fighter.VILLAIN].intelligence +
        this.fighters[Fighter.VILLAIN].combat
        ? Fighter.SUPERHERO
        : Fighter.VILLAIN;
    console.log(
      `El primer asalto es para ${this.fighters[currentAttackerIndex].name}`
    );

    let turnNumber = 1;

    let loserName = "";

    while (!loserName) {
      this.#logTurnStart(turnNumber, this.fighters[currentAttackerIndex].name);

      this.fighters[currentAttackerIndex].attack(
        this.dice,
        this.fighters[1 - currentAttackerIndex]
      );

      this.#logFightersPowerstats();

      if (this.fighters[Fighter.SUPERHERO].HP <= 0) {
        loserName = this.fighters[Fighter.SUPERHERO].name;
      } else if (this.fighters[Fighter.VILLAIN].HP <= 0) {
        loserName = this.fighters[Fighter.VILLAIN].name;
      } else {
        currentAttackerIndex = 1 - currentAttackerIndex;

        turnNumber++;
      }
    }

    this.#logLoserName(loserName);
  }

  #logCombatStart() {
    console.log("WELCOME TO THE COMBAT ARENA!");
    console.log("----------------------------");
    console.log(
      `Hoy combatirán ${this.fighters[Fighter.SUPERHERO].name} y ${this.fighters[Fighter.VILLAIN].name}`
    );
    console.log("----------------------------");
    console.log("Listado de atributos");
    console.log("--------------------");
    this.#logFightersPowerstats();
    console.log("----------------------------");
  }

  #logFightersPowerstats() {
    console.log();
    console.log(this.fighters[Fighter.SUPERHERO]);
    console.log(this.fighters[Fighter.VILLAIN]);
    console.log();
  }

  #logTurnStart(turnNumber, currentAttackerName) {
    console.log("----------------------------");
    console.log(`Comienza el asalto ${turnNumber}`);
    console.log("----------------------------");
    console.log(`El asalto es para: ${currentAttackerName}`);
  }

  #logLoserName(loserName) {
    console.log("----------------------------");
    console.log("----------------------------");
    console.log(`${loserName} ha sido derrotado.`);
  }
}
