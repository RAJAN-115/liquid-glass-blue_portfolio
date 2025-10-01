import React from 'react';
export default function GlassCard({ children, className }) {
  return (
    <div
      className={`bg-glassBlue backdrop-blur-xl border border-glassEdge rounded-2xl shadow-2xl p-6 ${
        className || ''
      }`}
    >
      {children}
    </div>
  );
}
