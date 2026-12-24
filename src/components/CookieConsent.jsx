import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "artlysoft:cookie-consent";
const COOKIE_NAME = "artlysoft_cookie_consent";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

const DEFAULT_PREFERENCES = {
  essential: true,
  analytics: true,
  preferences: true,
};

function readStoredConsent() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return {
          essential: true,
          analytics: Boolean(parsed.analytics),
          preferences: Boolean(parsed.preferences),
          updatedAt: parsed.updatedAt || null,
        };
      }
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  try {
    const match = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${COOKIE_NAME}=`));
    if (match) {
      const value = decodeURIComponent(match.slice(COOKIE_NAME.length + 1));
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === "object") {
        return {
          essential: true,
          analytics: Boolean(parsed.analytics),
          preferences: Boolean(parsed.preferences),
          updatedAt: parsed.updatedAt || null,
        };
      }
    }
  } catch {
    // Ignore malformed cookies
  }

  return null;
}

function persistConsent(prefs) {
  const payload = {
    essential: true,
    analytics: Boolean(prefs.analytics),
    preferences: Boolean(prefs.preferences),
    updatedAt: new Date().toISOString(),
  };
  const serialized = JSON.stringify(payload);

  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  try {
    const secureFlag =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
      serialized
    )}; max-age=${COOKIE_MAX_AGE_SECONDS}; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie write errors
  }

  try {
    window.dispatchEvent(
      new CustomEvent("artly:cookie-consent-updated", { detail: payload })
    );
  } catch {
    // Ignore custom event errors
  }

  return payload;
}

export default function CookieConsent() {
  const titleId = useId();
  const descId = useId();

  const [preloaderDone, setPreloaderDone] = useState(() => {
    if (typeof document === "undefined") return true;
    return !document.documentElement.classList.contains("is-preloading");
  });

  const [hasSavedConsent, setHasSavedConsent] = useState(() =>
    Boolean(readStoredConsent())
  );
  const [isVisible, setIsVisible] = useState(() => !readStoredConsent());
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [prefs, setPrefs] = useState(() => {
    const saved = readStoredConsent();
    return saved
      ? {
          essential: true,
          analytics: saved.analytics,
          preferences: saved.preferences,
        }
      : DEFAULT_PREFERENCES;
  });

  useEffect(() => {
    if (preloaderDone) return undefined;

    const handlePreloaderReveal = () => {
      setPreloaderDone(true);
    };

    window.addEventListener("artly:preloader-reveal", handlePreloaderReveal, {
      once: true,
    });

    const fallbackTimer = window.setTimeout(() => {
      if (!document.documentElement.classList.contains("is-preloading")) {
        setPreloaderDone(true);
      }
    }, 3200);

    return () => {
      window.removeEventListener("artly:preloader-reveal", handlePreloaderReveal);
      window.clearTimeout(fallbackTimer);
    };
  }, [preloaderDone]);

  useEffect(() => {
    const handleOpenSettings = () => {
      const saved = readStoredConsent();
      if (saved) {
        setPrefs({
          essential: true,
          analytics: saved.analytics,
          preferences: saved.preferences,
        });
      }
      setPreloaderDone(true);
      setIsCustomizing(true);
      setIsVisible(true);
    };

    window.addEventListener("artly:open-cookie-settings", handleOpenSettings);
    return () => {
      window.removeEventListener("artly:open-cookie-settings", handleOpenSettings);
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !hasSavedConsent) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsVisible(false);
        setIsCustomizing(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible, hasSavedConsent]);

  if (!isVisible || !preloaderDone) {
    return null;
  }

  const handleAcceptAll = () => {
    const next = { essential: true, analytics: true, preferences: true };
    setPrefs(next);
    persistConsent(next);
    setHasSavedConsent(true);
    setIsCustomizing(false);
    setIsVisible(false);
  };

  const handleRejectNonEssential = () => {
    const next = { essential: true, analytics: false, preferences: false };
    setPrefs(next);
    persistConsent(next);
    setHasSavedConsent(true);
    setIsCustomizing(false);
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    const next = {
      essential: true,
      analytics: prefs.analytics,
      preferences: prefs.preferences,
    };
    persistConsent(next);
    setHasSavedConsent(true);
    setIsCustomizing(false);
    setIsVisible(false);
  };

  const handleClose = () => {
    if (hasSavedConsent) {
      setIsVisible(false);
      setIsCustomizing(false);
    } else {
      handleRejectNonEssential();
    }
  };

  return (
    <aside
      className={`artly-cookie-shell ${
        isCustomizing ? "artly-cookie-shell--expanded" : ""
      }`}
      role="dialog"
      aria-modal={isCustomizing ? "true" : undefined}
      aria-labelledby={titleId}
      aria-describedby={descId}
    >
      <div className="artly-cookie-card">
        <div className="artly-cookie-header">
          <div className="artly-cookie-title-group">
            <span className="artly-cookie-icon" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                <path d="M8.5 8.5v.01" />
                <path d="M16 15.5v.01" />
                <path d="M12 12v.01" />
                <path d="M11 17v.01" />
                <path d="M7 14v.01" />
              </svg>
            </span>
            <div>
              <span className="artly-cookie-eyebrow">Privacy &amp; Cookies</span>
              <h2 id={titleId} className="artly-cookie-title">
                Your Cookie Preferences
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="artly-cookie-close"
            onClick={handleClose}
            aria-label={
              hasSavedConsent
                ? "Close cookie preferences"
                : "Reject non-essential cookies and close"
            }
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
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <p id={descId} className="artly-cookie-desc">
          We use cookies to support essential website functionality, understand
          visitor activity, improve site performance, and remember your
          preferences. Read our{" "}
          <Link
            to="/privacy-policy"
            className="artly-cookie-policy-link"
            onClick={() => setIsVisible(false)}
          >
            Privacy Policy
          </Link>{" "}
          for full details.
        </p>

        {isCustomizing && (
          <div className="artly-cookie-options">
            <div className="artly-cookie-option">
              <div className="artly-cookie-option-info">
                <span className="artly-cookie-option-title">
                  Essential Functionality
                </span>
                <span className="artly-cookie-option-text">
                  Required for navigation, security, form stability, and saving
                  your cookie choice.
                </span>
              </div>
              <span className="artly-cookie-badge">Always Active</span>
            </div>

            <label className="artly-cookie-option artly-cookie-option--toggle">
              <div className="artly-cookie-option-info">
                <span className="artly-cookie-option-title">
                  Analytics &amp; Performance
                </span>
                <span className="artly-cookie-option-text">
                  Helps us understand visitor activity and improve page speed and
                  reliability.
                </span>
              </div>
              <span className="artly-cookie-switch">
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(event) =>
                    setPrefs((prev) => ({
                      ...prev,
                      analytics: event.target.checked,
                    }))
                  }
                />
                <span className="artly-cookie-switch-track" aria-hidden="true" />
              </span>
            </label>

            <label className="artly-cookie-option artly-cookie-option--toggle">
              <div className="artly-cookie-option-info">
                <span className="artly-cookie-option-title">
                  User Preferences
                </span>
                <span className="artly-cookie-option-text">
                  Remembers interface selections and regional context across
                  visits.
                </span>
              </div>
              <span className="artly-cookie-switch">
                <input
                  type="checkbox"
                  checked={prefs.preferences}
                  onChange={(event) =>
                    setPrefs((prev) => ({
                      ...prev,
                      preferences: event.target.checked,
                    }))
                  }
                />
                <span className="artly-cookie-switch-track" aria-hidden="true" />
              </span>
            </label>
          </div>
        )}

        <div className="artly-cookie-actions">
          <button
            type="button"
            className="artly-cookie-btn artly-cookie-btn--ghost"
            onClick={() => setIsCustomizing((prev) => !prev)}
            aria-expanded={isCustomizing}
          >
            {isCustomizing ? "Hide Options" : "Customize"}
          </button>

          <button
            type="button"
            className="artly-cookie-btn artly-cookie-btn--secondary"
            onClick={handleRejectNonEssential}
          >
            Reject Non-Essential
          </button>

          {isCustomizing ? (
            <button
              type="button"
              className="artly-cookie-btn artly-cookie-btn--primary"
              onClick={handleSavePreferences}
            >
              Save Preferences
            </button>
          ) : (
            <button
              type="button"
              className="artly-cookie-btn artly-cookie-btn--primary"
              onClick={handleAcceptAll}
            >
              Accept All
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
