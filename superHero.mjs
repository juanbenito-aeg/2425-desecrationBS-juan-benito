import Character from "./character.mjs";
import { DieID } from "./constants.mjs";

export default class SuperHero extends Character {
  constructor(
    name,
    intelligence,
    strength,
    speed,
    durability,
    power,
    combat,
    HP
  ) {
    super(name, intelligence, strength, speed, durability, power, combat, HP);
  }

  attack(dice, opponent) {
    const isAttackSuccessful = this._determineAttackSuccessOrFailure(
      dice[DieID.D100]
    );

    if (!isAttackSuccessful) {
      return;
    }

    const d20RollResult = dice[DieID.D20].roll();

    let damage;

    let inflictedDamageStr = "";

    if (d20RollResult < 3) {
      // |||||||||||| FUMBLE

      if (d20RollResult === 1) {
        damage = Math.floor(this.speed / dice[DieID.D3].roll());
      } else {
        damage = Math.floor(this.speed / dice[DieID.D3].roll(4));
      }

      this.HP -= damage;

      inflictedDamageStr = `FAIL! ${this.name} obtiene un ${d20RollResult} y se clava el arma en su pierna izda. Recibe un daño de ${damage} puntos`;
    } else {
      damage = this._calculateNormalDamage(d20RollResult);

      if (d20RollResult > 17) {
        const criticalDamageCalculationChunk =
          (this.intelligence * this.durability) / 100;

        if (d20RollResult === 18) {
          damage += Math.ceil(
            criticalDamageCalculationChunk * dice[DieID.D3].roll()
          );
        } else if (d20RollResult === 19) {
          damage += Math.ceil(
            criticalDamageCalculationChunk * dice[DieID.D3].roll(2)
          );
        } else {
          damage += Math.ceil(
            criticalDamageCalculationChunk * dice[DieID.D5].roll(3)
          );
        }

        inflictedDamageStr = "CRITICAL HIT! ";
      }

      opponent.HP -= damage;

      inflictedDamageStr += this._getInflictedDamageOnOpponentStr(
        d20RollResult,
        damage
      );
    }

    console.log(inflictedDamageStr);
  }
}
