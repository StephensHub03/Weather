import React from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Mapdetails = () => {
  const apiKey = "a5e0a66950c6c4887b9779c628700760";

  return (
    <div className="bg-yellow-100/80 border-2 border-yellow-400 shadow-2xl w-full h-[350px] rounded-2xl overflow-hidden mt-6 p-3">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-yellow-800">
          🌍 Live Weather Map
        </h2>
        <span className="text-sm text-yellow-700 italic">
          Data from OpenWeatherMap
        </span>
      </div>

      {/* Map */}
      <div className="rounded-xl overflow-hidden h-full">
        <MapContainer
          center={[20, 80]}
          zoom={4}
          style={{ height: "100%", width: "100%" }}
        >
          {/* Base map */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />

          {/* Clouds overlay */}
          <TileLayer
            url={`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${apiKey}`}
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
          />

          {/* Precipitation overlay */}
          <TileLayer
            url={`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${apiKey}`}
            attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
          />
        </MapContainer>
      </div>
    </div>
  );
};

export default Mapdetails;
