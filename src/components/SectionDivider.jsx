import React from 'react';

const SectionDivider = () => {
  return (
    <div className="section-divider-wrapper" aria-hidden="true">
      <div className="divider-line-left" />
      <div className="divider-emblem">
        <span className="emblem-diamond">✦</span>
      </div>
      <div className="divider-line-right" />
    </div>
  );
};

export default SectionDivider;
