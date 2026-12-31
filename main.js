/* INPUT STUFF SETUP */
let battingInputBtn = document.getElementById("batting-input-btn");
let bowlingInputBtn = document.getElementById("bowling-input-btn");
let battingInputDiv = document.querySelector(".batting-scores-input-div");
let bowlingInputDiv = document.querySelector(".bowling-scores-input-div");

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