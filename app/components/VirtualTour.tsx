
"use client";

import { useEffect, useRef, useState } from "react";
import { Viewer } from "@photo-sphere-viewer/core";

const rooms = [
  {
    name: "Living Room",
    image: "/living-room.jpg",
  },
  {
    name: "Master Bedroom",
    image:
      "https://photo-sphere-viewer-data.netlify.app/assets/sphere-small.jpg",
  },
];
export default function VirtualTour() {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [activeRoom, setActiveRoom] = useState(0);

  useEffect(() => {
    if (!viewerRef.current) return;

    const viewer = new Viewer({
      container: viewerRef.current,
      panorama: rooms[activeRoom].image,
      navbar: ["zoom", "fullscreen"],
      mousemove: true,
      mousewheel: true,
      defaultZoomLvl: 0,
    });

    return () => {
      viewer.destroy();
    };
  }, [activeRoom]);

  return (
    <section className="bg-[#081522] text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <p className="text-[#d9b878] text-xs tracking-[0.3em]">
          EXPLORE EVERY CORNER
        </p>

        <h2 className="text-4xl font-light mt-4">
          Virtual 360° Experience
        </h2>

        <p className="text-gray-400 mt-4">
          Explore our interiors with an immersive panoramic view.
        </p>

        <div className="flex gap-4 mt-8 mb-6">
          {rooms.map((room, index) => (
            <button
              key={room.name}
              onClick={() => setActiveRoom(index)}
              className={`px-6 py-3 text-sm border transition ${
                activeRoom === index
                  ? "bg-[#d9b878] text-[#081522] border-[#d9b878]"
                  : "border-white/20 text-white"
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>

        <div
          ref={viewerRef}
          className="w-full h-[450px] border border-white/10"
        />

        <p className="text-gray-500 text-xs mt-4 text-center">
          DRAG TO LOOK AROUND · USE SCROLL TO ZOOM
        </p>
      </div>
    </section>
  );
}
