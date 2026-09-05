import { useState } from "react";
import useServices from "../../utils/useServices";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { useDialogContext } from "../../context/DialogContext";
import useFaqs from "../../hooks/useFaqs";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  TextField,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Stack,
} from "@mui/material";
import { CancelOutlined, SaveOutlined } from "@mui/icons-material";

const CreateFaqs = (props) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { handleCloseDialog } = useDialogContext();
  const { postMethod } = useServices();
  const [loadingStoreButton, setLoadingStoreButton] = useState(true);
  const {
    // values
    question,
    answer,

    // error messages
    questionError,
    answerError,

    // setters if needed elsewhere
    setQuestion,
    setAnswer,
    setQuestionError,
    setAnswerError,

    // handlers
    handleQuestionChange,
    handleAnswerChange,
  } = useFaqs();

  const handleStore = async () => {
    setLoadingStoreButton(false);

    try {
      const obj = {
        question: question,
        answer: answer,
      };

      const response = await postMethod("/faqs", obj);
      props?.getFaqs();

      if (response) {
        handleOpenSnackbar({
          message: "سوال و جواب با موفقیت ثبت شد",
        });
      }

      resetDialogItems();
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          question: setQuestionError,
          answer: setAnswerError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingStoreButton(true);
    }
  };

  const resetDialogItems = () => {
    handleCloseDialog();
    setQuestion("");
    setQuestionError("");
    setAnswer("");
    setAnswerError("");
  };

  return (
    <>
      <DialogContent>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
            <Stack direction="column" gap={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={faQuestion ?? ""}
                  onChange={handleQuestionChange}
                  autoComplete="off"
                  label="سوال"
                  multiline
                  rows={2}
                  required
                  slotProps={{
                    htmlInput: {
                      direction: "rtl",
                      textAlign: "justify",
                      maxLength: 200,
                    },
                  }}
                  error={Boolean(questionError)}
                  helperText={
                    questionError
                      ? questionError
                      : `${question?.length ?? 0}/200`
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={faAnswer ?? ""}
                  onChange={handleFaAnswerChange}
                  autoComplete="off"
                  label="جواب"
                  multiline
                  rows={3}
                  required
                  slotProps={{
                    htmlInput: {
                      direction: "rtl",
                      textAlign: "justify",
                      maxLength: 300,
                    },
                  }}
                  error={Boolean(answerError)}
                  helperText={
                    answerError ? answerError : `${answer?.length ?? 0}/300`
                  }
                />
              </Grid>
            </Stack>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          startIcon={<CancelOutlined />}
          onClick={resetDialogItems}
        >
          انصراف
        </Button>
        <Button
          variant="outlined"
          loadingPosition="start"
          loading={!loadingStoreButton}
          disabled={!question || !answer}
          startIcon={<SaveOutlined />}
          onClick={handleStore}
        >
          ذخیره
        </Button>
      </DialogActions>
    </>
  );
};

export default CreateFaqs;
