"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

export default function MapPicker({ control }) {
  const { setValue, watch } = useFormContext();
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Watch latitude và longitude từ form
  const latitude = watch("latitude");
  const longitude = watch("longitude");

  // Load Leaflet từ CDN
  useEffect(() => {
    // Kiểm tra nếu đã load rồi thì không load lại
    if (window.L) {
      setMapLoaded(true);
      return;
    }

    // Load CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    link.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
    link.crossOrigin = "";
    document.head.appendChild(link);

    // Load JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
    script.crossOrigin = "";
    script.onload = () => {
      // Fix cho icon marker
      delete window.L.Icon.Default.prototype._getIconUrl;
      window.L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
      setMapLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      if (link.parentNode) link.parentNode.removeChild(link);
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  // Khởi tạo map
  useEffect(() => {
    if (!mapLoaded || !window.L || map) return;

    const defaultLat = 10.796427317494299;
    const defaultLng = 106.72639460578407;

    const mapInstance = window.L.map("map", {
      center: [defaultLat, defaultLng],
      zoom: 15,
      zoomControl: true,
    });

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(mapInstance);

    // Thêm marker mặc định
    const markerInstance = window.L.marker([defaultLat, defaultLng], {
      draggable: true,
    }).addTo(mapInstance);

    // Xử lý kéo marker
    markerInstance.on("dragend", function (e) {
      const pos = e.target.getLatLng();
      setValue("latitude", pos.lat.toFixed(6), { shouldValidate: true });
      setValue("longitude", pos.lng.toFixed(6), { shouldValidate: true });
    });

    // Xử lý click trên map
    mapInstance.on("click", function (e) {
      const pos = e.latlng;
      markerInstance.setLatLng([pos.lat, pos.lng]);
      setValue("latitude", pos.lat.toFixed(6), { shouldValidate: true });
      setValue("longitude", pos.lng.toFixed(6), { shouldValidate: true });
    });

    setMap(mapInstance);
    setMarker(markerInstance);

    return () => {
      mapInstance.remove();
    };
  }, [mapLoaded, setValue]);

  // Cập nhật marker khi nhập tọa độ thủ công
  useEffect(() => {
    if (!marker || !map) return;

    const lat = parseFloat(latitude);
    const lng = parseFloat(longitude);

    if (!isNaN(lat) && !isNaN(lng)) {
      marker.setLatLng([lat, lng]);
      map.setView([lat, lng], 15);
    }
  }, [latitude, longitude, marker, map]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Chọn Vị Trí Trên Bản Đồ
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={control}
            name="latitude"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vĩ độ (Latitude)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    type="number"
                    step="any"
                    placeholder="10.8231"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="longitude"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kinh độ (Longitude)</FormLabel>
                <FormControl>
                  <input
                    {...field}
                    type="number"
                    step="any"
                    placeholder="106.6297"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="relative">
          <div
            id="map"
            className="w-full h-96 rounded-lg border border-border overflow-hidden"
            style={{ minHeight: "384px" }}
          />

          {!mapLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-muted-foreground">Đang tải bản đồ...</p>
            </div>
          )}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
          <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-1">
            💡 Hướng dẫn sử dụng:
          </p>
          <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1 ml-4">
            <li>• Click vào bản đồ để đặt marker</li>
            <li>• Kéo marker để điều chỉnh vị trí</li>
            <li>• Hoặc nhập tọa độ trực tiếp vào ô Vĩ độ/Kinh độ</li>
            <li>• Cuộn chuột để zoom, kéo để di chuyển bản đồ</li>
          </ul>
        </div>

        {latitude && longitude && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
            <p className="text-sm text-green-800 dark:text-green-300">
              ✓ Vị trí đã chọn:{" "}
              <span className="font-mono">
                {parseFloat(latitude).toFixed(6)},{" "}
                {parseFloat(longitude).toFixed(6)}
              </span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
