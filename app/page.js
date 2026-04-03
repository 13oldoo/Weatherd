"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = () => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=0a9b1d70e2d449a7fcadd8c7ceaaade5`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setWeather(data);
      });
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5 bg-[url('/uul.jpg')] bg-cover bg-center">
      <input
        className="bg-blue-200 rounded-full p-2"
        placeholder="Write City name..."
        onChange={(e) => setCity(e.target.value)}
      />

      <button
        className="px-6 py-2 bg-blue-400 rounded-full text-white"
        onClick={getWeather}
      >
        Click
      </button>

      {weather && weather.main && (
        <h1 className="text-black text-2xl">
          Temperature: {weather.main.temp}°C
        </h1>
      )}
      {weather && weather.weather && (
  <h1 className="text-black outline-solid text-2xl">
    Sky: {weather.weather[0].description} 
  </h1>
)}
    </div>
  );
}