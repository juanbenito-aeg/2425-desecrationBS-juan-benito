export default class Character {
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
    this.name = name;
    this.intelligence = intelligence;
    this.strength = strength;
    this.speed = speed;
    this.durability = durability;
    this.power = power;
    this.combat = combat;
    this.HP = HP;
  }

  attack() {}

  _determineAttackSuccessOrFailure(d100) {
    const d100RollResult = d100.roll();

    const isAttackSuccessful = d100RollResult <= this.combat;

    if (isAttackSuccessful) {
      console.log(
        `${this.name} obtiene un ${d100RollResult} y ataca con éxito`
      );
    } else {
      console.log(`${this.name} obtiene un ${d100RollResult} y ha fallado`);
    }

    return isAttackSuccessful;
  }

  _calculateNormalDamage(d20RollResult) {
    const normalDamage = Math.ceil(
      ((this.power + this.strength) * d20RollResult) / 100
    );

    return normalDamage;
  }

  _calculateCriticalDamage(criticalDamageCalculationChunk) {
    const criticalDamage = Math.ceil(
      ((this.intelligence * this.durability) / 100) *
        criticalDamageCalculationChunk
    );

    return criticalDamage;
  }

  _getInflictedDamageOnOpponentStr(d20RollResult, damage) {
    const additionalStr = d20RollResult < 18 ? ", empuña su arma" : "";

    const inflictedDamageOnOpponentStr = `${this.name} obtiene un ${d20RollResult}${additionalStr} y ejerce un daño de ${damage} puntos`;

    return inflictedDamageOnOpponentStr;
  }
}
