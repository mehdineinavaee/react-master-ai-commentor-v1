import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";

const MobilePreview = ({ children, width = 320, height = 650 }) => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        direction: "ltr",
      }}
    >
      {/* Phone */}
      <Box
        sx={{
          position: "relative",

          width: {
            xs: Math.min(width, 280),
            sm: Math.min(width, 300),
            md: width,
          },

          height: {
            xs: Math.min(height, 570),
            sm: Math.min(height, 610),
            md: height,
          },

          flexShrink: 0,

          p: "7px",

          borderRadius: {
            xs: "42px",
            md: "48px",
          },

          background: (theme) =>
            theme.palette.mode === "dark"
              ? "linear-gradient(145deg, #3d3d42 0%, #111113 45%, #050505 100%)"
              : "linear-gradient(145deg, #55555a 0%, #1d1d20 45%, #080808 100%)",

          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 25px 60px rgba(0, 0, 0, 0.55), inset 0 0 0 1px rgba(255,255,255,0.12)"
              : "0 25px 60px rgba(0, 0, 0, 0.25), inset 0 0 0 1px rgba(255,255,255,0.18)",

          transition: "all 0.3s ease",
        }}
      >
        {/* Titanium frame */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,

            borderRadius: {
              xs: "42px",
              md: "48px",
            },

            pointerEvents: "none",

            border: "1px solid rgba(255,255,255,0.22)",

            boxShadow:
              "inset 1px 1px 2px rgba(255,255,255,0.25), inset -1px -1px 2px rgba(0,0,0,0.8)",
          }}
        />

        {/* Side buttons */}
        <Box
          sx={{
            position: "absolute",
            left: -3,
            top: "26%",
            width: 3,
            height: 58,
            borderRadius: "3px 0 0 3px",
            background:
              "linear-gradient(to right, #111 0%, #777 50%, #222 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.45)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            right: -3,
            top: "21%",
            width: 3,
            height: 72,
            borderRadius: "0 3px 3px 0",
            background:
              "linear-gradient(to left, #111 0%, #777 50%, #222 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.45)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            right: -3,
            top: "34%",
            width: 3,
            height: 72,
            borderRadius: "0 3px 3px 0",
            background:
              "linear-gradient(to left, #111 0%, #777 50%, #222 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.45)",
          }}
        />

        {/* Screen */}
        <Box
          sx={{
            position: "relative",

            width: "100%",
            height: "100%",

            overflow: "hidden",

            borderRadius: {
              xs: "36px",
              md: "42px",
            },

            backgroundColor: (theme) => theme.palette.background.default,

            color: (theme) => theme.palette.text.primary,

            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.7)",

            direction: "rtl",
          }}
        >
          {/* Dynamic Island */}
          <Box
            sx={{
              position: "absolute",
              zIndex: 20,

              top: 11,
              left: "50%",

              transform: "translateX(-50%)",

              width: {
                xs: 92,
                sm: 98,
                md: 104,
              },

              height: {
                xs: 27,
                sm: 28,
                md: 30,
              },

              borderRadius: "20px",

              background: "linear-gradient(145deg, #050505 0%, #151515 100%)",

              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.08), 0 1px 4px rgba(0,0,0,0.45)",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,

                borderRadius: "50%",

                background:
                  "radial-gradient(circle at 35% 30%, #4b4b52 0%, #111 60%, #000 100%)",

                boxShadow: "inset 0 0 2px rgba(255,255,255,0.15)",
              }}
            />
          </Box>

          {/* Screen content */}
          <Box
            sx={{
              width: "100%",
              height: "100%",

              overflow: "hidden",

              display: "flex",
              flexDirection: "column",

              boxSizing: "border-box",

              pt: {
                xs: "44px",
                sm: "46px",
                md: "48px",
              },

              pb: "18px",

              bgcolor: "background.default",
            }}
          >
            {/* Status Bar */}
            <Box
              sx={{
                height: 42,
                px: 2.5,
                pt: 1.5,

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                direction: "rtl",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                9:41
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 14,
                    height: 7,
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "text.primary",
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: 1,
                      top: 1,
                      bottom: 1,
                      width: "70%",
                      borderRadius: 0.5,
                      bgcolor: "text.primary",
                    }}
                  />
                </Box>
              </Box>
            </Box>
            {children}
          </Box>

          {/* Bottom home indicator */}
          <Box
            sx={{
              position: "absolute",

              zIndex: 20,

              bottom: 7,
              left: "50%",

              transform: "translateX(-50%)",

              width: {
                xs: 86,
                sm: 90,
                md: 96,
              },

              height: 4,

              borderRadius: "10px",

              backgroundColor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(255,255,255,0.85)"
                  : "rgba(0,0,0,0.75)",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

MobilePreview.propTypes = {
  children: PropTypes.node,
  width: PropTypes.number,
  height: PropTypes.number,
};

export default MobilePreview;
