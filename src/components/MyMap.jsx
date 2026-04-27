import React, { useState } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import CountryData from "../data/countries.json";
import "leaflet/dist/leaflet.css";

const MyMap = () => {
  const [randomColor, setRandomColor] = useState("green");

  const position = [20, 100];

  const OnCOuntryClick = (e) => {
    e.target.setStyle({
      fillColor: randomColor,
      color: "green",
      fillOpacity: 1,
    });
  };

  const countryStyle = () => ({
    fillColor: "red",
    fillOpacity: 0.7,
    color: "#374151",
    weight: 2,
  });

  const onEachCounty = (country, layer) => {
    const countryName = country.properties.name;
    layer.bindPopup(countryName);

    layer.options.fillOpacity = Math.random();

    layer.on({
      click: OnCOuntryClick,
    });
  };
  return (
    <div className="flex flex-col h-screen p-4">
      <h1 className="text-center p-4 text-2xl font-bold">My Map</h1>
      <MapContainer
        className="flex-1 w-full bg-white!"
        zoom={2}
        center={position}
      >
        <GeoJSON
          style={countryStyle}
          data={CountryData.features}
          onEachFeature={onEachCounty}
        />
      </MapContainer>
      <input
        type="color"
        onChange={(e) => setRandomColor(e.target.value)}
        value={randomColor}
      />
    </div>
  );
};

export default MyMap;
