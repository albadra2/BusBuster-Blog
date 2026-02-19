import React from 'react';
import transition from '../components/transition';

const FebruaryWeek4 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-red-500 font-semibold uppercase tracking-widest mb-2">February · Week 4</p>
          <h1 className="text-4xl font-bold mb-4">
            Final Testing & Documentation (February 22–28)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The final week of February marked the end of active development and the beginning of the documentation and testing phase. The app was tested on a physical Android device across multiple real Dublin Bus stops to validate real-time arrival accuracy, report submission, favourites persistence, and the no-show warning flow.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          All core features passed end-to-end testing:
        </p>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1 ml-2">
          <li>Live arrivals update every 30 seconds and display correct ETAs</li>
          <li>Bus report submission writes correctly to Firestore with the right metadata</li>
          <li>No-show warnings appear when the upstream report threshold is reached</li>
          <li>Favourites persist across app kill and relaunch</li>
          <li>Search bar correctly filters and navigates to stops</li>
          <li>Location permission flow works on both first-run and subsequent launches</li>
        </ul>
        <p className="leading-relaxed text-gray-700 mb-4">
          The technical documentation — covering architecture, data flows, and API contracts — was completed and committed to the repository. The development blog (this site) was finalised to cover the full October–February timeline.
        </p>
        <p className="leading-relaxed text-gray-700">
          BusBuster successfully delivers on its original goal: giving Dublin Bus passengers a clear, reliable view of when their next bus is actually coming — not just when the timetable says it should.
        </p>
      </article>
    </div>
  );
};

export default transition(FebruaryWeek4);
