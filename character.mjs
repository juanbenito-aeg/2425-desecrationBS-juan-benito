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
}
