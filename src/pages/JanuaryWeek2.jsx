import React from 'react';
import transition from '../components/transition';

const JanuaryWeek2 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-yellow-600 font-semibold uppercase tracking-widest mb-2">January · Week 2</p>
          <h1 className="text-4xl font-bold mb-4">
            Firebase Auth & Report Submission (January 8–14)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The reporting system was the focus of Week 2. Users needed a way to flag buses that never showed up or arrived very late — crowd-sourced data that could warn other users. Firebase was chosen as the backend for this because it required no custom server-side logic for write operations; Firestore's security rules handle access control.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          <strong>Firebase Anonymous Authentication</strong> was integrated first. On startup, the ViewModel calls <code className="bg-gray-100 px-1 rounded">auth.signInAnonymously()</code> if no current user session exists. This gives every user a stable, unique UID without requiring them to register an account. The UID is attached to every report they submit.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          A "Report" pill button was added to the stop info card header. Tapping it opens a <strong>report bottom sheet</strong> where the user selects a bus arrival from a list, chooses a report type (e.g. "Bus didn't show"), and optionally adds a note. On submission, a Firestore document is written to the <code className="bg-gray-100 px-1 rounded">reports</code> collection with the stop ID, trip ID, stop sequence, timestamp, and report details.
        </p>
        <p className="leading-relaxed text-gray-700">
          A 5-minute per-stop cooldown was implemented using SharedPreferences to prevent accidental duplicate reports.
        </p>
      </article>
    </div>
  );
};

export default transition(JanuaryWeek2);
