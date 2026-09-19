import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/X";

import SitemarkIcon from "../components/SitemarkIcon";
import Copyright from "./Copyright";

import enamadLogo from "../../assets/images/Behpardakht.png";
import behpardakhtLogo from "../../assets/images/Behpardakht.png";
import MasterItFavicon from "../../assets/images/favicon.ico";

export default function Footer() {
  const trustBoxSx = (theme, brandColor) => ({
    width: {
      xs: 90,
      sm: 110,
    },

    minHeight: {
      xs: 70,
      sm: 95,
    },

    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    position: "relative",
    overflow: "hidden",

    borderRadius: 3.5,

    backgroundColor: brandColor,

    border: `1px solid ${theme.border.subtle}`,

    textDecoration: "none",

    transition:
      "transform .3s ease, border-color .3s ease, box-shadow .3s ease",

    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,

      background: `linear-gradient(
      135deg,
      ${theme.palette.primary.main}08,
      transparent 60%
    )`,

      opacity: 0,

      transition: "opacity .3s ease",
    },

    "&:hover": {
      transform: "translateY(-4px)",
      borderColor: `${theme.palette.primary.main}55`,
      boxShadow: `0 12px 30px ${theme.palette.primary.main}10`,
    },

    "&:hover::before": {
      opacity: 1,
    },

    "& img": {
      position: "relative",
      zIndex: 1,

      width: "auto",
      maxWidth: "60%",

      maxHeight: {
        xs: 45,
        sm: 55,
      },

      objectFit: "contain",

      transition: "transform .3s ease",
    },

    "&:hover img": {
      transform: "scale(1.06)",
    },
  });

  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          py: { xs: 5, md: 6 },
        }}
      >
        {/* بخش اصلی فوتر */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr 1fr",
            },
            alignItems: "center",
            gap: { xs: 5, md: 3 },
          }}
        >
          {/* =========================
              ستون اول - لوگو
          ========================== */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <SitemarkIcon width={150} />

            <Box sx={{ mt: 1 }}>
              <Copyright />
            </Box>
          </Box>

          {/* =========================
              ستون دوم - نمادها
          ========================== */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                mb: 2,
                color: "text.secondary",
                fontWeight: 600,
              }}
            >
              نمادهای اعتماد و پرداخت
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: "center", alignItems: "center" }}
            >
              {/* اینماد */}
              <Box
                component="a"
                href="https://www.bankmellat.ir/"
                target="_blank"
                rel="noopener noreferrer"
                title="نماد اعتماد الکترونیکی"
                sx={(theme) => trustBoxSx(theme, theme.palette.brand.enamad)}
              >
                <Box
                  component="img"
                  src={enamadLogo}
                  alt="نماد اعتماد الکترونیکی"
                />
              </Box>

              {/* به پرداخت ملت */}
              <Box
                component="a"
                href="https://www.bankmellat.ir/"
                target="_blank"
                rel="noopener noreferrer"
                title="پرداخت الکترونیک ملت"
                sx={(theme) => trustBoxSx(theme, theme.palette.brand.enamad)}
              >
                <Box
                  component="img"
                  src={behpardakhtLogo}
                  alt="پرداخت الکترونیک ملت"
                />
              </Box>
            </Stack>
          </Box>

          {/* =========================
              ستون سوم - شبکه‌های اجتماعی
          ========================== */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                mb: 1,
                fontWeight: 600,
              }}
            >
              ما را دنبال کنید
            </Typography>

            <Stack
              direction="row"
              spacing={1}
              sx={{
                color: "text.secondary",
              }}
            >
              <IconButton
                color="inherit"
                size="small"
                href="https://github.com/mui"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </IconButton>

              <IconButton
                color="inherit"
                size="small"
                href="https://x.com/MaterialUI"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <TwitterIcon />
              </IconButton>

              <IconButton
                color="inherit"
                size="small"
                href="https://www.linkedin.com/company/mui/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Box>
        </Box>

        {/* خط پایین */}
        <Box
          sx={{
            mt: 5,
            pt: 3,
            borderTop: "1px solid",
            borderColor: "divider",
            textAlign: "center",
          }}
        >
          <Typography variant="caption">
            <a href="https://mstrit.com" target="_blank">
              طراحی و توسعه&nbsp;
              <img
                src={MasterItFavicon}
                alt="Master it"
                style={{
                  width: 15,
                }}
              />
              &nbsp;مسترایت
            </a>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
