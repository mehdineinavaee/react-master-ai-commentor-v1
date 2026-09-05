import { useState, useEffect } from "react";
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

const EditFaqs = (props) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { handleCloseDialog } = useDialogContext();
  const { putMethod } = useServices();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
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

  useEffect(() => {
    fillRow();
    // eslint-disable-next-line
  }, [props?.params]);

  function fillRow() {
    setQuestion(props?.params.question);
    setQuestionError("");
    setAnswer(props?.params.answer);
    setAnswerError("");
  }

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      if (!props?.params.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه سوال و جواب یافت نشد",
        });
        return;
      }

      const obj = {
        question: question,
        answer: answer,
      };

      const response = await putMethod(`/faqs/${props?.params.id}`, obj);

      props?.getFaqs();

      if (response) {
        handleOpenSnackbar({
          message: "سوال و جواب با موفقیت ویرایش شد",
        });
      }

      handleCloseDialog();
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "رکورد مورد نظر قبلاً حذف شده است",
        });
      }
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          question: setFaQuestionError,
          answer: setFaAnswerError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingUpdateButton(true);
    }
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
                  value={question ?? ""}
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
                  value={answer ?? ""}
                  onChange={handleAnswerChange}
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
          onClick={handleCloseDialog}
        >
          انصراف
        </Button>
        <Button
          variant="outlined"
          loadingPosition="start"
          loading={!loadingUpdateButton}
          disabled={!question || !answer}
          startIcon={<SaveOutlined />}
          onClick={handleUpdate}
        >
          ذخیره
        </Button>
      </DialogActions>
    </>
  );
};

export default EditFaqs;
