"use client";
import React, { useState } from "react";

type AirportInfo = {
  id: number;
  name: string;
  code: string;
  city: string;
  gate: string;
  liked: boolean;
  lat: number;
  lon: number;
};

export default function AirportCard() {
  const [airports, setAirports] = useState<AirportInfo[]>([
    { id: 1, name: "Heathrow Airport", code: "HTW", city: "London", gate: "A79", liked: false, lat: 51.47, lon: -0.4543 },
    { id: 2, name: "Prague Airport", code: "VCH", city: "Prague", gate: "A79", liked: false, lat: 50.1008, lon: 14.26 },
    { id: 3, name: "Dubai Airport", code: "HTW", city: "Dubai", gate: "A79", liked: false, lat: 25.2528, lon: 55.3644 },
  ]);

  const [shown, setShown] = useState<{ [id: number]: boolean }>({

  });

  const showlatlon = (id: number) => {
    setShown({
      ...shown,
      [id]: !shown[id],
    });
  }



  const handleLike = (id: number) => {
    setAirports(prevAirports =>
      prevAirports.map(airport =>
        airport.id === id ? { ...airport, liked: true } : airport
      )
    );
  };

  const handleDislike = (id: number) => {
    setAirports(prevAirports =>
      prevAirports.map(airport =>
        airport.id === id ? { ...airport, liked: false } : airport
      )
    );
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-4 text-xl font-semibold text-neutral-100">Oblíbené</h2>
        <div className="flex gap-4">
          {airports.filter((airport) => airport.liked).map((airport) => (
              <div
                key={airport.id}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow-sm transition hover:shadow-md hover:border-neutral-700"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-base font-medium">{airport.name}</h3>
                  <span className="rounded-md bg-neutral-800 px-2 py-0.5 text-xs font-semibold text-neutral-200">
                    {airport.code}
                  </span>
                </div>
                <div className="mb-1 text-sm text-neutral-400">
                  <span>{airport.city}</span>
                  <span className="mb-3">•</span>
                  <span>Gate {airport.gate}</span>
                </div>
                <button onClick={() => showlatlon(airport.id)} className="inline-flex ml-8 m rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 active:scale-[.98] transition">
                  {shown[airport.id] ? airport.lat + "/" + airport.lon : "reveal"}
                </button>
                <div className="flex justify-end">
                  <button
                    className="inline-flex items-center rounded-md border border-red-500 px-3 py-1.5 text-sm font-medium text-red-400 hover:bg-red-900/20"
                    onClick={() => handleDislike(airport.id)}
                  >
                    Dislike
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-xl font-semibold text-neutral-100">Neoblíbené</h2>
        <div className="flex flex-col gap-4">
          {airports.filter((airport) => !airport.liked).map((airport) => (
              <div
                key={airport.id}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-5 shadow-sm transition hover:shadow-md hover:border-neutral-700"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-base font-medium">{airport.name}</h3>
                  <span className="rounded-md bg-neutral-800 px-2 py-0.5 text-xs font-semibold text-neutral-200">
                    {airport.code}
                  </span>
                </div>
                <div className="flex">
                  <div className=" flex mb-1 text-sm text-neutral-400">
                    <span>{airport.city}</span>
                    <span className="mx-2">•</span>
                    <span>Gate {airport.gate}</span>
                  </div>
                  <div>
                    <button onClick={() => showlatlon(airport.id)} className="inline-flex ml-8 m rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 active:scale-[.98] transition">
                      {shown[airport.id] ? airport.lat + "/" + airport.lon : "reveal"}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    className="inline-flex items-center rounded-md bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-500/90"
                    onClick={() => handleLike(airport.id)}
                  >
                    Like
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}




