const countries = [
    { name: "Afghanistan", capital: "Kabul", languages: ["Pashto"], population: 38928346, flag: "https://flagcdn.com/af.svg" },
    { name: "Albania", capital: "Tirana", languages: ["Albanian"], population: 2877797, flag: "https://flagcdn.com/al.svg" },
    { name: "Algeria", capital: "Algiers", languages: ["Arabic"], population: 43851044, flag: "https://flagcdn.com/dz.svg" },
    { name: "Andorra", capital: "Andorra la Vella", languages: ["Catalan"], population: 77265, flag: "https://flagcdn.com/ad.svg" },
    { name: "Angola", capital: "Luanda", languages: ["Portuguese"], population: 32866272, flag: "https://flagcdn.com/ao.svg" },
    { name: "Argentina", capital: "Buenos Aires", languages: ["Spanish"], population: 45195774, flag: "https://flagcdn.com/ar.svg" },
    { name: "Armenia", capital: "Yerevan", languages: ["Armenian"], population: 2963243, flag: "https://flagcdn.com/am.svg" },
    { name: "Australia", capital: "Canberra", languages: ["English"], population: 25499884, flag: "https://flagcdn.com/au.svg" },
    { name: "Austria", capital: "Vienna", languages: ["German"], population: 9006398, flag: "https://flagcdn.com/at.svg" },
    { name: "India", capital: "New Delhi", languages: ["Hindi", "English"], population: 1393409038, flag: "https://flagcdn.com/in.svg" },
    { name: "China", capital: "Beijing", languages: ["Chinese"], population: 1444216107, flag: "https://flagcdn.com/cn.svg" },
    { name: "Brazil", capital: "Brasília", languages: ["Portuguese"], population: 213993437, flag: "https://flagcdn.com/br.svg" },
    { name: "Canada", capital: "Ottawa", languages: ["English", "French"], population: 38005238, flag: "https://flagcdn.com/ca.svg" },
    { name: "United States", capital: "Washington, D.C.", languages: ["English"], population: 331893745, flag: "https://flagcdn.com/us.svg" },
    { name: "Germany", capital: "Berlin", languages: ["German"], population: 83240525, flag: "https://flagcdn.com/de.svg" },
    { name: "France", capital: "Paris", languages: ["French"], population: 67391582, flag: "https://flagcdn.com/fr.svg" },
    { name: "Italy", capital: "Rome", languages: ["Italian"], population: 59554023, flag: "https://flagcdn.com/it.svg" },
    { name: "Japan", capital: "Tokyo", languages: ["Japanese"], population: 125960000, flag: "https://flagcdn.com/jp.svg" },
    { name: "Russia", capital: "Moscow", languages: ["Russian"], population: 146171015, flag: "https://flagcdn.com/ru.svg" },
    { name: "South Africa", capital: "Pretoria", languages: ["Zulu", "Xhosa", "Afrikaans"], population: 59308690, flag: "https://flagcdn.com/za.svg" },
    { name: "Nepal", capital: "Kathmandu", languages: ["Nepali"], population: 29609623, flag: "https://flagcdn.com/np.svg" },
];
  const nameIcon = document.getElementById("name-icon");
const capitalIcon = document.getElementById("capital-icon");

let isNameAsc = true;
let isCapitalAsc = true;

  const cardSection = document.getElementById("country-cards");
  const searchInput = document.getElementById("search");
  const countTotal = document.getElementById("count-total");
  const sortNameBtn = document.getElementById("sort-name");
  const sortCapitalBtn = document.getElementById("sort-capital");
  const sortPopulationBtn = document.getElementById("sort-population");
  const popIcon = document.getElementById("pop-icon");
  const graphToggleBtn = document.getElementById("graph-toggle");
  const graphSection = document.getElementById("graph-section");
  const graphContainer = document.getElementById("graph");
  const countSearch = document.getElementById("count-search");

  let isAscending = true;
  let filteredCountries = [...countries];
  
  function displayCountries(data) {
    cardSection.innerHTML = "";
  
    if (data.length === 0) {
      cardSection.innerHTML = `<p style="font-size:18px; color:red; margin-top:20px;">❌ No countries found for your search.</p>`;
    } else {
      data.forEach(country => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${country.flag}" />
          <h4>${country.name}</h4>
          <p><strong>Capital:</strong> ${country.capital}</p>
          <p><strong>Languages:</strong> ${country.languages.join(", ")}</p>
          <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        `;
        cardSection.appendChild(card);
      });
    }
  
    countTotal.textContent = `Currently, we have 34 countries`;
  
    if (searchInput.value.trim()) {
      countSearch.classList.add("show");
      countSearch.textContent = `${data.length} countries satisfy the current search criteria`;
    } else {
      countSearch.classList.remove("show");
      countSearch.textContent = "";
    }
  }
  
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    filteredCountries = countries.filter(c =>
      c.name.toLowerCase().startsWith(query) ||
      c.capital.toLowerCase().startsWith(query) ||
      c.languages.join(" ").toLowerCase().includes(query)
    );
    displayCountries(filteredCountries);
  });
  
  sortNameBtn.addEventListener("click", () => {
    filteredCountries.sort((a, b) =>
      isNameAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    );
    nameIcon.textContent = isNameAsc ? "⬆" : "⬇";
    isNameAsc = !isNameAsc;
    displayCountries(filteredCountries);
  });
  
  sortCapitalBtn.addEventListener("click", () => {
    filteredCountries.sort((a, b) =>
      isCapitalAsc ? a.capital.localeCompare(b.capital) : b.capital.localeCompare(a.capital)
    );
    capitalIcon.textContent = isCapitalAsc ? "⬆" : "⬇";
    isCapitalAsc = !isCapitalAsc;
    displayCountries(filteredCountries);
  });
  
  
  sortPopulationBtn.addEventListener("click", () => {
    filteredCountries.sort((a, b) => isAscending ? a.population - b.population : b.population - a.population);
    isAscending = !isAscending;
    popIcon.textContent = isAscending ? "⬇" : "⬆";
    displayCountries(filteredCountries);
  });
  
 
  graphToggleBtn.addEventListener("click", () => {
    graphSection.classList.add("show");  
    drawGraph(); 
  
    setTimeout(() => {
      graphSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  });
  
  function drawGraph() {
    graphContainer.innerHTML = "";
  
    const top10 = [...countries]
      .sort((a, b) => b.population - a.population)
      .slice(0, 10);
  
    const maxPop = top10[0].population;
  
    top10.forEach(c => {
      const bar = document.createElement("div");
      bar.classList.add("bar");
  
      const nameSpan = document.createElement("span");
      nameSpan.className = "name";
      nameSpan.textContent = c.name;
  
      const wrapper = document.createElement("div");
      wrapper.classList.add("bar-inner-wrapper");
  
      const barInner = document.createElement("div");
      barInner.classList.add("bar-inner");
  
      const widthPercent = (c.population / maxPop) * 100;
      barInner.style.width = `${widthPercent}%`;
  
      const popValue = document.createElement("span");
      popValue.classList.add("bar-value");
      popValue.textContent = c.population.toLocaleString();
  
      wrapper.appendChild(barInner);
      bar.appendChild(nameSpan);
      bar.appendChild(wrapper);
      bar.appendChild(popValue);
      graphContainer.appendChild(bar);
    });
  }
  
  
  displayCountries(filteredCountries);
  
