// 1. VARIABLES & ARRAYS/OBJECTS
// We store our data in an array of objects to make it easy to filter by mood.
const hugotDatabase = [
    { mood: "bitter", quote: "Mabuti pa ang kape, mainit. Ikaw, nanlamig na." },
    { mood: "bitter", quote: "Sana exam na lang ako, para pag-isipan mo rin naman ako bago mo ako sagutin." },
    { mood: "bitter", quote: "Masakit pala yung ‘okay lang ako’ kahit hindi naman talaga." },
    { mood: "bitter", quote: "Hindi lahat ng ‘forever’ tumatagal… minsan hanggang ‘for now’ lang." },	
    { mood: "sad", quote: "Ang daling matulog, ang hirap gumising sa katotohanang wala na siya." },
    { mood: "sad", quote: "Pinili kita, pero iba ang pinili mo." },
    { mood: "sad", quote: "Ginawa ko naman lahat… pero hindi pa rin ako sapat." },
    { mood: "sad", quote: "Nakakapagod maging strong para sa taong hindi ka kayang ipaglaban." },
    { mood: "healing", quote: "Okey lang masaktan, at least alam mong nagmahal ka ng totoo." },
    { mood: "healing", quote: "Mas pinipili ko na ngayon ang peace kaysa sa tao." },
    { mood: "healing", quote: "Dati ikaw ang mundo ko, ngayon sarili ko na ulit." },
    { mood: "healing", quote: "Darating din yung araw na tatawanan ko na lang yung panahong iniyakan kita." }
];

// Grab our DOM elements
const moodSelector = document.getElementById('moodSelector');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const quoteDisplay = document.getElementById('quoteDisplay');

// 2. FUNCTIONS & CONDITIONALS
function generateHugot() {
    const selectedMood = moodSelector.value;

    // Conditional: Check if they actually picked a mood
    if (selectedMood === "none") {
        quoteDisplay.innerText = "Please select a mood first! Bawal ang walang pakiramdam.";
        return; // Stop the function here
    }

    // Filter the array to only include quotes that match the chosen mood
    const filteredQuotes = hugotDatabase.filter(item => item.mood === selectedMood);

    // Get a random quote from the filtered list
    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    const randomHugot = filteredQuotes[randomIndex].quote;

    // DOM Manipulation: Update the text on the screen
    quoteDisplay.innerText = `"${randomHugot}"`;
}

function clearScreen() {
    // DOM Manipulation: Reset the display and the dropdown
    quoteDisplay.innerText = "Waiting for your feelings...";
    moodSelector.value = "none";
}

// 3. EVENTS (No inline JS!)
// Listen for clicks on our buttons and trigger the corresponding functions
generateBtn.addEventListener('click', generateHugot);
clearBtn.addEventListener('click', clearScreen);