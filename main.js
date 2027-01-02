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


/* INPUT BUTTON AND DATA SETUP */
/* ALL OF THE DATASETS WE NEED */
// use arrays for each of the 6
const batR = []; // runs
const batB = []; // balls
const bowlO = []; // overs
const bowlR = []; // runs conceded
const bowlW = []; // wickets
const bowlM = []; // maidens

let addInputBtn = document.getElementById("add-input-button");
addInputBtn.addEventListener('click', async () => {
    const format = getFormat();
    const batting = battingInputDiv.hidden !== true ? true : false;
    if (batting) {
        // make sure all boxes are filled
        if (battingRunsInput.value === "" || battingBallsInput.value === "") {
            addInputBtn.textContent = "Please fill all boxes.";
            await new Promise((resolve) => setTimeout(resolve, 1000)); // 1 second delay
            addInputBtn.textContent = "Add";
            return; // end this
        }


        // now that we are confident in its working, we add values
        batR.push(Number(battingRunsInput.value));
        batB.push(Number(battingBallsInput.value));
    } else {
        // use a loop for these four
        // can't use forEach cause async won't work
        const list = [bowlingOversInput, bowlingRunsInput, bowlingWicketsInput, bowlingMaidensInput];
        for (const item of list) {
            if (item.value === "" ){ 
                addInputBtn.textContent = "Please fill all boxes.";
                await new Promise((resolve) => setTimeout(resolve, 1000));
                addInputBtn.textContent = "Add";
                return;
            }
        }

        // confirmed. add values to list
        bowlO.push(Number(bowlingOversInput.value));
        bowlR.push(Number(bowlingRunsInput.value));
        bowlW.push(Number(bowlingWicketsInput.value));
        bowlM.push(Number(bowlingMaidensInput.value));
    }
});