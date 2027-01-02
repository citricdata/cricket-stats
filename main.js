/* INPUT STUFF SETUP */
let battingInputBtn = document.getElementById("batting-input-btn");
let bowlingInputBtn = document.getElementById("bowling-input-btn");
let battingInputDiv = document.querySelector(".batting-scores-input-div");
let bowlingInputDiv = document.querySelector(".bowling-scores-input-div");
let formatDropdown = document.getElementById("format-selector");
let inputFormat = formatDropdown.value; // defaults to test

// clamp function (very helpful)
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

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

// all the text inputs, setup clamps for all of them
let battingRunsInput = document.getElementById("batting-runs-input");
let battingBallsInput = document.getElementById("batting-balls-input");
let bowlingOversInput = document.getElementById("bowling-overs-input");
let bowlingRunsInput = document.getElementById("bowling-runs-input");
let bowlingWicketsInput = document.getElementById("bowling-wickets-input");
let bowlingMaidensInput = document.getElementById("bowling-maidens-input");

// inputs to clamp
battingRunsInput.addEventListener("change", () => {
    battingRunsInput.value = clamp(Number(battingRunsInput.value), 0, Infinity);
});
battingBallsInput.addEventListener("change", () => {
    const format = getFormat();
    let maxBalls = Infinity;
    if (format === "odi") maxBalls = 300;
    if (format === "t20") maxBalls = 120;
    battingBallsInput.value = clamp(Number(battingBallsInput.value), 0, maxBalls);
});

/* bowling stuff is more complex due to the extra stuff.
ground rules: whole overs

it would be far better to have one function that does everything everytime
*/
// whole numbers only. blank boxes stay blank
function cleanWhole(input, min, max) {
    if (input.value === "") return;
    input.value = clamp(Math.floor(Number(input.value)), min, max);
}

function bowlingValidation() {
    const format = getFormat(); // collect latest version of the format
    // keep all the different maxOvers in each format
    const maxOvers = {test: Infinity, odi: 10, t20: 4}[format];
    const maxWickets = format === "test" ? 20 : 10; // test has double the innings, so it can be 20 wickets

    // use the clean to whole number for each thing
    cleanWhole(bowlingOversInput, 1, maxOvers);
    cleanWhole(bowlingRunsInput, 0, Infinity);
    cleanWhole(bowlingWicketsInput, 0, maxWickets);

    // runs means at least one over isn't a maiden
    let maxMaidens = maxOvers;
    if (bowlingOversInput.value !== "" ){ 
        const overs = Number(bowlingOversInput.value);
        maxMaidens = Number(bowlingRunsInput.value) > 0 ? overs - 1 : overs; // if runs > 0 then maidens !== overs
    }
    cleanWhole(bowlingMaidensInput, 0, maxMaidens);
}

// include formatDropdown as what's allowed changes if the format changes
[formatDropdown, bowlingOversInput, bowlingRunsInput, bowlingWicketsInput, bowlingMaidensInput]
    .forEach(el => el.addEventListener("change", bowlingValidation)); // no parenthesis to handle it to the listener, not run now