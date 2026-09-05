import { useContext, useState } from "react";
import { Bounce, Fade, Slide, Zoom } from "react-awesome-reveal";
import useServices from "../../utils/useServices";
import RolesContext from "../../context/RolesContext";
import { useDialogContext } from "../../context/DialogContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import {
  Button,
  Typography,
  Stack,
  DialogContent,
  Box,
  Stepper,
  Step,
  StepLabel,
  TextField,
  Grid,
} from "@mui/material";
import {
  DeleteOutlined,
  CancelOutlined,
  ArrowBackOutlined,
  DoneAll,
} from "@mui/icons-material";

const DeleteRoles = (props) => {
  const { getRoles } = useContext(RolesContext);
  const { deleteMethod } = useServices();
  const { handleCloseDialog } = useDialogContext();
  const { handleOpenSnackbar } = useSnackbarContext();
  const [loadingDestroyButton, setLoadingDestroyButton] = useState(false);

  const handleDestroy = async () => {
    setLoadingDestroyButton(true);

    try {
      await deleteMethod("/roles", props?.params?.id);
      getRoles();
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "رکورد مورد نظر قبلاً حذف شده است",
        });
      }
    } finally {
      setLoadingDestroyButton(false);
    }
  };

  const steps = [accuracy_information, final_removal];

  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  return (
    <>
      <DialogContent>
        <Box sx={{ width: "100%" }}>
          <Stepper activeStep={activeStep}>
            {steps.map((label, index) => {
              const stepProps = {};
              const labelProps = {};
              return (
                <Step key={label} {...stepProps}>
                  <StepLabel {...labelProps}>{label}</StepLabel>
                </Step>
              );
            })}
          </Stepper>
          {activeStep === steps.length ? (
            <Box>
              <Fade>
                <Typography
                  sx={{ mt: 2, mb: 1, fontWeight: "700", textAlign: "center" }}
                >
                  نقش و مجوز دسترسی با موفقیت حذف شد
                </Typography>
              </Fade>
              <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                <Box sx={{ flex: "1 1 auto" }} />
                <Button
                  variant="outlined"
                  startIcon={<CancelOutlined />}
                  onClick={handleCloseDialog}
                >
                  بستن
                </Button>
              </Box>
            </Box>
          ) : (
            <Box>
              <Box sx={{ mt: 2, mb: 1 }}>
                {activeStep === 0 ? (
                  <Grid container rowSpacing={1} columnSpacing={1}>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                      <Stack direction="row" spacing={1}>
                        <DoneAll color="primary" />
                        <Typography
                          component="span"
                          variant="body1"
                          color="primary"
                          sx={{ fontWeight: "700" }}
                        >
                          نام نقش:
                        </Typography>
                      </Stack>
                      <TextField
                        fullWidth
                        variant="outlined"
                        type="text"
                        value={props?.params?.role_name ?? ""}
                        slotProps={{
                          htmlInput: {
                            style: { direction: "rtl", textAlign: "center" },
                            readOnly: true,
                          },
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                      <Stack direction="row" spacing={1}>
                        <DoneAll color="primary" />
                        <Typography
                          component="span"
                          variant="body1"
                          color="primary"
                          sx={{ fontWeight: "700" }}
                        >
                          شناسه نقش:
                        </Typography>
                      </Stack>
                      <TextField
                        fullWidth
                        variant="outlined"
                        type="text"
                        value={props?.params?.role_key ?? ""}
                        slotProps={{
                          htmlInput: {
                            style: { direction: "ltr", textAlign: "center" },
                            readOnly: true,
                          },
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                      <Stack direction="row" spacing={1}>
                        <DoneAll color="primary" />
                        <Typography
                          component="span"
                          variant="body1"
                          color="primary"
                          sx={{ fontWeight: "700" }}
                        >
                          اولویت نقش:
                        </Typography>
                      </Stack>
                      <TextField
                        fullWidth
                        variant="outlined"
                        type="text"
                        value={props?.params?.priority ?? ""}
                        slotProps={{
                          htmlInput: {
                            style: { direction: "ltr", textAlign: "center" },
                            readOnly: true,
                          },
                        }}
                      />
                    </Grid>
                  </Grid>
                ) : (
                  <Stack
                    direction="column"
                    gap={2}
                    sx={{ alignItems: "center" }}
                  >
                    <Slide triggerOnce={true}>
                      <DeleteForever />
                    </Slide>
                    <Zoom>
                      <Box sx={{ textAlign: "center" }}>
                        <Typography
                          variant="h6"
                          component="span"
                          sx={{ fontWeight: 700 }}
                        >
                          آیا از حذف اطمینان دارید؟
                        </Typography>
                      </Box>
                    </Zoom>
                    <Bounce>
                      <Typography
                        variant="h6"
                        component="span"
                        sx={{ fontWeight: 700 }}
                      >
                        <Box sx={{ textAlign: "center" }}>
                          با کلیک روی دکمه "موافقم" امکان بازگشت وجود ندارد.
                        </Box>
                      </Typography>
                    </Bounce>
                  </Stack>
                )}
              </Box>
              <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<CancelOutlined />}
                  onClick={handleCloseDialog}
                >
                  انصراف
                </Button>
                <Box sx={{ flex: "1 1 auto" }} />

                {activeStep === steps.length - 1 ? (
                  <Button
                    variant="outlined"
                    startIcon={<DeleteOutlined />}
                    loadingPosition="start"
                    loading={loadingDestroyButton}
                    onClick={handleDestroy}
                  >
                    موافقم
                  </Button>
                ) : (
                  <Button
                    variant="outlined"
                    endIcon={<ArrowBackOutlined />}
                    onClick={handleNext}
                  >
                    بعدی
                  </Button>
                )}
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>
    </>
  );
};

export default DeleteRoles;
