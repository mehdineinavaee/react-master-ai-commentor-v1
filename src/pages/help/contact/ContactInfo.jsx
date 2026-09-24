import {
  Box,
  Card,
  CardContent,
  Divider,
  Link,
  Typography,
} from "@mui/material";

import {
  EmailRounded,
  LocationOnRounded,
  PhoneRounded,
} from "@mui/icons-material";

const ContactItem = ({ icon, title, children }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "flex-start",
      gap: 1.5,
      py: 1.75,
    }}
  >
    <Box
      sx={{
        width: 42,
        height: 42,
        minWidth: 42,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "action.hover",
        color: "primary.main",
      }}
    >
      {icon}
    </Box>

    <Box sx={{ minWidth: 0, flex: 1 }}>
      <Typography variant="body2" fontWeight={700} sx={{ mb: 0.75 }}>
        {title}
      </Typography>

      {children}
    </Box>
  </Box>
);

const PhoneRow = ({ label, value }) => {
  if (!value) return null;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        direction: "ltr",
        width: "100%",
        minWidth: 0,
        mb: 0.75,
      }}
    >
      <Typography
        component="span"
        sx={{
          direction: "ltr",
          whiteSpace: "nowrap",
          color: "text.secondary",
          fontSize: "0.875rem",
          flexShrink: 0,
        }}
      >
        {label}:
      </Typography>

      <Link
        component="a"
        href={`tel:${value}`}
        underline="none"
        dir="rtl"
        sx={{
          direction: "rtl",
          unicodeBidi: "isolate",
          display: "inline-block",
          flexShrink: 0,
          whiteSpace: "nowrap",
          color: "text.secondary",
          fontVariantNumeric: "tabular-nums",
          "&:hover": {
            color: "primary.main",
          },
        }}
      >
        {value}
      </Link>
    </Box>
  );
};

const EmailRow = ({ value }) => {
  if (!value) return null;

  return (
    <Link
      component="a"
      href={`mailto:${value}`}
      underline="hover"
      dir="rtl"
      sx={{
        display: "block",
        direction: "rtl",
        unicodeBidi: "isolate",
        width: "100%",
        minWidth: 0,
        color: "text.secondary",
        fontSize: "0.875rem",
        lineHeight: 1.8,
        overflowWrap: "anywhere",
        wordBreak: "break-word",
        textAlign: "right",
      }}
    >
      {value}
    </Link>
  );
};

const ContactInfo = ({
  phone = "",
  telephone = "",
  address = "",
  email1 = "",
  email2 = "",
}) => {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2.5, sm: 3, md: 4 },
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          اطلاعات تماس
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.8,
            mb: 2,
          }}
        >
          راه‌های ارتباطی با مجموعه را از این بخش مشاهده کنید.
        </Typography>

        <Divider />

        {(phone || telephone) && (
          <ContactItem
            icon={<PhoneRounded fontSize="small" />}
            title="شماره تماس"
          >
            <Box sx={{ width: "100%", overflow: "hidden" }}>
              <PhoneRow label="موبایل" value={phone} />
              <PhoneRow label="تلفن" value={telephone} />
            </Box>
          </ContactItem>
        )}

        {(email1 || email2) && (
          <>
            <Divider />

            <ContactItem icon={<EmailRounded fontSize="small" />} title="ایمیل">
              <Box
                sx={{
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                }}
              >
                {email1 && (
                  <Box
                    sx={{
                      width: "100%",
                      minWidth: 0,
                      mb: email2 ? 1 : 0,
                    }}
                  >
                    <EmailRow value={email1} />
                  </Box>
                )}

                {email2 && (
                  <Box sx={{ width: "100%", minWidth: 0 }}>
                    <EmailRow value={email2} />
                  </Box>
                )}
              </Box>
            </ContactItem>
          </>
        )}

        {address && (
          <>
            <Divider />

            <ContactItem
              icon={<LocationOnRounded fontSize="small" />}
              title="آدرس"
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  lineHeight: 1.9,
                  wordBreak: "break-word",
                }}
              >
                {address}
              </Typography>
            </ContactItem>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ContactInfo;
