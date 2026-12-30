/* INPUT STUFF SETUP */
let battingInputBtn = document.getElementById("batting-input-btn");
let bowlingInputBtn = document.getElementById("bowling-input-btn");
// ensure it starts with batting selected
battingInputBtn.classList.add("selected");

// changes
battingInputBtn.addEventListener('click', () => {
    if (!battingInputBtn.classList.contains("selected")) {
        battingInputBtn.classList.add("selected");
        if (bowlingInputBtn.classList.contains("selected")) {
            bowlingInputBtn.classList.remove("selected");
        }
    }  
});

bowlingInputBtn.addEventListener('click', () => {
    if (!bowlingInputBtn.classList.contains("selected")) {
        bowlingInputBtn.classList.add("selected");
        if (battingInputBtn.classList.contains("selected")) {
            battingInputBtn.classList.remove("selected");
        }
    }
});