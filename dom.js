// JavaScript DOM Basics – Part 1
// We'll write all of our code in this file during the session.
// Open the browser console (F12) to see the output.

console.log('dom.js is connected!');/
console.log(window.location.href);
console.log(document.querySelector('form'));
document.title = "My Shopping List";

const header = document.getElementById('header-title');

header.textContent = 'My Shopping List';

header.style.backgroundColor = 'navy';

const addItemsHeading = document.querySelector('#main h2');

addItemsHeading.innerHTML = 'Add <strong>new</strong> items';
header.innerHTML = 'My List <span style="display:none">(secret)</span>';

console.log('textContent:', header.textContent);
console.log('innerText:', header.innerText);
const items = document.getElementsByClassName('list-group-item');

items[1].textContent = 'Eggs';
for (let i = 0; i < items.length; i++) {
    items[i].style.color = 'navy';
}
const listItems = document.getElementsByTagName('li');

console.log('Number of li elements:', listItems.length);
const itemInput = document.querySelector('input[type="text"]');
const addButton = document.querySelector('input[type="submit"]');

itemInput.setAttribute('placeholder', 'e.g. Milk');
addButton.value = 'Add';
const lastItem = document.querySelector('.list-group-item:last-child');

lastItem.style.fontWeight = 'bold';
const oddItems = document.querySelectorAll(
    '.list-group-item:nth-child(odd)'
);

oddItems.forEach(function(item) {
    item.style.backgroundColor = 'lightgrey';
});
