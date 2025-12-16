    // Write your JavaScript code here! 
    const planetsArrayReversed = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];
    
    const planetsArray = planetsArrayReversed.reverse();
    

        // We are going to solve this by breaking the problem into three parts. 
        // Programmers like automating things, we'll populate the HTML drop down options using code, 
        // instead of having to type out all the values. 
        // Create a function that does the some math and gives us the new weight. 
        // Then create a function that responds when the user clicks on the button. 

        // 1. Populate the dropdown element with the data found in the planets array. 
        // The value of each option should be the planet's name. 
        // Use the following built-in methods: 
        // `.forEach` `document.createElement` `document.getElementById` `.appendChild` 
    function populateDropdown() {
    // Get the select element by its ID
    const dropdown = document.getElementById("planets");

    // Iterate over the array and create option elements
    planetsArray.forEach(([name]) => {
        // Create a new option element
        const option = document.createElement('option');

        // Set the text and the value of the option to the planet's name
        option.textContent = name;
        option.value = name;

        // Add the option to the select element
        dropdown.appendChild(option);
    });
    }


    function calculateWeight(weight, planetName) {
        // Find the array entry that matches the selected planet
        const entry = planetsArray.find(([name]) => name === planetName);

        // If no match is found, return NaN
        if (!entry) return NaN;

        // Destructure the entry: name is ignored, gravity is used
        const [, gravity] = entry;

        // Multiply the weight by the gravity factor
        return weight * gravity;
    }


    function handleClickEvent() {
    // Grab the input, dropdown, and output elements
    const weightInput = document.getElementById('user-weight');
    const planetSelect = document.getElementById('planets');
    const output = document.getElementById('output');

    // Parse the user’s weight as a number
    const userWeight = Number(weightInput.value);
    const planetName = planetSelect.value;

    // Guard against invalid input
        if (!userWeight || userWeight <= 0) {
            output.textContent = 'Please enter a valid weight.';
            return;
        }

    // Calculate the new weight
    const result = calculateWeight(userWeight, planetName);

    // Format and display the result
    const resultNumber = result.toFixed(2);
    output.textContent = `If you were on ${planetName}, you would weigh ${resultNumber}lbs!`;
    }

    // 7. Set the #calculate-button element's onclick method to use the handleClickEvent function.
    const calculateButton = document.getElementById("calculate-button");

    // Call populateDropdown once so the select menu fills when the page loads
    populateDropdown();

    // Wire the button to the click handler
    calculateButton.onclick = handleClickEvent;


        // Bonus Challenges 
        // 8. Reverse the drop down order so that the sun is first.
        // See line 2 "const planetsArray = planetsArrayReversed.reverse();"