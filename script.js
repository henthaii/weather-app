// insert fetch here that will retrieve weather api
// make it target container class
// then function response
// catch function console.error();

// const container = query need to make const that targets container and then target data to it

//move the fetch setup into function
//function will have to take input from field



async function searchSubmit() {
    try {
        const form = document.querySelector("#search-form");

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            
            const formData = new FormData(form);
            const searchValue = formData.get("search");
            const container = document.querySelector(".container");
            
            fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchValue}?unitGroup=us&key=JPG5TASYBNQ5RGAXP7T8GE2YP&contentType=json`)
                .then(function(response) {
                    return response.json();
                    //need to extract form data into where lewisville is
                })
                .then(function(data) {
                    
                    container.innerHTML = '';

                    //Consts for data
                    const tempDisplay = document.createElement('p');
                    
                    tempDisplay.textContent = `Current Temp: ${data.currentConditions.temp} F`;
                    tempDisplay.innerHTML += `<button class="toggle">Toggle Temperature</button>`
                    container.appendChild(tempDisplay);

                    console.log(data);
                })
                .catch(function(err) {
                    console.log("No");
                });
            console.log(searchValue);
            });
    } catch (error) {
        console.error("Error",error);
    }
}
searchSubmit();

function toggleTemp () {
    const toggleButton = document.querySelector(".toggle");
    const container = document.querySelector(".container");

    let degreeValue = true;

    const celsius = ((data.currentConditions.temp) - 32) * (5/9);
    const fahrenheit = celsius * (9/5) + 32

    toggleButton.addEventListener("click",(event) => {
        
        if (degreeValue) {
            tempDisplay.textContent = `Current Temp: ${celsius} C`;
            degreeValue = false;
        }   else {
            tempDisplay.textContent = `Current Temp: ${fahrenheit} F`;
            degreeValue = true;
        }    
        container.appendChild(tempDisplay);
    })
}
