export default class Die {
  constructor(values) {
    this.values = values;
  }

  static createD3() {
    const values = this.#fillValues(3);
    const die = new this(values);
    return die;
  }

  static createD5() {
    const values = this.#fillValues(5);
    const die = new this(values);
    return die;
  }

  static createD20() {
    const values = this.#fillValues(20);
    const die = new this(values);
    return die;
  }

  static createD100() {
    const values = this.#fillValues(100);
    const die = new this(values);
    return die;
  }

  static #fillValues(sides) {
    const values = [];

    for (let i = 1; i <= sides; i++) {
      values.push(i);
    }

    return values;
  }

  roll(numberOfRolls = 1) {
    const highestValue = this.values[this.values.length - 1];

    let result = 0;

    for (let i = 0; i < numberOfRolls; i++) {
      result += Math.floor(Math.random() * highestValue) + 1;
    }

    return result;
  }
}
