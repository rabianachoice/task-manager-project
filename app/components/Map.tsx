"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icon on Next.js
const icon = L.icon({
    iconUrl: "/marker.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

function SetViewOnClick({ coords }: { coords: [number, number] | null }) {
    const map = useMap();
    if (coords) map.setView(coords, 13);
    return null;
}

export default function LeafletMap() {
    const [currentPos, setCurrentPos] = useState<[number, number] | null>(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setCurrentPos([latitude, longitude]);
            },
            (err) => {
                console.error(err);
                alert("Unable to retrieve your location");
            }
        );
    }, []);

    return (
        <div style={{ height: "400px", width: "100%" }}>
            <MapContainer
                center={currentPos || [33.6844, 73.0479]}
                zoom={13}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {currentPos && (
                    <Marker position={currentPos} icon={icon}>
                        <Popup>Your current location</Popup>
                    </Marker>
                )}

                <SetViewOnClick coords={currentPos} />
            </MapContainer>
        </div>
    );
}
