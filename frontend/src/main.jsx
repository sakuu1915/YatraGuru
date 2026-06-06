import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { JourneyProvider } from "./context/JourneyContext";

import "swiper/css";
import "swiper/css/navigation";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
     <JourneyProvider>
      <App />
     </JourneyProvider>
  </React.StrictMode>
);