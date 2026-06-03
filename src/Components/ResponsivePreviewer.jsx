import { useMemo, useState } from 'react';

const VIEW_PRESETS = [
  { id: 'desktop', label: 'Desktop', width: '100%' },
  { id: 'laptop', label: 'Laptop', width: 1024 },
  { id: 'tablet', label: 'Tablet', width: 768 },
  { id: 'phone-h', label: 'Phone H', width: 480 },
  { id: 'phone-v', label: 'Phone V', width: 360 },
];

export function ResponsivePreviewer({ children, iframeSrc, onClose }) {
  const [activeView, setActiveView] = useState('desktop');

  const activePreset = useMemo(
    () => VIEW_PRESETS.find((item) => item.id === activeView) ?? VIEW_PRESETS[0],
    [activeView]
  );

  return (
    <div className="responsive-previewer-shell">
      <header className="responsive-topbar">
        <div className="responsive-brand"> Mode</div>

        <div className="responsive-view-group" role="group" aria-label="Preview resolution switcher">
          {VIEW_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`responsive-view-btn ${activeView === preset.id ? 'active' : ''}`}
              onClick={() => setActiveView(preset.id)}
              aria-pressed={activeView === preset.id}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="responsive-close-btn"
          onClick={onClose}
          aria-label="Close preview mode"
        >
          ×
        </button>
      </header>

      <main className="responsive-stage">
        <section className="responsive-canvas">
          <article
            className="responsive-device-frame"
            style={{
              width: typeof activePreset.width === 'number' ? `${activePreset.width}px` : activePreset.width,
              maxWidth: '100%',
            }}
          >
            <div className="responsive-device-inner">
              <div className="site-shell">
                {iframeSrc ? (
                <iframe
                  src={iframeSrc}
                  title="Responsive preview iframe"
                  className="responsive-iframe"
                  loading="lazy"
                />
                ) : (
                  children
                )}
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
