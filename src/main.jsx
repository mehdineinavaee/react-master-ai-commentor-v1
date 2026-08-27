import { StrictMode, Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Loading from "./components/Loading";
import ErrorBoundaryWrapper from "./errors/ErrorBoundary.jsx";
import AppProviders from "./context/AppProviders.jsx";

// ----> اضافه کردن هدایت به آدرس canonical قبل از render
// if (window.location.hostname !== 'masteraicommentor.com' || window.location.protocol !== 'https:') {
//   window.location.replace(
//     'https://masteraicommentor.com' + window.location.pathname + window.location.search + window.location.hash
//   );
// }

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundaryWrapper>
      <Suspense fallback={<Loading />}>
          <BrowserRouter>
            <AppProviders>
              <App />
            </AppProviders>
          </BrowserRouter>
      </Suspense>
    </ErrorBoundaryWrapper>
  </StrictMode>,
);
