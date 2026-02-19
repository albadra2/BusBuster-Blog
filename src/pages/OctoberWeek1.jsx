import React from 'react';
import transition from '../components/transition';

const OctoberWeek1 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">October · Week 1</p>
          <h1 className="text-4xl font-bold mb-4">
            Brainstorming & Initial Research (October 1–7)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The first week of the project was dedicated to brainstorming ideas that could solve a real, everyday problem. We explored a wide range of concepts including a student timetable manager, a parking spot finder, a local events aggregator, and a public transport companion app. After evaluating each idea against criteria like technical feasibility, real-world impact, and available data sources, the public transport concept stood out.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          Dublin Bus passengers frequently experience uncertainty about when buses will actually arrive, especially since digital displays are only available at major stops. This gap between the official timetable and real-world arrivals was a clear pain point that an app could address. We began researching the National Transport Authority (NTA) open data portal and discovered that real-time GTFS (General Transit Feed Specification) data was publicly available for Dublin Bus services.
        </p>
        <p className="leading-relaxed text-gray-700">
          By the end of the week, the concept of <strong>BusBuster</strong> was beginning to take shape — an Android app that shows real-time bus arrivals at any Dublin Bus stop, directly on an interactive map. The name reflects the idea of "busting" the uncertainty around bus schedules.
        </p>
      </article>
    </div>
  );
};

export default transition(OctoberWeek1);
