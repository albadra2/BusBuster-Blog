import React from 'react';
import transition from '../components/transition';

const JanuaryWeek4 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-yellow-600 font-semibold uppercase tracking-widest mb-2">January · Week 4</p>
          <h1 className="text-4xl font-bold mb-4">
            Search, Filter & UI Polish (January 22–31)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The final week of January was about making the app feel complete. Several quality-of-life features were added and the overall UI was polished.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          A <strong>bus number filter</strong> was introduced inside the stop info card. When a specific route chip is tapped, the arrival list filters to show only buses on that route. A clear button resets the filter. This is particularly useful at busy interchange stops that serve many different routes.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          Arrivals are now split into two groups: <strong>Upcoming</strong> (buses not yet arrived) and <strong>Recently Departed</strong> (buses that left within the last 30 minutes). The departed group helps users confirm that a bus did pass and they simply missed it, as opposed to it never showing up.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The "Recent Reports" tab was added to the stop info card, showing the last few crowd-sourced reports submitted for the current stop. This gives users historical context about service reliability at that stop.
        </p>
        <p className="leading-relaxed text-gray-700">
          By the end of January, BusBuster had all core features implemented. February would focus on enhancement and polish rather than new functionality.
        </p>
      </article>
    </div>
  );
};

export default transition(JanuaryWeek4);
