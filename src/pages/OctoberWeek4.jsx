import React from 'react';
import transition from '../components/transition';

const OctoberWeek4 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">October · Week 4</p>
          <h1 className="text-4xl font-bold mb-4">
            Proposal Demo & Project Kickoff (October 22–31)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The project proposal was demonstrated to the supervisor this week. We walked through the problem statement, the planned architecture, the wireframes, and the development roadmap. The proposal was well received and the project was formally approved to proceed.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          With approval secured, we moved straight into setup. Android Studio was configured with the latest Android SDK, and a new Kotlin project was created using the Jetpack Compose template. The Mapbox Maps SDK for Android was added as a Gradle dependency, and an access token was obtained from the Mapbox developer dashboard.
        </p>
        <p className="leading-relaxed text-gray-700">
          The Git repository was initialised and a <code className="bg-gray-100 px-1 rounded">main</code> branch established. A first working commit showing a blank Mapbox map centred on Dublin city was pushed by the end of the week — a small but meaningful milestone confirming the development environment was fully functional.
        </p>
      </article>
    </div>
  );
};

export default transition(OctoberWeek4);
