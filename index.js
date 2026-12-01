let searchInputEl = document.getElementById("searchInput");
let resultCountriesEl = document.getElementById("resultCountries");
let spinnerEl = document.getElementById("spinner");

let countriesList = [];
let searchInputValue = "";

function createAndAppendCountry(country) {
    let countryCardEl = document.createElement("div");
    countryCardEl.classList.add("country-card", "col-11", "col-md-5", "mr-auto", "ml-auto", "d-flex", "flex-row");
    resultCountriesEl.appendChild(countryCardEl);

    let flagEl = document.createElement("img");
    flagEl.src = country.flag;
    flagEl.classList.add("country-flag", "mt-auto", "mb-auto");
    countryCardEl.appendChild(flagEl);

    let infoContainerEl = document.createElement("div");
    infoContainerEl.classList.add("d-flex", "flex-column", "ml-4");
    countryCardEl.appendChild(infoContainerEl);

    let nameEl = document.createElement("p");
    nameEl.textContent = country.name;
    nameEl.classList.add("country-name");
    infoContainerEl.appendChild(nameEl);

    let populationEl = document.createElement("p");
    populationEl.textContent = country.population;
    populationEl.classList.add("country-population");
    infoContainerEl.appendChild(populationEl);
}

function displaySearchResults() {
    resultCountriesEl.textContent = "";
    for (let country of countriesList) {
        let countryName = country.name.toLowerCase();
        if (countryName.includes(searchInputValue.toLowerCase())) {
            createAndAppendCountry(country);
        }
    }
}

function getCountries() {
    let url = "https://apis.ccbp.in/countries-data";


    fetch(url)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            setTimeout(function() {
                spinnerEl.classList.add("d-none");
                countriesList = jsonData;
                displaySearchResults();
            }, 2000)
        });
}

function onChangeSearchInput(event) {
    searchInputValue = event.target.value;
    displaySearchResults();
}

getCountries();
searchInputEl.addEventListener("keyup", onChangeSearchInput);