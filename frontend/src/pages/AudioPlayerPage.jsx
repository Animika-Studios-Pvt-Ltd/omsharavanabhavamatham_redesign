import React from 'react';

const TRACKS = {
  '1': {
    title: 'Audio-01 | 03/07/2019 | Bengaluru',
    mp3: '/images/audio-3-july-2019.mp3',
    bg: "/images/Babaji's Videos.webp",
  },
  '2': {
    title: 'Audio-02 | 14/06/2019 | Bengaluru',
    mp3: '/images/audio-14-jun3.mp3',
    bg: '/images/Audio-03.webp',
  },
  '3': {
    title: 'Audio-03 | 30/11/2019 | Bengaluru',
    mp3: '/images/sadhguru-sri-sharavana-baba-discourse-at-kerala-nov.mp3',
    bg: '/images/download Sri Sharavana Baba Ashtothram.webp',
  },
};

export default function AudioPlayerPage() {
  const params = new URLSearchParams(window.location.search);
  const trackKey = params.get('track') || '1';
  const track = TRACKS[trackKey] || TRACKS['1'];

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("${track.bg}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        color: '#fff',
      }}
    >
      <h1 style={{ marginBottom: '20px', fontSize: '22px', textAlign: 'center' }}>
        {track.title}
      </h1>
      <audio controls autoPlay src={track.mp3} style={{ width: '100%', maxWidth: '460px' }} />
      <button
        type="button"
        onClick={() => window.history.back()}
        style={{
          marginTop: '24px',
          padding: '8px 22px',
          borderRadius: '999px',
          border: '1px solid #fff',
          background: 'rgba(0,0,0,0.45)',
          color: '#fff',
          cursor: 'pointer',
        }}
      >
        Back
      </button>
    </div>
  );
}
