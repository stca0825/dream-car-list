const modelFilter = document.getElementById("modelFilter");
const countryFilter = document.getElementById("countryFilter");
const yearFilter = document.getElementById("yearFilter");
const carListElement = document.getElementById("car-list");
const addCarForm = document.getElementById("add-car-form");

function getCars() {
  return JSON.parse(localStorage.getItem("dreamCars") || "[]");
}

function saveCars(cars) {
  localStorage.setItem("dreamCars", JSON.stringify(cars));
}

function renderCarList(cars) {
  carListElement.innerHTML = "";
  cars.forEach((car, index) => {
    const li = document.createElement("li");

    const carInfo = document.createElement("h3");
    carInfo.className = "car-info";
    carInfo.textContent = `${car.name} | ${car.model} | ${car.year} | ${car.country}`;
    if (car.gotten) {
      carInfo.classList.add("gotten");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = car.gotten || false;
    checkbox.addEventListener("change", () => {
      const allCars = getCars();
      allCars[index].gotten = checkbox.checked;
      saveCars(allCars);
      if (checkbox.checked) {
        carInfo.classList.add("gotten");
      } else {
        carInfo.classList.remove("gotten");
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      const allCars = getCars();
      allCars.splice(index, 1);
      saveCars(allCars);
      refresh();
    });

    li.appendChild(checkbox);
    li.appendChild(carInfo);
    li.appendChild(deleteBtn);
    carListElement.appendChild(li);
  });
}

function updateFilters(cars) {
  function fillFilter(filterEl, key) {
    const values = Array.from(new Set(cars.map((car) => car[key])));
    filterEl.innerHTML = `<option value="">All ${
      key.charAt(0).toUpperCase() + key.slice(1)
    }s</option>`;
    values.forEach((val) => {
      const option = document.createElement("option");
      option.value = val;
      option.textContent = val;
      filterEl.appendChild(option);
    });
  }

  fillFilter(modelFilter, "model");
  fillFilter(yearFilter, "year");
  fillFilter(countryFilter, "country");
}

function getFilteredCars(cars) {
  return cars.filter((car) => {
    return (
      (!modelFilter.value || car.model === modelFilter.value) &&
      (!yearFilter.value || String(car.year) === yearFilter.value) &&
      (!countryFilter.value || car.country === countryFilter.value)
    );
  });
}

function refresh() {
  const cars = getCars();
  updateFilters(cars);
  renderCarList(getFilteredCars(cars));
}

addCarForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("car-name").value.trim();
  const model = document.getElementById("car-model").value.trim();
  const year = document.getElementById("car-year").value.trim();
  const country = document.getElementById("car-country").value.trim();
  if (name && model && year && country) {
    const cars = getCars();
    cars.push({ name, model, year, country });
    saveCars(cars);
    addCarForm.reset();
    refresh();
  }
});

modelFilter.addEventListener("change", refresh);
yearFilter.addEventListener("change", refresh);
countryFilter.addEventListener("change", refresh);

window.addEventListener("DOMContentLoaded", refresh);
