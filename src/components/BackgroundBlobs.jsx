import React from 'react';

const BackgroundBlobs = () => {
  return (
    <div className="ambient-bg" aria-hidden="true">
      {/* Primary #0B0B0C & Deep Blue #093E78 gradient atmosphere */}
      <div className="space-void-base" />

      {/* Subtle architectural blue ambient orbs & whisper lime highlight */}
      <div className="editorial-light-orb orb-blue-primary" />
      <div className="editorial-light-orb orb-blue-secondary" />
      <div className="editorial-light-orb orb-lime-whisper" />

      {/* Diagonal blueprint light wash */}
      <div className="editorial-diagonal-wash" />

      {/* Fine precision editorial grid */}
      <div className="royal-geometric-mesh" />
    </div>
  );
};

export default BackgroundBlobs;
