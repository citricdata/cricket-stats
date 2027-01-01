/* INPUT STUFF SETUP */
let battingInputBtn = document.getElementById("batting-input-btn");
let bowlingInputBtn = document.getElementById("bowling-input-btn");
let battingInputDiv = document.querySelector(".batting-scores-input-div");
let bowlingInputDiv = document.querySelector(".bowling-scores-input-div");
let formatDropdown = document.getElementById("format-selector");
let inputFormat = formatDropdown.value; // defaults to test

// ensure it starts with batting selected
battingInputBtn.classList.add("selected");
showBatting(true);
// changes
battingInputBtn.addEventListener('click', () => {
    showBatting(true);
});

bowlingInputBtn.addEventListener('click', () => {
    showBatting(false);
});

function showBatting(isBatting) {
    battingInputBtn.classList.toggle("selected", isBatting);
    bowlingInputBtn.classList.toggle("selected", !isBatting);
    battingInputDiv.hidden = !isBatting;
    bowlingInputDiv.hidden = isBatting;
}

// function to collect the format
function getFormat () {
    inputFormat = formatDropdown.value; // update this too
    return inputFormat;
}