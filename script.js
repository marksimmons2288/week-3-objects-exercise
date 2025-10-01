// Exercise 1: Create a Simple Object
 console.log("Hello, world");

const book = {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    pages: 324,
read: function() {
  console.log( `Currently reading "${this.title}" by ${this.author}`) 
}
};
book.read();



// Exercise 2: Build a Constructor Function
 
function Animal(species, name, sound) {
  this.species = species;
  this.name = name;
  this.sound = sound;
  this.makeSound = function() {
    console.log(`${this.name} says "${this.sound}".`);
    
  }
}
const tiger = new Animal ("Tiger", "Tony", "Roar!");
const lion =  new Animal ("Lion", "Simba", "Roar!")


tiger.makeSound();
lion.makeSound();


// Exercise 3: Expand the Blueprint

function Student(name, grade, subject) {
  this.name = name;
  this.grade = grade;
  this. subject = subject;

  this.introduce = function() {
 console.log(`Hi, I am ${this.name}, studying ${this.subject} in grade "${this.grade}}"`);
};
}

  this.finishesSchoolYear = function() {
  if (this.grade < 12) {
      this.grade += 1;
  if (this.grade === 12) 
console.log(`Congratulations, ${this.name} has graduated!`)
  };
 }

const Dan = new Student ("Dan", 11, "Math");
const Jane = new Student ("Jane", 11, "Science");
const Mary = new Student ("Mary", 7, "English");

Dan.introduce();
Jane.introduce();
Mary.introduce();

Dan.finishesSchoolYear();
Jane.finishesSchoolYear();
Mary.finishesSchoolYear();



