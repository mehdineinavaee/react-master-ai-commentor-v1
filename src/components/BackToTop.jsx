import { useState, useEffect } from "react";
import { keyframes } from "@emotion/react";
import { IconButton, useTheme } from "@mui/material";
import { ExpandLess } from "@mui/icons-material";
import { tokens } from "../theme";

// انیمیشن هنگام hover روی دکمه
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

const BackToTop = ({ showBelow = 100 }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const [show, setShow] = useState(false);
  const [strokeOffset, setStrokeOffset] = useState(100);

  const radius = 16;
  const circumference = 2 * Math.PI * radius;

  const handleScroll = () => {
    const scrollPosition = window.scrollY;
    const windowHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrolledPercentage = Math.min(
      100,
      Math.max(0, (scrollPosition / windowHeight) * 100),
    );
    setStrokeOffset(100 - scrolledPercentage);

    setShow(scrollPosition > showBelow);
  };

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // اطمینان از پنهان شدن دکمه پس از اسکرول نرم
    setTimeout(() => {
      handleScroll();
    }, 500); // می‌توان مقدار را به‌دلخواه تنظیم کرد
  };

  useEffect(() => {
    handleScroll(); // بررسی اولیه هنگام mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {show && (
        <IconButton
          size="large"
          onClick={handleClick}
          sx={{
            position: "fixed",
            bottom: "2vh",
            right: 10,
            backgroundColor: "transparent",
            color:
              theme.palette.mode === "light"
                ? colors.primary[500]
                : colors.secondary[500],
            borderRadius: "50%",
            zIndex: 1300,
            "&:hover, &.Mui-focusVisible": {
              animation: `${myEffect} 1.6s ${theme.transitions.easing.easeInOut}`,
            },
          }}
        >
          {/* SVG دایره‌ای نمایش میزان اسکرول */}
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
            <circle
              cx="18"
              cy="18"
              r="16"
              stroke="rgba(95, 58, 252, 0.2)"
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={0}
            />
            <circle
              cx="18"
              cy="18"
              r="16"
              stroke={
                theme.palette.mode === "light"
                  ? colors.primary[500]
                  : colors.secondary[500]
              }
              strokeWidth={2}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={(circumference * strokeOffset) / 100}
              style={{ transition: "stroke-dashoffset 0.6s ease-out" }}
            />
          </svg>

          <ExpandLess />
        </IconButton>
      )}
    </>
  );
};

export default BackToTop;
