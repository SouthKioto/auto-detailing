import { MapContainer, TileLayer, Popup, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import pinIcon from "../img/map_pin.svg";

import L from "leaflet";

const POSITION: [number, number] = [49.826132123112686, 19.635675587063858];
const MAPS_URL = "https://maps.app.goo.gl/9DZGFR5u6A3zMkY87";

const customIcon = L.icon({
  iconUrl: pinIcon,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

export const Map = () => {
  return (
    <div className="mx-auto mt-7 w-full max-w-[1180px] px-4 sm:px-6">
      <div className="rounded-[10px] bg-gradient-primary p-0.5">
        <div className="p-0.5 rounded-md h-[300px] sm:h-[400px] md:h-[520px]">
          <MapContainer
            center={POSITION}
            zoom={15}
            scrollWheelZoom={false}
            style={{ height: "100%", width: "100%", zIndex: 0 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker
              position={POSITION}
              icon={customIcon}
              alt="Auto Detailing Jarosz – Stryszów 142"
              eventHandlers={{
                add: (e) => {
                  e.target.openPopup();
                },
              }}
            >
              <Popup autoClose={false} closeOnClick={false}>
                <p>Tutaj nas znajdziesz :)</p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  <p className="font-bold underline">Stryszów 142, 34-146</p>
                </a>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>

      {/* Pasek z adresem, godzinami i trasą */}
      <div className="mt-4.5 flex flex-wrap items-center justify-between gap-x-7 gap-y-4 rounded-[10px] border border-primary-600/30 bg-[rgba(10,16,22,0.7)] px-5 py-4 text-[15px] text-[#E2E8EE]">
        <span className="flex items-center gap-2.5">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Stryszów 142, 34-146
        </span>
        <span className="flex items-center gap-2.5 text-[#A9B4C0]">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          Pn–Pt 8:00–18:00 · Sob 9:00–14:00
        </span>
        <div className="ml-1.5 -skew-x-12 rounded-md bg-gradient-primary p-0.5">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center rounded-[5px] bg-navy px-5.5 font-semibold text-primary-500 no-underline [text-shadow:0_1.2px_1.2px_rgba(0,0,0,.8)] transition-colors hover:bg-[#16293B] hover:text-primary-300"
          >
            <span className="skew-x-12">Wyznacz trasę</span>
          </a>
        </div>
      </div>
    </div>
  );
};
