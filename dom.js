// JavaScript DOM Basics – Part 1
// We'll write all of our code in this file during the session.
// Open the browser console (F12) to see the output.

console.log('dom.js is connected!');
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
