// counter to assign a unique id to each generated button
let btnCounter = 1;


// Reference to the main container where buttons will be added
const container = document.getElementById('buttonContainer');

const beep = new Audio('beep.MP3');

// Create a new button assigns properties and appends to container
function makeNewButton() {
  const btn = document.createElement('button');

//assign css class for styling  
  btn.className = 'gen-btn';
// unique data attributes for tracking button indentity
  btn.dataset.id = btnCounter;
// Button Text
  btn.textContent = 'Button no ' + (btnCounter + 1);

  btn.addEventListener('click', onButtonClick);
  container.appendChild(btn);

  btnCounter++;
}


function onButtonClick(e) {
  beep.currentTime = 0; // restart sound
  beep.play();

  e.target.disabled = true;
  makeNewButton();
}


// wire up the very first button that's already sitting in the HTML
const firstBtn = container.querySelector('.gen-btn');
firstBtn.addEventListener('click', onButtonClick);
