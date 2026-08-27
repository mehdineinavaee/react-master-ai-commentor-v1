import { useContext, useEffect } from "react";
import { useDialogContext } from "../../context/DialogContext";
import FaqsContext from "../../context/FaqsContext";
import { Button, Stack } from "@mui/material";
import CustomDataGrid from "../../components/CustomDataGrid";
import { Add, Edit, Delete } from "@mui/icons-material";
import CreateFaqs from "./CreateFaqs";
import EditFaqs from "./EditFaqs";
import DeleteFaqs from "./DeleteFaqs";

const FaqsTable = () => {
  const { handleOpenDialog } = useDialogContext();
  const { getFaqs, faqs, setFaqs, selectedRow, setSelectedRow } = useContext(FaqsContext);

  useEffect(() => {
    getFaqs();
    // eslint-disable-next-line
  }, [faqs?.pagination?.rows, faqs?.pagination?.total, faqs?.pagination?.page]);

  const columns = [
    {
      field: "id",
      headerName: "ردیف",
      filterable: false,
      renderCell: (params) =>
        params.api.getAllRowIds().indexOf(params.id) + faqs?.pagination?.from,
    },
    {
      field: "question",
      headerName: "سوال",
      flex: 1,
    },
    {
      field: "answer",
      headerName: "جواب",
      flex: 1,
    },
  ];

  return (
    <>
      <Stack direction="row" spacing={1}>
        <Button
          onClick={() =>
            handleOpenDialog(
              "sm", // xs sm md lg xl
              "افزودن سوال و جواب",
              <CreateFaqs getFaqs={getFaqs} />
            )
          }
          variant="outlined"
          startIcon={<Add />}
        >
          افزودن
        </Button>
        <Button
          onClick={() =>
            handleOpenDialog(
              "sm", // xs sm md lg xl
              "ویرایش سوال و جواب",
              <EditFaqs params={selectedRow} getFaqs={getFaqs} />
            )
          }
          variant="outlined"
          startIcon={<Edit />}
          disabled={!selectedRow}
        >
          ویرایش
        </Button>
        <Button
          onClick={() =>
            handleOpenDialog(
              "sm", // xs sm md lg xl
              "",
              <DeleteFaqs params={selectedRow} getFaqs={getFaqs} />
            )
          }
          variant="outlined"
          startIcon={<Delete />}
          disabled={!selectedRow}
        >
          حذف
        </Button>
      </Stack>
      <CustomDataGrid
        loading={faqs?.loading}
        myData={faqs?.faqs}
        myColumns={columns}
        setSelectedRow={setSelectedRow}
        setFunc={setFaqs}
        from={faqs?.pagination?.from}
        to={faqs?.pagination?.to}
        total={faqs?.pagination?.total}
      />
    </>
  );
};

export default FaqsTable;
