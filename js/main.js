 let inputsearch=document.getElementById("input");

 weather(); // جرّب تدعّي الـ function بنفسك  منساش اني لازم اعمله طول عشان تظهر قبل الكتابه 

inputsearch.addEventListener("input",()=>{
    weather(inputsearch.value)
})
let fullData = {};
async function weather(city="بني سويف") {
    try {
            let response= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=02e1421309224943b0a134945252407&q=${city}&days=3`);
            if (response.ok) {

                let moh=await response.json();
                fullData = moh;
                displaydate()


            }

        
    } catch (error) {
            alert(error);

    }

    
}

function displaydate() {
  let cartona = "";
  let days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

  let today = new Date(fullData.forecast.forecastday[0].date);
  let dayName1 = days[today.getDay()];
  cartona += `
    <div class="col-md-4 mb-4">
      <div class="card weather-card h-100 p-4 rounded-4 border-0 shadow bg-dark text-white">
        <div class="d-flex justify-content-between">
          <span>${dayName1}</span>
          <span>${fullData.forecast.forecastday[0].date}</span>
        </div>
        <h5 class="mt-3">${fullData.location.name}</h5>
        <h1 class="display-4 fw-bold">${fullData.current.temp_c}°C</h1>
        <img src="https:${fullData.current.condition.icon}" alt="weather" width="40" class="my-2">
        <a href="#" class="text-info text-decoration-none">${fullData.current.condition.text}</a>
        <div class="mt-3 d-flex justify-content-between flex-wrap text-secondary fs-6">
          <span><i class="fas fa-tint"></i> 20%</span>
          <span><i class="fas fa-wind"></i> 18km/h</span>
          <span><i class="fas fa-compass"></i> East</span>
        </div>
      </div>
    </div>
  `;

  let day2 = new Date(fullData.forecast.forecastday[1].date);
  let dayName2 = days[day2.getDay()];
  cartona += `
    <div class="col-md-4 mb-4">
      <div class="card weather-card h-100 p-4 rounded-4 border-0 shadow bg-dark text-white text-center d-flex flex-column justify-content-between">
        <div>
          <div class="text-center fw-bold mb-2">${dayName2}</div>
          <img src="https:${fullData.forecast.forecastday[1].day.condition.icon}" alt="weather" width="40" class="my-2">
          <h3 class="fw-bold mt-3">${fullData.forecast.forecastday[1].day.maxtemp_c}°C</h3>
          <div>${fullData.forecast.forecastday[1].day.mintemp_c}°</div>
          <a href="#" class="text-info text-decoration-none mt-1">${fullData.forecast.forecastday[1].day.condition.text}</a>
        </div>
      </div>
    </div>
  `;

  let day3 = new Date(fullData.forecast.forecastday[2].date);
  let dayName3 = days[day3.getDay()];
  cartona += `
    <div class="col-md-4 mb-4">
      <div class="card weather-card h-100 p-4 rounded-4 border-0 shadow bg-dark text-white text-center d-flex flex-column justify-content-between">
        <div>
          <div class="text-center fw-bold mb-2">${dayName3}</div>
          <img src="https:${fullData.forecast.forecastday[2].day.condition.icon}" alt="weather" width="40" class="my-2">
          <h3 class="fw-bold mt-3">${fullData.forecast.forecastday[2].day.maxtemp_c}°C</h3>
          <div>${fullData.forecast.forecastday[2].day.mintemp_c}°</div>
          <a href="#" class="text-info text-decoration-none mt-1">${fullData.forecast.forecastday[2].day.condition.text}</a>
        </div>
      </div>
    </div>
  `;

  document.getElementById("row").innerHTML = cartona;
}

