import { useState } from 'react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  const [nodeCount, setNodeCount] = useState(0);
  const [edgeCount, setEdgeCount] = useState(0);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="app-header-left">
          <div className="app-logo">
            <span className="app-logo-icon">⚡</span>
            <span className="app-title">Pipeline Builder</span>
          </div>
        </div>
        <div className="app-header-right">
          <div className="header-actions">
            <button className="btn btn-ghost btn-sm">
              <span>💾</span>
              Save
            </button>
            <button className="btn btn-ghost btn-sm">
              <span>📤</span>
              Export
            </button>
            <button className="btn btn-ghost btn-sm">
              <span>⚙️</span>
              Settings
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Sidebar with Toolbar */}
        <aside className="app-sidebar">
          <PipelineToolbar />
        </aside>

        {/* Canvas Area */}
        <div className="app-canvas">
          <PipelineUI onStatsChange={(nodes, edges) => {
            setNodeCount(nodes);
            setEdgeCount(edges);
          }} />
        </div>
      </main>

      {/* Footer / Control Panel */}
      <footer className="app-footer">
        <div className="footer-left">
          <span>
            <strong>{nodeCount}</strong> nodes
          </span>
          <span>•</span>
          <span>
            <strong>{edgeCount}</strong> connections
          </span>
        </div>
        <div className="footer-right">
          <SubmitButton />
        </div>
      </footer>
    </div>
  );
}

export default App;
