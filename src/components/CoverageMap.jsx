import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";

// Fix default marker icon issue in Vite
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ✅ Dhaka coordinates (lat, lng)
const DHAKA = [23.8103, 90.4125];

export default function CoverageMap() {
  return (
    <div className="h-72 md:h-80 w-full">
      <MapContainer
        center={DHAKA}
        zoom={12}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={DHAKA}>
          <Popup>
            <div className="font-semibold">Dhaka City Center</div>
            <div className="text-xs opacity-70">Lat: 23.8103, Lng: 90.4125</div>
          </Popup>
        </Marker>

        {/* Optional: coverage radius visualization (10km) */}
        <Circle center={DHAKA} radius={10000} />
      </MapContainer>
    </div>
  );
}
