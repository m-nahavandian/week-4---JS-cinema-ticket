# Cinema Ticket Purchase Exercise

A beginner JavaScript exercise that calculates the cost of cinema tickets and checks whether a customer can afford the purchase. Results are displayed in the browser console.

## Features

- Stores customer information in an object and ticket prices in an array.
- Calculates the cost of adult and child tickets.
- Applies a 10% discount to club members or customers buying at least four tickets.
- Uses a default reservation fee when the provided fee is `null` or `undefined`.
- Checks the number of tickets and the customer's balance to determine whether the purchase can proceed.
- Displays `Guest` when the customer's name is empty.

## How to Run

Place `script.js` next to `index.html` and link it from the HTML file:

```html
<script src="./script.js"></script>
```

Open `index.html` in a browser, open Developer Tools, and select the Console tab.

## Example

For two adult tickets and one child ticket, with club membership enabled and a reservation fee of zero, the total before the discount is 320,000 tomans. The final price after the discount is 288,000 tomans. With a balance of 300,000 tomans, the console displays `Purchase successful`.

## Concepts Practiced

Variables, objects, arrays, arithmetic and comparison operators, logical operators, the nullish coalescing operator (`??`), the ternary operator, and `console.log`.
