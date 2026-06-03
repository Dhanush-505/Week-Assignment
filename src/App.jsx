import './App.css';
import { useState } from 'react';
import { Header } from './Components/Header';
import { Section } from './Components/Section';
import {Footer} from './Components/Footer';
import { ResponsivePreviewer } from './Components/ResponsivePreviewer';

export function App() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(true);

  if (!isPreviewOpen) {
    return (
      <div className="preview-exit-state">
        <h2>Preview mode closed</h2>
        <p>Refresh the page to reopen the responsive preview wrapper.</p>
      </div>
    );
  }

  return (
    <ResponsivePreviewer onClose={() => setIsPreviewOpen(false)}>
      <div className="preview-injected-content">
        <Header />
        <Section />
        <Footer />
      </div>
    </ResponsivePreviewer>
  );
}

