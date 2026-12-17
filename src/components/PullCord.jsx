import React, { useState } from 'react';

export default function PullCord({ isDark, onToggle }) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    setTimeout(() => setPulled(false), 260);
    onToggle();
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode (pull the cord)"
      title="Dark mode (pull the cord)"
      className={`pull-cord-wrap ${pulled ? 'is-pulled' : ''}`}
      onClick={handlePull}
    >
      <span className="pull-cord-rope" />
      <span className="pull-cord-knob" />
    </button>
  );
}
