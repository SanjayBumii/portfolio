import React from 'react';

const SectionDivider = ({ label = '//' }) => {
  return (
    <div className="section-divider-wrapper" aria-hidden="true">
      <div className="divider-line-left" />
      <div className="divider-emblem">
        <span className="emblem-mark">{label}</span>
      </div>
      <div className="divider-line-right" />
    </div>
  );
};

export default SectionDivider;
