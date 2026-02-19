import React from 'react';
import transition from '../components/transition';

const OctoberWeek3 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">October · Week 3</p>
          <h1 className="text-4xl font-bold mb-4">
            Project Proposal & Architecture Design (October 15–21)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          Week 3 was focused on writing the formal project proposal and designing the system architecture. The proposal outlined the problem statement, the proposed solution, the tech stack, a development timeline, and expected deliverables.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The chosen tech stack was finalised as: <strong>Kotlin</strong> for the Android app, <strong>Jetpack Compose</strong> for the UI layer, <strong>Mapbox Maps SDK</strong> for the interactive map, <strong>Firebase Firestore</strong> for storing crowd-sourced bus reports, and a lightweight <strong>backend server</strong> to proxy and cache GTFS data (avoiding direct large-file parsing on the device).
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          Initial wireframes were sketched for the core screens: the map view with bus stop markers, the stop info bottom sheet showing upcoming arrivals, and a report submission form. We decided early that the app should require no user account — anonymous Firebase authentication would handle identity for reporting purposes.
        </p>
        <p className="leading-relaxed text-gray-700">
          The proposal document was submitted to GitLab and shared with the supervisor ahead of the Week 4 demonstration.
        </p>
      </article>
    </div>
  );
};

export default transition(OctoberWeek3);
