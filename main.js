const weatherOutlook = document.querySelector(".weather-outlook");
let city = "";

document.querySelector(".button").addEventListener("click", (e) => {
  preventReload(e);
  const input = city;
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input}/yesterday/tomorrow?
  unitGroup=metric&key=XMH966WGDE7DGH3746E9YGYB9`;

  getWeather(url);
});

function preventReload(e) {
  city = document.querySelector("#search").value;
  e.preventDefault();
  document.querySelector("#search").value = null;
}

async function getWeather(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.log(
        `HTTP error! Status: ${response.status}, Status Text: ${response.statusText}, URL: ${response.url}`,
      );
      return;
    }
    const result = await response.json();
    const hourlyWeather = [];
    const date = new Date(Date.now());

    for (let i = 0; i < result.days.length; i++) {
      let j = 0;
      let end = result.days[i].hours.length;
      if (i === 0) {
        j = Number(date.getHours());
      } else if (i === 1) {
        j = 0;
      } else {
        j = 0;
        end = Number(date.getHours()) + 1;
      }

      while (j < end) {
        hourlyWeather.push(result.days[i].hours[j]);
        j++;
      }
    }

    renderCurrentOutlook(result);
    renderHourlyOutlook(hourlyWeather);
  } catch (error) {
    console.log(`HTTP error occured: ${error.message}`);
  }
}

function renderCurrentOutlook(data) {
  weatherOutlook.innerHTML =
    "<section class='current-weather'>" +
    "<h2 class='location'></h2>" +
    "<p class='temp'></p>" +
    "<p class='wind'></p>" +
    "<p class='rain'></p>" +
    "<p class='condition'></p>" +
    "</section>";
  document.querySelector(".location").textContent = data.address;
  document.querySelector(".temp").textContent = data.currentConditions.temp;
  document.querySelector(".rain").textContent =
    data.currentConditions.precipprob;
  document.querySelector(".wind").textContent =
    data.currentConditions.windspeed;
  document.querySelector(".condition").textContent =
    data.currentConditions.conditions;
}

function renderHourlyOutlook(data) {
  weatherOutlook.innerHTML += "<section class='hourly-outlook'></section>";
  const hourlyOutlook = document.querySelector(".hourly-outlook");
  for (let i = 0; i < data.length; i++) {
    hourlyOutlook.innerHTML += `<section><p class='time'>${data[i].datetime}</p><p class='temperature'>${data[i].temp}</p><p class='rainp'>${data[i].precipprob}</p><p class='windspeed'>${data[i].windspeed}</p><p class='condi'>${data[i].conditions}</p></section>`;
  }
}
