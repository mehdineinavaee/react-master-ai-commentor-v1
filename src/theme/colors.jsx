export const colors = {
  // ==========================================
  // BASE
  // ==========================================

  black: "#000000",
  white: "#FFFFFF",

  // ==========================================
  // GREY / NEUTRAL
  // ==========================================

  grey: {
    100: "#E0E0E0",
    200: "#C2C2C2",
    300: "#A3A3A3",
    400: "#858585",
    500: "#666666",
    600: "#525252",
    700: "#3D3D3D",
    800: "#292929",
    900: "#141414",
  },

  // ==========================================
  // PRIMARY
  // Brand Blue
  // ==========================================

  primary: {
    100: "#021427",
    200: "#04294E",
    300: "#063D74",
    400: "#08529B",
    500: "#0A66C2",
    600: "#3B85CE",
    700: "#6CA3DA",
    800: "#9DC2E7",
    900: "#CEE0F3",
  },

  // ==========================================
  // SECONDARY
  // Brand Orange
  // ==========================================

  secondary: {
    100: "#2E1101",
    200: "#5C2202",
    300: "#893402",
    400: "#B74503",
    500: "#E55604",
    600: "#EA7836",
    700: "#EF9A68",
    800: "#F5BB9B",
    900: "#FADDCD",
  },

  // ==========================================
  // BACKGROUND
  // ==========================================

  background: {
    light: {
      // Main application background
      default: "#F5F7FB",

      // Main content / cards
      paper: "#FFFFFF",

      // Subtle sections
      subtle: "#E8EDF5",
    },

    dark: {
      // Neutral dark background
      default: "#10141C",

      // Elevated content / cards
      paper: "#171C24",

      // Subtle sections
      subtle: "#202731",
    },
  },

  // ==========================================
  // SURFACE
  // ==========================================

  surface: {
    light: {
      // Main surface
      main: "#FFFFFF",

      // Slightly elevated surface
      elevated: "#F3F8FC",

      // Muted surface
      muted: "#EAF3FC",
    },

    dark: {
      // Main surface
      main: "#171C24",

      // Elevated surface
      elevated: "#1D242E",

      // Muted surface
      muted: "#222B36",
    },
  },

  // ==========================================
  // SEMANTIC COLORS
  // ==========================================

  semantic: {
    light: {
      // ----------------------------------------
      // BORDER
      // ----------------------------------------

      border: {
        subtle: "rgba(0, 0, 0, 0.08)",
        default: "rgba(0, 0, 0, 0.12)",
        strong: "rgba(0, 0, 0, 0.20)",
      },

      // ----------------------------------------
      // OVERLAY
      // ----------------------------------------

      overlay: {
        light: "rgba(0, 0, 0, 0.04)",
        medium: "rgba(0, 0, 0, 0.08)",
        strong: "rgba(0, 0, 0, 0.12)",
      },

      // ----------------------------------------
      // INTERACTION
      // ----------------------------------------

      interaction: {
        track: "rgba(0, 0, 0, 0.10)",
        hover: "rgba(0, 0, 0, 0.04)",
        active: "rgba(0, 0, 0, 0.08)",
        focus: "rgba(10, 102, 194, 0.18)",
      },
    },

    dark: {
      // ----------------------------------------
      // BORDER
      // ----------------------------------------

      border: {
        subtle: "rgba(255, 255, 255, 0.08)",
        default: "rgba(255, 255, 255, 0.12)",
        strong: "rgba(255, 255, 255, 0.20)",
      },

      // ----------------------------------------
      // OVERLAY
      // ----------------------------------------

      overlay: {
        light: "rgba(255, 255, 255, 0.04)",
        medium: "rgba(255, 255, 255, 0.08)",
        strong: "rgba(255, 255, 255, 0.12)",
      },

      // ----------------------------------------
      // INTERACTION
      // ----------------------------------------

      interaction: {
        track: "rgba(255, 255, 255, 0.10)",
        hover: "rgba(255, 255, 255, 0.06)",
        active: "rgba(255, 255, 255, 0.10)",
        focus: "rgba(59, 133, 206, 0.28)",
      },
    },
  },

  // ==========================================
  // GRADIENT
  // ==========================================

  gradient: {
    light: {
      // Primary + Secondary brand atmosphere
      page: `
        linear-gradient(
          135deg,
          #F8FBFF 0%,
          #EAF3FC 50%,
          #FFF7F2 100%
        )
      `,

      drawer: `
        radial-gradient(
          circle at 10% 10%,
          rgba(10, 102, 194, 0.10) 0%,
          transparent 35%
        ),
        radial-gradient(
          circle at 90% 90%,
          rgba(229, 86, 4, 0.08) 0%,
          transparent 35%
        ),
        linear-gradient(
          135deg,
          #F8FBFF 0%,
          #EAF3FC 50%,
          #FFF7F2 100%
        )
      `,

      menu: `
        linear-gradient(
          145deg,
          #FFFFFF 0%,
          #F3F8FC 100%
        )
      `,
    },

    dark: {
      // Neutral dark base with subtle brand atmosphere
      page: `
        linear-gradient(
          135deg,
          #0D1118 0%,
          #151B24 50%,
          #11151D 100%
        )
      `,

      drawer: `
        radial-gradient(
          circle at 10% 10%,
          rgba(10, 102, 194, 0.18) 0%,
          transparent 40%
        ),
        radial-gradient(
          circle at 90% 90%,
          rgba(229, 86, 4, 0.10) 0%,
          transparent 40%
        ),
        linear-gradient(
          135deg,
          #0D1118 0%,
          #151B24 50%,
          #11151D 100%
        )
      `,

      menu: `
        linear-gradient(
          145deg,
          #1D242E 0%,
          #171C24 100%
        )
      `,
    },
  },

  // ==========================================
  // SHADOW
  // ==========================================

  shadow: {
    light: {
      sm: "0 2px 8px rgba(0, 0, 0, 0.10)",

      md: "0 10px 30px rgba(0, 0, 0, 0.12)",

      drawer: "2px 0 8px rgba(0, 0, 0, 0.10)",
    },

    dark: {
      sm: "0 2px 8px rgba(0, 0, 0, 0.30)",

      md: "0 10px 30px rgba(0, 0, 0, 0.45)",

      drawer: "2px 0 8px rgba(0, 0, 0, 0.60)",
    },
  },

  // ==========================================
  // STATUS
  // ==========================================

  status: {
    success: {
      main: "#2E7D32",
      light: "#4CAF50",
      dark: "#1B5E20",
    },

    warning: {
      main: "#ED6C02",
      light: "#FF9800",
      dark: "#E65100",
    },

    error: {
      main: "#D32F2F",
      light: "#EF5350",
      dark: "#C62828",
    },

    info: {
      main: "#0288D1",
      light: "#03A9F4",
      dark: "#01579B",
    },
  },

  // ==========================================
  // EXTERNAL BRANDS
  // ==========================================
  // These colors belong to external services
  // and must remain independent from the
  // application's primary/secondary colors.

  brand: {
    enamad: {
      light: "#455A64",
      dark: "#263238",
    },

    behpardakht: {
      light: "#1565C0",
      dark: "#0D47A1",
    },
  },
};
