import React from 'react';
import Button from './Button.jsx';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white/70 p-12 text-center shadow-lg backdrop-blur-md">
      <div className="mb-4 text-5xl">🎥</div>
      <h3 className="font-display text-3xl font-semibold text-smokeBlack">{title}</h3>
      <p className="mt-3 text-base font-light leading-relaxed text-smokeBlack/70">{description}</p>
      {onAction && (
        <div className="mt-8 flex justify-center">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
