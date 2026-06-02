import { useRef, useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import DraggableMarker from "./DraggableMarker";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// Pulsing current location icon using Tailwind
const pulseIcon = new L.DivIcon({
  className: "",
  iconSize: [20, 20],
  html: `
    <div class="relative flex justify-center items-center">
      <div class="absolute w-5 h-5 rounded-full bg-blue-500 animate-ping opacity-75"></div>
      <div class="w-3 h-3 rounded-full bg-blue-600 border border-white"></div>
    </div>
  `,
});

function RecenterMap({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], map.getZoom(), { duration: 1.5 });
    }
  }, [lat, lng, map]);
  return null;
}

export default function LocationPickerMap({ lat, lng, onLocationChange, showModal }) {
  const mapRef = useRef(null);
  const [currentLocation, setCurrentLocation] = useState([lat, lng]);

  useEffect(() => {
    if (showModal && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCurrentLocation([latitude, longitude]);
        },
        (err) => console.warn("Could not get current location", err)
      );
    }
  }, [showModal]);

  useEffect(() => {
    if (mapRef.current && showModal) {
      setTimeout(() => mapRef.current.invalidateSize(), 300);
    }
  }, [showModal]);

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          onLocationChange(latitude, longitude);
          setCurrentLocation([latitude, longitude]);
        },
        (err) => alert("Could not fetch current location")
      );
    } else {
      alert("Geolocation not supported");
    }
  };

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[lat, lng]}
        zoom={15}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
        whenCreated={(map) => (mapRef.current = map)}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Pulsing Current Location Marker */}
        {currentLocation && <Marker position={currentLocation} icon={pulseIcon} />}

        {/* Draggable Marker */}
        <DraggableMarker
          position={[lat, lng]}
          onChange={onLocationChange}
          isCurrent={false}
        />

        <RecenterMap lat={lat} lng={lng} />
      </MapContainer>

      {/* Current Location Button */}
      <button
        onClick={handleUseCurrentLocation}
        className="absolute bottom-4 right-4 !bg-white shadow px-3 py-2 rounded-full hover:bg-gray-100 z-10"
      >
        📍 My Location
      </button>
    </div>
  );
}