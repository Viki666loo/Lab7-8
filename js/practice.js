// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Vicky";
const city = "Markham";
let visits = 0;

visits = visits + 1;

show(`Hello, ${name} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
// Returns the ticket type based on age.
function ticketLabel(age){
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));


// Task 3: Array of places
const places = ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of objects
const menuItems = [
  {title:"Latte", category:"Drinks", price:4.99},
  {title:"Espresso", category:"Drinks", price:3.99},
  {title:"Cappuccino", category:"Drinks", price:4.49},
  {title:"Muffin", category:"Snacks", price:2.99},
  {title:"Bagel", category:"Snacks", price:1.99}
];

for (const item of menuItems) {
  show(`${item.title} (${item.category}): $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
// Adds up the prices of all menu items and returns the total.
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}

show(`Total price: $${totalPrice(menuItems)}`);