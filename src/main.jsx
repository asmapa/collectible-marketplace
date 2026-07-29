import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CommunityProvider } from "./context/CommunityContext";
import "./index.css";
import App from "./App";

import { CollectionProvider } from "./context/CollectionContext";
import { FilterProvider } from "./context/FilterContext";

createRoot(document.getElementById("root")).render(
  <CommunityProvider>
    <CollectionProvider>
        <FilterProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </FilterProvider>
    </CollectionProvider>
</CommunityProvider>
);