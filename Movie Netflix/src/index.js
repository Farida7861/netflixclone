import React from "react";
import ReactDOM from "react-dom/client"; // Use 'react-dom/client' for React 18+
import App from "./App"; // Import the main App component

// Create a root element and render the app
const root = ReactDOM.createRoot(document.getElementById("root")); // Create the root for React 18+
root.render(
  <React.StrictMode>
    <App /> {/* Only render App here */}
  </React.StrictMode>
);
