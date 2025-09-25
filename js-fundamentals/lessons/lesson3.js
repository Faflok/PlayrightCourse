// Objects
var customer = {
    firstName: 'John',
    lastName: 'Smith',
    cars: ["Eins", "Zwei"]
}

// dot notation
console.log(customer.firstName);
// bracket notation
console.log(customer['lastName'])

customer.firstName = "Mike"
console.log(`${customer.firstName}`)

//arrays
var cars = ["Volvo", "Honda", "Toyota"]
console.log(cars[0])
console.log(cars[1])
cars[1] = "Suzuki"
console.log(cars[1])
console.log(customer.cars[0])
