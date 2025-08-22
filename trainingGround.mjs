import SuperHero from "./superHero.mjs";
import Villain from "./villain.mjs";

export default class TrainingGround {
  constructor(data) {
    this.data = data;
  }

  createSuperHero() {
    let superHeroData = {};
    let isSuperHeroSelected = false;

    while (!isSuperHeroSelected) {
      const randomIndex = Math.floor(Math.random() * this.data.length);
      superHeroData = this.data[randomIndex];
      if (superHeroData.name !== "Junkpile") {
        isSuperHeroSelected = true;
      }
    }

    const superHero = this.#createCharacter(SuperHero, superHeroData);
    return superHero;
  }

  createVillain() {
    const villainData = this.data.find(
      (character) => character.name === "Junkpile"
    );
    const villain = this.#createCharacter(Villain, villainData);
    return villain;
  }

  #createCharacter(characterClass, characterData) {
    let HP = characterData.powerstats.strength * 10;
    if (HP > 666) {
      HP = 666;
    }

    const character = new characterClass(
      characterData.name,
      characterData.powerstats.intelligence,
      characterData.powerstats.strength,
      characterData.powerstats.speed,
      characterData.powerstats.durability,
      characterData.powerstats.power,
      characterData.powerstats.combat,
      HP
    );
    return character;
  }
}
