import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import h337 from "heatmap.js";
import "leaflet/dist/leaflet.css";

const HeatmapLayer = ({ data }) => {
    const map = useMap();

    useEffect(() => {
        if (!map || !map.getContainer()) return;

        map.whenReady(() => {
            const heatmapInstance = h337.create({
                container: map.getContainer(),
                radius: 30,
                maxOpacity: 0.6,
                blur: 0.85,
                gradient: { 0.3: "blue", 0.5: "lime", 0.7: "yellow", 1.0: "red" },
            });

            const heatmapData = {
                max: 10,
                data: data.map(([lat, lng, value]) => {
                    const point = map.latLngToContainerPoint([lat, lng]);
                    return { x: point.x, y: point.y, value };
                }),
            };

            heatmapInstance.setData(heatmapData);
        });

        return () => map.getContainer().innerHTML = "";
    }, [map, data]);

    return null;
};

const heatmapData = [
    [18.5204, 73.8567, 8],
    [18.5300, 73.8500, 10],
    [18.5150, 73.8550, 5],
];

const Heatmap = () => {
    return (
        <div className="heatmap-container">
            <h2>Water Usage Heatmap</h2>
            <MapContainer center={[18.5204, 73.8567]} zoom={13} className="map-container">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <HeatmapLayer data={heatmapData} />
            </MapContainer>
        </div>
    );
};

export default Heatmap;
