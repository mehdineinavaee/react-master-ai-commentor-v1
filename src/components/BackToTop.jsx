import { useState, useEffect } from "react";
import { keyframes } from "@emotion/react";
import { IconButton, useTheme } from "@mui/material";
import { ExpandLess } from "@mui/icons-material";

// ==========================================
// Animation
// ==========================================

const myEffect = keyframes`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.2);
  }

  100% {
    transform: scale(1);
  }
`;

// ==========================================
// Component
// ==========================================

const BackToTop = ({ showBelow = 100 }) => {
  const theme = useTheme();

  const [show, setShow] = useState(false);
  const [strokeOffset, setStrokeOffset] = useState(100);

  const radius = 16;
  const circumference = 2 * Math.PI * radius;

  // ==========================================
  // Scroll Handler
  // ==========================================

  const handleScroll = () => {
    const scrollPosition = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const scrolledPercentage =
      scrollHeight > 0
        ? Math.min(100, Math.max(0, (scrollPosition / scrollHeight) * 100))
        : 0;

    setStrokeOffset(100 - scrolledPercentage);

    setShow(scrollPosition > showBelow);
  };

  // ==========================================
  // Back To Top
  // ==========================================

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setTimeout(() => {
      handleScroll();
    }, 500);
  };

  // ==========================================
  // Scroll Listener
  // ==========================================

  useEffect(() => {
    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ==========================================
  // Render
  // ==========================================

  return (
    <>
      {show && (
        <IconButton
          size="large"
          onClick={handleClick}
          aria-label="بازگشت به بالای صفحه"
          sx={{
            position: "fixed",
            bottom: "2vh",
            right: 10,

            backgroundColor: "transparent",

            // Theme-aware:
            // Light → primary.main = آبی
            // Dark  → primary.main = نارنجی
            color: "primary.main",

            borderRadius: "50%",

            zIndex: 1300,

            "&:hover, &.Mui-focusVisible": {
              animation: `${myEffect} 1.6s ease-in-out`,
            },
          }}
        >
          {/* ========================================
              Scroll Progress SVG
          ======================================== */}

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 36 36"
            width="100%"
            height="100%"
            style={{
              position: "absolute",
              transform: "rotate(-90deg)",
            }}
          >
            {/* ======================================
                Track
                ====================================== */}

            <circle
              cx="18"
              cy="18"
              r="16"
              stroke={theme.interaction.track}
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={0}
            />

            {/* ======================================
                Progress
                ====================================== */}

            <circle
              cx="18"
              cy="18"
              r="16"
              stroke="currentColor"
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={(circumference * strokeOffset) / 100}
              style={{
                transition: "stroke-dashoffset 0.6s ease-out",
              }}
            />
          </svg>

          <ExpandLess />
        </IconButton>
      )}
    </>
  );
};

export default BackToTop;
