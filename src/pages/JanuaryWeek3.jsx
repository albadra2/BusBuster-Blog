import React from 'react';
import transition from '../components/transition';

const JanuaryWeek3 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-yellow-600 font-semibold uppercase tracking-widest mb-2">January · Week 3</p>
          <h1 className="text-4xl font-bold mb-4">
            No-Show Warning System (January 15–21)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          This week introduced one of BusBuster's most distinctive features: the <strong>no-show warning system</strong>. When multiple users report the same bus at the same stop as a no-show, a warning banner appears in the arrival list for other users viewing that stop, alerting them that upstream passengers have flagged this trip.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The ViewModel listens to a Firestore query that aggregates recent reports by stop and trip ID. When the count for a (tripId, stopId) pair exceeds a threshold within a recent time window, the pair is surfaced in the <code className="bg-gray-100 px-1 rounded">noShowWarnings</code> state map. The stop info card reads this map and conditionally renders a warning chip below the relevant arrival row.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The warning displays how many upstream reports have been logged and how many minutes ago the most recent report was filed — giving the user enough context to decide whether to wait or find an alternative.
        </p>
        <p className="leading-relaxed text-gray-700">
          Significant work was also done on <strong>scheduled arrival prediction</strong>. For stops where GTFS Realtime has no active trip updates (e.g. early morning or quiet routes), the app now falls back to <code className="bg-gray-100 px-1 rounded">getNextScheduledArrivalsForStop()</code>, which uses the calendar and calendar_dates GTFS files to check whether each service actually runs on the current day before showing it.
        </p>
      </article>
    </div>
  );
};

export default transition(JanuaryWeek3);
