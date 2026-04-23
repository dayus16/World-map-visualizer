import React, { useState } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import CountryData from "../data/countries.json";
import "leaflet/dist/leaflet.css";

const MyMap = () => {
  const [randomColor, setRandonColor] = useState("green");
  const [selectedCountry, setSelectedCountry] = useState(null);

  const position = [20, 100];
  const countryStyle = (feature) => ({
    fillColor:
      selectedCountry === feature.properties.name ? randomColor : "#e5e7eb",
    fillOpacity: 0.7,
    color: "#374151",
    weight: 2,
  });

  const onEachCounty = (country, layer) => {
    const countryName = country.properties.name;
    layer.bindPopup(countryName);

    layer.on({
      click: () => {
        setSelectedCountry(countryName);
      },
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
        onChange={(e) => setRandonColor(e.target.value)}
        value={randomColor}
      />
    </div>
  );
};

export default MyMap;
