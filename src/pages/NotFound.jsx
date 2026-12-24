import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NotFound({ mode = "not-found", onRetry }) {
  const navigate = useNavigate();
  const isOffline = mode === "offline";
  const [retryNotice, setRetryNotice] = useState("");

  const handleRetry = () => {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setRetryNotice(
        "Still disconnected. Please check your Wi-Fi, Ethernet, or mobile data and try again."
      );
      return;
    }

    setRetryNotice("");
    if (typeof onRetry === "function") {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <section
      className="artly-404-section"
      aria-labelledby="artly-404-heading"
    >
      <div className="artly-404-card">
        <div className="artly-404-status-row">
          <span
            className={`artly-404-pill ${
              isOffline ? "artly-404-pill--offline" : ""
            }`}
          >
            <span className="artly-404-dot" aria-hidden="true" />
            {isOffline
              ? "ERROR 404 · NETWORK CONNECTION STOPPED"
              : "ERROR 404 · PAGE NOT FOUND"}
          </span>
        </div>

        <div className="artly-404-visual" aria-hidden="true">
          <div className="artly-404-code">404</div>
          <div
            className={`artly-404-icon-badge ${
              isOffline ? "artly-404-icon-badge--offline" : ""
            }`}
          >
            {isOffline ? (
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20h.01" />
                <path d="M8.5 16.429a5 5 0 0 1 7 0" />
                <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
                <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
                <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
                <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
                <path d="m2 2 20 20" />
              </svg>
            ) : (
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="M11 8v3" />
                <path d="M11 14h.01" />
              </svg>
            )}
          </div>
        </div>

        <h1 id="artly-404-heading" className="artly-404-title">
          {isOffline
            ? "Connection Lost. Page Unavailable."
            : "We Couldn't Find That Page."}
        </h1>

        <p className="artly-404-desc">
          {isOffline
            ? "Your network connection has stopped or was interrupted before this page could load. Restore your internet connection and retry to continue exploring Artlysoft."
            : "The page you requested could not be found. It may have been moved, renamed, or the URL might have a typo."}
        </p>

        {retryNotice && (
          <p className="artly-404-notice" role="status">
            {retryNotice}
          </p>
        )}

        <div className="artly-404-actions">
          {isOffline ? (
            <>
              <button
                type="button"
                className="artly-404-btn artly-404-btn--primary"
                onClick={handleRetry}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M16 16h5v5" />
                </svg>
                Retry Connection
              </button>
              <Link to="/" className="artly-404-btn artly-404-btn--secondary">
                Back to Home
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className="artly-404-btn artly-404-btn--primary">
                Back to Home
              </Link>
              <button
                type="button"
                className="artly-404-btn artly-404-btn--secondary"
                onClick={() => navigate(-1)}
              >
                Go Back
              </button>
              <Link
                to="/contact/enquiry"
                className="artly-404-btn artly-404-btn--ghost"
              >
                Contact Us
              </Link>
            </>
          )}
        </div>

        <div className="artly-404-footer-links">
          <span className="artly-404-footer-label">Quick links</span>
          <div className="artly-404-chips">
            <Link to="/services/web" className="artly-404-chip">
              Web Engineering
            </Link>
            <Link to="/services/ai" className="artly-404-chip">
              AI Solutions
            </Link>
            <Link to="/solutions/enterprise-software" className="artly-404-chip">
              Enterprise Software
            </Link>
            <Link to="/partnerships" className="artly-404-chip">
              Partnerships
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
