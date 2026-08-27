import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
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

import { tokens } from "../../theme";

export default function Footer() {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);

  const logoBoxStyle = {
    width: 90,
    height: 90,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:
      mode === "light" ? colors.primary[500] : colors.secondary[500],
    borderRadius: 2,
    border: "1px solid",
    borderColor: "divider",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
    transition: "all 0.2s ease",

    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.12)",
    },
  };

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
              <Link
                href="https://trustseal.enamad.ir/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  textDecoration: "none",
                }}
              >
                <Box sx={logoBoxStyle}>
                  <Box
                    component="img"
                    src={enamadLogo}
                    alt="نماد اعتماد الکترونیکی"
                    sx={{
                      width: 65,
                      height: 65,
                      objectFit: "contain",
                    }}
                  />
                </Box>
              </Link>

              {/* به پرداخت ملت */}
              <Link
                href="https://www.behpardakht.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  textDecoration: "none",
                }}
              >
                <Box sx={logoBoxStyle}>
                  <Box
                    component="img"
                    src={behpardakhtLogo}
                    alt="به پرداخت ملت"
                    sx={{
                      width: 65,
                      height: 65,
                      objectFit: "contain",
                    }}
                  />
                </Box>
              </Link>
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
                color: "text.secondary",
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
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
            }}
          >
            <a
              href="https://mstrit.com"
              target="_blank"
              style={{ color: "#0a66c2" }}
            >
              طراحی و توسعه{" "}
              <img
                src={MasterItFavicon}
                alt="Master it"
                style={{
                  width: 15,
                }}
              />
              &nbsp;Master it
            </a>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
