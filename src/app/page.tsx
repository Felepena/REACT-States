"use client";
import Airportcard from "@/app/component/airportcard/airportcard";
import { UserProfile } from "@/app/component/userprofile";

export default function Home() {
  return (
    <div>
      <div className="row flex justify-end">
        <UserProfile name="Deez Nuty" job="Pilot" profilepicture="/koko.jpeg" />
      </div>
      <h1>Všechny letiště</h1>
      <Airportcard />
    </div>
  );
}
