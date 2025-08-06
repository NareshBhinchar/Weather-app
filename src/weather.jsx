import React, { useState } from "react";

export default function Weather() {
  let [city, setCity] = useState("");
  let [weatherData, setWeatherData] = useState(null);

  let getWeather = async (event, customCity = null) => {
    if (event) event.preventDefault();
    let targetCity = customCity || city;
    if (!targetCity) return;

    let apiKey = "4d8fb5b93d4af21d66a2948710284366";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${targetCity}&appid=${apiKey}&units=metric`;

    let res = await fetch(url);
    let data = await res.json();
    setWeatherData(data);
  };

  let cityNameDefined = [
    "Delhi",
    "Mumbai",
    "Jaipur",
    "Bangalore",
    "Kolkata",
    "Jodhpur",
    "Raipur",
    "Chennai",
    "Hyderabad",
  ];

  return (
    <>
      <div className="min-h-screen bg-[skyblue] flex flex-col items-center px-2">
        <div className="w-full max-w-xl mt-10">
          <form
            onSubmit={getWeather}
            className="flex flex-col sm:flex-row items-center gap-4 w-full"
          >
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name"
              className="py-3 rounded-xl bg-white w-full text-lg px-4 shadow-sm focus:outline-none"
            />
            <button className="py-3 rounded-xl bg-white px-8 shadow-md hover:bg-gray-100 transition-colors text-lg w-full sm:w-auto">
              Search
            </button>
          </form>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 w-full max-w-xl">
          {cityNameDefined.map((cityName) => (
            <button
              key={cityName}
              onClick={() => getWeather(null, cityName)}
              className="text-base sm:text-lg py-2 px-4 bg-pink-200 cursor-pointer rounded-xl shadow hover:bg-pink-300 transition-colors"
            >
              {cityName}
            </button>
          ))}
        </div>

        {weatherData && weatherData.cod === 200 && (
          <div className="w-full max-w-2xl bg-white p-6 sm:p-8 rounded-xl shadow-lg mt-8 flex flex-col items-center">
            <h2 className="text-2xl sm:text-3xl font-bold border-b-2 pb-2 mb-6 w-full text-center">
              {weatherData.name}
            </h2>
            <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6 w-full mb-6">
              <div className="p-4 sm:p-6 rounded-lg bg-gray-50 flex-1 min-w-[220px] text-center border">
                <p className="text-xl sm:text-2xl font-semibold mb-2">
                  Temperature: {weatherData.main.temp} °C
                </p>
                <p className="text-base sm:text-lg mb-2">
                  Min: {weatherData.main.temp_min} °C / Max:{" "}
                  {weatherData.main.temp_max} °C
                </p>
                <p className="text-base sm:text-lg">
                  Humidity: {weatherData.main.humidity}%
                </p>
              </div>
              <div className="p-4 sm:p-6 rounded-lg bg-gray-50 flex-1 min-w-[220px] text-center border">
                <p className="text-base sm:text-lg mb-2">
                  Visibility: {weatherData.visibility} m
                </p>
                <p className="text-base sm:text-lg mb-2">
                  Timezone: UTC {weatherData.timezone >= 0 ? "+" : ""}
                  {weatherData.timezone / 3600}
                </p>
                <p className="text-base sm:text-lg">
                  Wind Speed: {weatherData.wind.speed} m/s
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border-t pt-6 w-full justify-center">
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt="weather icon"
                className="w-20 h-20 sm:w-24 sm:h-24"
              />
              <p className="capitalize text-lg sm:text-xl font-medium mt-2 sm:mt-0">
                {weatherData.weather[0].description}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
