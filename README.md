
# Infinite Button Generator

Week 1 - DOM Task (Part A)

## What it does

A single button sits on the page. Click it and a new button appears below it.
Click that one and another appears - and so on. Every button that's already
been clicked gets disabled, so only the newest one is ever clickable.

## Files


| `index.html` | Page structure, holds the starting button |
| `style.css` | Dark theme styling for the page and buttons |
| `script.js` | All the logic - creating buttons, disabling old ones |
| `beep.mp3` | Generate sounds once press the button |


## How it works

1. `document.getElementById('buttonContainer')` grabs the container div
2. On click, `document.createElement('button')` builds a new button in memory
3. `container.appendChild(btn)` inserts it into the page
4. `addEventListener('click', ...)` wires up the new button the same way
5. The clicked button gets `disabled = true` so it can't be used again

## How to run

Open `index.html` in any browser. No server or install needed.

## How to test

1. Click the first button - a second one should appear, first one greys out
2. Keep clicking - it should never stop generating new buttons
3. Try clicking a disabled (greyed out) button - nothing should happen
=======
# vi-dom-task
A single button sits on the page. Click it and a new button appears below it. Click that one and another appears - and so on. Every button that's already been clicked gets disabled, so only the newest one is ever clickable.