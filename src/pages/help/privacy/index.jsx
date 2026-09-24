import { useContext, useEffect, useRef, useState } from "react";
import { Fade } from "react-awesome-reveal";
import PrivacyContext from "../../../context/PrivacyContext";
import PageHeader from "../../../components/PageHeader";
import {
  Typography,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Skeleton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const Privacy = () => {
  const isMounted = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const { getAllPrivacies, privacies } = useContext(PrivacyContext);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  useEffect(() => {
    if (!isMounted.current) {
      getAllPrivacies();
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, []);

  return (
    <Fade triggerOnce={true}>
      {/* Header */}
      <PageHeader
        title="قوانین و مقررات"
        description="ثبت‌نام در این سایت به منزله قبول تمامی قوانین و مقررات زیر می‌باشد"
      />

      {privacies?.data?.map((item, index) => (
        <Accordion
          key={index}
          expanded={expanded === "panel" + index}
          onChange={handleChange("panel" + index)}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            id={`panel${index}-header`}
          >
            {privacies?.loading ? (
              <Skeleton
                width="100%"
                height="30px"
                padding="0px 16px"
                variant="rectangular"
                sx={{
                  boxShadow:
                    "0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)",
                }}
              />
            ) : (
              <Typography color="text.primary">
                {index + 1}.&nbsp;
                {item?.title}
              </Typography>
            )}
          </AccordionSummary>
          <AccordionDetails>
            {privacies?.loading ? (
              <Skeleton
                width="100%"
                height="30px"
                padding="8px 16px 16px"
                variant="rectangular"
              />
            ) : (
              <Typography sx={{ textAlign: "justify" }}>
                {item?.policy_text}
              </Typography>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Fade>
  );
};

export default Privacy;
