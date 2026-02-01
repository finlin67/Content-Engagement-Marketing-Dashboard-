import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './Content-Engagement-Marketing';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <div className="w-screen h-screen flex items-center justify-center bg-black overflow-hidden">
        <App />
    </div>
  </React.StrictMode>
);