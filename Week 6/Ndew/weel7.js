let student = {
    "name": "John",
    "age": 30,
    "subject": ["SSP", "SD", "Webdev"]
}

console.log(student);

//create a json subject
//Give in name,price, category and stock
//print the product name
//Print the product's name if the stock is greater that 0

let settings = {
    theme: "dark",
    fontSize: 16,

};

localStorage.setItem("settings", JSON.stringify(settings));
let storedSettings = JSON.parse(localStorage.getItem("settings"));
console.log(storedSettings);