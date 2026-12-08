"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { useState } from "react";
import VirtualTour from "./components/VirtualTour";
function Tower({
  position,
  floors,
  selectedFloor,
}: {
  position: [number, number, number];
  floors: number;
  selectedFloor: number;
}) {
  return (
    <group position={position}>
      {Array.from({ length: floors }, (_, i) => {
  const floorNumber = i + 1;
  const isSelected = floorNumber === selectedFloor;

  return (
        <group key={i} position={[0, i * 0.38, 0]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2.5, 0.34, 1.8]} />
            <meshStandardMaterial
              color={isSelected ? "#d9b878" : "#172d40"}
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>

          <mesh position={[0, 0.03, 0.92]}>
            <boxGeometry args={[2.2, 0.25, 0.035]} />
            <meshStandardMaterial
             color={isSelected ? "#fff0b8" : "#d9b878"}
              emissive="#9b7540"
              emissiveIntensity={0.25}
            />
          </mesh>
        </group>
           );
    })}

      <mesh position={[0, floors * 0.19, 0]}>
        <boxGeometry args={[2.65, 0.12, 1.95]} />
        <meshStandardMaterial color="#c6a46a" metalness={0.7} />
      </mesh>
    </group>
  );
}

function BuildingScene({ selectedFloor }: { selectedFloor: number }) {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 7]} intensity={2} />
      <pointLight position={[-5, 5, 5]} intensity={1} color="#d9b878" />

      <group position={[0, -2.2, 0]}>
        <Tower position={[-1.6, 0, 0]} floors={12} selectedFloor={selectedFloor} />
<Tower position={[1.6, 0.8, -0.3]} floors={15} selectedFloor={selectedFloor} />
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[7, 0.25, 4]} />
          <meshStandardMaterial color="#243b38" />
        </mesh>

        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[8, 0.25, 5]} />
          <meshStandardMaterial color="#8b7655" />
        </mesh>
      </group>

      <ContactShadows
        position={[0, -2.65, 0]}
        opacity={0.5}
        scale={12}
        blur={2}
      />

      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={6}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export default function Home() {
  const [selectedFloor, setSelectedFloor] = useState(10);
  const [selectedApartment, setSelectedApartment] = useState("01");

  const apartments = [
    {
      id: "01",
      type: "2 BHK",
      area: "1250 sq.ft",
      beds: 2,
      baths: 2,
      balconies: 1,
      status: "Available",
    },
    {
      id: "02",
      type: "3 BHK",
      area: "1650 sq.ft",
      beds: 3,
      baths: 2,
      balconies: 2,
      status: "Available",
    },
    {
      id: "03",
      type: "3 BHK",
      area: "1850 sq.ft",
      beds: 3,
      baths: 3,
      balconies: 2,
      status: "Reserved",
    },
  ];

  return (
    <main className="min-h-screen bg-[#081522] text-white">
      <nav className="flex items-center justify-between px-6 md:px-14 py-6 border-b border-white/10">
        <div>
          <h1 className="text-xl tracking-[0.25em] text-[#d9b878]">
            AURELIA
          </h1>
          <p className="text-[9px] tracking-[0.4em] text-gray-400">
            HEIGHTS
          </p>
        </div>

        <div className="hidden md:flex gap-10 text-sm text-gray-300">
          <a href="#about" className="hover:text-[#d9b878]">About</a>
          <a href="#residences" className="hover:text-[#d9b878]">Residences</a>
          <a href="#contact" className="hover:text-[#d9b878]">Contact</a>
        </div>

        <a
          href="#contact"
          className="border border-[#d9b878] px-5 py-3 text-xs tracking-wider text-[#d9b878] hover:bg-[#d9b878] hover:text-[#081522] transition"
        >
          BOOK A VIEWING
        </a>
      </nav>

      <section className="grid md:grid-cols-2 min-h-[650px] items-center px-6 md:px-14 py-10">
        <div className="z-10">
          <p className="text-[#d9b878] tracking-[0.35em] text-xs mb-7">
            AN EXTRAORDINARY WAY OF LIVING
          </p>

          <h2 className="text-5xl md:text-7xl font-light leading-tight">
            Beyond
            <br />
            <span className="text-[#d9b878] italic">Ordinary.</span>
          </h2>

          <p className="mt-7 text-gray-400 max-w-md leading-7">
            Discover a new perspective on luxury living.
            Two iconic towers, thoughtfully designed spaces,
            and a lifestyle above the expected.
          </p>

          <div className="flex gap-4 mt-10">
            <a
              href="#residences"
              className="bg-[#d9b878] text-[#081522] px-7 py-4 text-xs tracking-widest font-semibold"
            >
              EXPLORE RESIDENCES
            </a>
            <a
              href="#about"
              className="border border-white/30 px-7 py-4 text-xs tracking-widest"
            >
              DISCOVER MORE
            </a>
          </div>

          <div className="flex gap-12 mt-16 border-t border-white/10 pt-7">
            <div>
              <h3 className="text-2xl text-[#d9b878]">15</h3>
              <p className="text-xs text-gray-400 mt-1">LUXURY LEVELS</p>
            </div>
            <div>
              <h3 className="text-2xl text-[#d9b878]">2</h3>
              <p className="text-xs text-gray-400 mt-1">ICONIC TOWERS</p>
            </div>
            <div>
              <h3 className="text-2xl text-[#d9b878]">360°</h3>
              <p className="text-xs text-gray-400 mt-1">LIVING EXPERIENCE</p>
            </div>
          </div>
        </div>

        <div className="h-[480px] md:h-[620px] w-full cursor-grab">
          <Canvas camera={{ position: [7, 5, 9], fov: 40 }}>
            <BuildingScene selectedFloor={selectedFloor} />
          </Canvas>
          <p className="text-center text-xs tracking-widest text-gray-500 mt-2">
            DRAG TO EXPLORE THE ARCHITECTURE
          </p>
        </div>
      </section>

      <section
        id="about"
        className="text-center py-20 border-t border-white/10"
      >
        <p className="text-[#d9b878] tracking-[0.3em] text-xs">
          A NEW STANDARD OF LIVING
        </p>
        <h2 className="text-3xl md:text-4xl font-light mt-5">
          Where elegance meets possibility
        </h2>
        <p className="text-gray-400 mt-5 max-w-xl mx-auto px-5 leading-7">
          Experience carefully imagined residences,
          timeless architecture and spaces created
          around the art of living well.
        </p>
      </section>

     <section id="residences" className="py-20 px-6 bg-[#102231] text-center">
  <p className="text-[#d9b878] tracking-widest text-xs">
    YOUR FUTURE HOME
  </p>

  <h2 className="text-3xl font-light mt-4">
    Explore the residences
  </h2>

  <p className="text-gray-400 mt-4">
    Select a floor to explore your future home.
  </p>

  <div className="flex flex-wrap justify-center gap-3 mt-10 max-w-3xl mx-auto">
    {Array.from({ length: 15 }, (_, i) => i + 1).map((floor) => (
      <button
        key={floor}
        onClick={() => setSelectedFloor(floor)}
        className={`w-14 h-14 border text-sm transition ${
          selectedFloor === floor
            ? "bg-[#d9b878] text-[#081522] border-[#d9b878]"
            : "border-white/20 text-white hover:border-[#d9b878]"
        }`}
      >
        {floor}
      </button>
    ))}
  </div>

  <div className="mt-8">
    <p className="text-[#d9b878] text-xl">
      Level {selectedFloor}
    </p>
    <p className="text-gray-400 text-sm mt-2">
      Selected floor of Aurelia Heights
    </p>
    <div className="max-w-6xl mx-auto mt-14">
  <h3 className="text-2xl font-light mb-8">
    Apartments on Level {selectedFloor}
  </h3>

  <div className="grid md:grid-cols-3 gap-6">
    {apartments.map((apartment) => (
      <div
        key={apartment.id}
        onClick={() => setSelectedApartment(apartment.id)}
        className={`text-left p-7 border cursor-pointer transition ${
          selectedApartment === apartment.id
            ? "border-[#d9b878] bg-[#1b3040]"
            : "border-white/10 bg-[#081522]"
        }`}
      >
        <p className="text-[#d9b878] text-xs tracking-widest">
          APARTMENT {selectedFloor}{apartment.id}
        </p>

        <h4 className="text-2xl mt-5">
          {apartment.type}
        </h4>

        <p className="text-gray-400 mt-2">
          {apartment.area}
        </p>

        <div className="grid grid-cols-3 gap-2 mt-7 text-center">
          <div>
            <p className="text-lg">{apartment.beds}</p>
            <p className="text-xs text-gray-500">Beds</p>
          </div>

          <div>
            <p className="text-lg">{apartment.baths}</p>
            <p className="text-xs text-gray-500">Baths</p>
          </div>

          <div>
            <p className="text-lg">{apartment.balconies}</p>
            <p className="text-xs text-gray-500">Balconies</p>
          </div>
        </div>

        <p className={`mt-7 text-xs tracking-widest ${
          apartment.status === "Available"
            ? "text-green-400"
            : "text-orange-300"
        }`}>
          {apartment.status.toUpperCase()}
        </p>

        <p className="text-[#d9b878] text-xs mt-5">
          VIEW APARTMENT →
        </p>
      </div>
    ))}
  </div>
</div>
<div className="max-w-5xl mx-auto mt-20 text-left">
  <div className="border-b border-white/10 pb-6 mb-8">
    <p className="text-[#d9b878] text-xs tracking-widest">
      APARTMENT DETAILS
    </p>

    <h3 className="text-3xl font-light mt-3">
      Apartment {selectedFloor}{selectedApartment}
    </h3>

    <p className="text-gray-400 mt-2">
      Explore your future home with a detailed room layout.
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-10 items-center">
    <div className="bg-[#e8dfcf] text-[#172d40] p-5 rounded-sm">
      <div className="grid grid-cols-2 gap-2">
        <div className="border-2 border-[#172d40] p-8 text-center">
          <p className="font-semibold">BEDROOM 1</p>
          <p className="text-xs mt-2">12 × 14 ft</p>
        </div>

        <div className="border-2 border-[#172d40] p-8 text-center">
          <p className="font-semibold">BEDROOM 2</p>
          <p className="text-xs mt-2">11 × 12 ft</p>
        </div>

        <div className="col-span-2 border-2 border-[#172d40] p-10 text-center">
          <p className="font-semibold">LIVING & DINING</p>
          <p className="text-xs mt-2">18 × 16 ft</p>
        </div>

        <div className="border-2 border-[#172d40] p-6 text-center">
          <p className="font-semibold">KITCHEN</p>
          <p className="text-xs mt-2">10 × 9 ft</p>
        </div>

        <div className="border-2 border-[#172d40] p-6 text-center">
          <p className="font-semibold">BATHROOM</p>
          <p className="text-xs mt-2">8 × 6 ft</p>
        </div>

        <div className="col-span-2 border-2 border-[#172d40] p-4 text-center">
          <p className="font-semibold">BALCONY</p>
        </div>
      </div>
    </div>

    <div>
      <h4 className="text-2xl font-light">
        Designed for comfortable living
      </h4>

      <p className="text-gray-400 mt-5 leading-7">
        Thoughtfully planned spaces with comfortable
        bedrooms, a spacious living area, modern kitchen
        and private balcony.
      </p>

      <div className="grid grid-cols-2 gap-5 mt-8">
        <div>
          <p className="text-[#d9b878] text-xl">1250+</p>
          <p className="text-gray-400 text-xs">AREA SQ.FT</p>
        </div>

        <div>
          <p className="text-[#d9b878] text-xl">2</p>
          <p className="text-gray-400 text-xs">BEDROOMS</p>
        </div>
      </div>

      <button
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="mt-9 bg-[#d9b878] text-[#081522] px-8 py-4 text-xs tracking-widest font-semibold"
      >
        BOOK THIS APARTMENT
      </button>
    </div>
  </div>
</div>
  </div>
</section>
<VirtualTour />

<section className="bg-[#0d1e2d] text-white px-6 py-20" id="booking">
  <div className="max-w-3xl mx-auto">
    <p className="text-[#d9b878] text-xs tracking-[0.3em]">
      YOUR NEW HOME AWAITS
    </p>

    <h2 className="text-4xl font-light mt-4">
      Book a Private Viewing
    </h2>

    <p className="text-gray-400 mt-4">
      Share your details and our team will get in touch with you.
    </p>


<form
  className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10"
  onSubmit={async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("http://localhost:3001/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          date: data.get("date"),
          message: data.get("message"),
        }),
      });

      const result = await response.json();
      alert(result.message);

      if (response.ok && result.success) {
        form.reset();
      }
    } catch {
      alert("Cannot connect to the booking server. Please try again.");
    }
  }}
>
  <input name="name" type="text" placeholder="Your Full Name" required className="bg-white/5 border border-white/20 p-4 outline-none" />

  <input name="email" type="email" placeholder="Email Address" required className="bg-white/5 border border-white/20 p-4 outline-none" />

  <input name="phone" type="tel" placeholder="Phone Number" required className="bg-white/5 border border-white/20 p-4 outline-none" />

  <input name="date" type="date" required className="bg-white/5 border border-white/20 p-4 outline-none" />

  <textarea name="message" placeholder="Your Message" rows={4} className="md:col-span-2 bg-white/5 border border-white/20 p-4 outline-none" />

  <button type="submit" className="md:col-span-2 bg-[#d9b878] text-[#081522] py-4 font-semibold tracking-widest text-sm">
    REQUEST A VIEWING
  </button>
</form>

  </div>
</section>

      <footer
        id="contact"
        className="text-center py-10 text-gray-400 text-xs tracking-widest"
      >
        AURELIA HEIGHTS · A LIFE ABOVE THE ORDINARY
      </footer>
    </main>
  );
}