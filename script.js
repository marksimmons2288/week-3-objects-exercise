// Exercise 1: Create a Simple Object
// console.log("Hello, world");

/*const book = {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    pages: 324,
read: function() {
  console.log( `Currently reading "${this.title}" by }${this.author}`) 
}
};
read();*/



// Exercise 2: Build a Constructor Function 
function Animal(species, name, sound) {
  this.species = species;
  this.name = name;
  this.sound = "sound!";
  this.makeSound = function() {
    console.log(`${this.name} says "${this.sound}".`);
    
  };


}


// Exercise 3: Expand the Blueprint