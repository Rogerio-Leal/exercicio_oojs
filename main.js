function People(name, race) {
    this.name = name;
    this.race = race;
}

function Warrior(name, race, job) {
    this.job = job;

    People.call(this, name, race);
}

function Employee(name, race, job) {
    this.job = job;

    People.call(this, name, race);
}

const people1 = new Warrior("Lin", "Elf", "Archer");
const people2 = new Warrior("Tom", "Dwarf", "Fighter");
const people3 = new Warrior("Zé", "Human", "Mage");
const people4 = new Employee("Jão", "Dwarf", "Blacksmith");

console.log(people1);
console.log(people2);
console.log(people3);
console.log(people4);