import React from 'react';
import { useNavigate } from 'react-router-dom';
import transition from '../components/transition';

function Home() {
  const navigate = useNavigate();

  const months = [
    {
      name: 'OCTOBER',
      color: '#DBEAFE',
      hoverColor: '#BFDBFE',
      weeks: [
        { week: '1 October - 7 October', content: 'Brainstorming project ideas and initial research into Dublin Bus data availability.', link: '/october/week-1' },
        { week: '8 October - 14 October', content: 'Settled on the BusBuster concept. Met with supervisor and researched GTFS data formats.', link: '/october/week-2' },
        { week: '15 October - 21 October', content: 'Designed project proposal — app architecture, tech stack selection, and wireframes.', link: '/october/week-3' },
        { week: '22 October - 31 October', content: 'Proposal demonstration. Project approved. Android Studio setup and first commit.', link: '/october/week-4' },
      ],
    },
    {
      name: 'NOVEMBER',
      color: '#D1FAE5',
      hoverColor: '#A7F3D0',
      weeks: [
        { week: '1 November - 7 November', content: 'Integrated Mapbox SDK. Loaded Dublin bus stops from stops.json and rendered map markers.', link: '/november/week-1' },
        { week: '8 November - 14 November', content: 'Implemented stop selection. Built the stop info card bottom sheet UI.', link: '/november/week-2' },
        { week: '15 November - 21 November', content: 'Connected to NTA GTFS real-time feed. Displayed live arrival predictions.', link: '/november/week-3' },
        { week: '22 November - 30 November', content: 'Functional Specifications document written. Route label and headsign display added.', link: '/november/week-4' },
      ],
    },
    {
      name: 'DECEMBER',
      color: '#EDE9FE',
      hoverColor: '#DDD6FE',
      weeks: [
        { week: '22 December - 31 December', content: 'Assignments, exams, and year-end review. Minor backend exploration.', link: '/december/week-4' },
      ],
    },
    {
      name: 'JANUARY',
      color: '#FEF3C7',
      hoverColor: '#FDE68A',
      weeks: [
        { week: '1 January - 7 January', content: 'Built a backend proxy server to serve GTFS static stop_times data. GTFS schedule parsing implemented.', link: '/january/week-1' },
        { week: '8 January - 14 January', content: 'Added Firebase anonymous authentication and Firestore report submission system.', link: '/january/week-2' },
        { week: '15 January - 21 January', content: 'Implemented no-show warning system. Integrated GTFS-based scheduled arrival predictions.', link: '/january/week-3' },
        { week: '22 January - 31 January', content: 'Added stop search, bus number filter, and departed/upcoming arrival grouping.', link: '/january/week-4' },
      ],
    },
    {
      name: 'FEBRUARY',
      color: '#FFE4E6',
      hoverColor: '#FECDD3',
      weeks: [
        { week: '1 February - 7 February', content: 'Favourites feature with SharedPreferences persistence. Star FAB and stop card star toggle.', link: '/february/week-1' },
        { week: '8 February - 14 February', content: 'Dead code audit — removed 4 unused files and cleaned dead methods from live files.', link: '/february/week-2' },
        { week: '15 February - 21 February', content: 'UI improvements: stop name text sizing, emoji cleanup, Google Maps key removed from manifest.', link: '/february/week-3' },
        { week: '22 February - 28 February', content: 'Final testing, blog documentation, and project wrap-up.', link: '/february/week-4' },
      ],
    },
  ];

  return (
    <div style={{ padding: '80px', fontFamily: 'Oxanium', lineHeight: '3rem' }}>
      {/* Hero */}
      <div style={{ marginBottom: '48px', textAlign: 'left' }}>
        <h1 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#1A56DB', marginBottom: '8px' }}>
          BusBuster
        </h1>
        <p style={{ fontSize: '1rem', color: '#64748b', maxWidth: '640px', lineHeight: '1.7rem' }}>
          A real-time Dublin Bus companion app for Android. Built with Kotlin, Jetpack Compose, Mapbox, Firebase, and GTFS open transit data.
        </p>
      </div>

      {/* Monthly sections */}
      {months.map((month, index) => (
        <div key={index} style={{ marginBottom: '40px' }}>
          <h2 style={{ textAlign: 'left', color: '#1e2a3a', fontSize: '1.4rem', fontWeight: '700', marginBottom: '12px', letterSpacing: '0.05em' }}>
            {month.name}
          </h2>
          {month.weeks.map((week, weekIndex) => (
            <div
              key={weekIndex}
              onClick={() => navigate(week.link)}
              style={{
                width: '100%',
                padding: '20px 24px',
                marginBottom: '16px',
                boxSizing: 'border-box',
                backgroundColor: month.color,
                borderRadius: '10px',
                boxShadow: '0px 2px 6px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'background-color 0.25s ease, box-shadow 0.25s ease',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = month.hoverColor;
                e.currentTarget.style.boxShadow = '0px 4px 12px rgba(0,0,0,0.14)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = month.color;
                e.currentTarget.style.boxShadow = '0px 2px 6px rgba(0,0,0,0.08)';
              }}
            >
              <h3 style={{ margin: '0 0 6px', fontSize: '0.95rem', fontWeight: '600', color: '#334155' }}>{week.week}</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: '#475569', lineHeight: '1.5rem' }}>{week.content}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default transition(Home);
