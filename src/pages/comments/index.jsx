import { useContext, useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Card,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  ChatRounded,
  AutoAwesomeRounded,
  CheckCircleRounded,
  BlockRounded,
  SearchRounded,
  MoreVertRounded,
  ReplyRounded,
  AutoFixHighRounded,
  VisibilityOffRounded,
  DeleteOutlineRounded,
  SendRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";

import { english2persian } from "../../components/ConvertDigits";

import CommentsContext from "../../context/CommentsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import ReplyDialog from "./components/ReplyDialog";

const statusConfig = {
  pending: {
    label: "منتظر بررسی",
    color: "warning",
  },
  replied: {
    label: "پاسخ داده شده",
    color: "success",
  },
  hidden: {
    label: "مخفی",
    color: "default",
  },
  deleted: {
    label: "حذف شده",
    color: "error",
  },
  spam: {
    label: "اسپم",
    color: "error",
  },
};

const mediaTypeConfig = {
  post: "پست",
  reel: "ریلز",
  story: "استوری",
  live: "لایو",
};

const Comments = () => {
  const {
    comments,
    getComments,
    commentStats,
    getCommentStats,
    replyToComment,
    aiReplyToComment,
    updateCommentStatus,
    deleteComment,
  } = useContext(CommentsContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedComment, setSelectedComment] = useState(null);

  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [replyTarget, setReplyTarget] = useState(null);

  useEffect(() => {
    getCommentStats();
    getComments();
  }, [getCommentStats, getComments]);

  const handleMenuOpen = (event, comment) => {
    setMenuAnchor(event.currentTarget);
    setSelectedComment(comment);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedComment(null);
  };

  const handleSearch = () => {
    getComments({
      search,
      status: statusFilter || undefined,
    });
  };

  const handlePageChange = (event, newPage) => {
    getComments({
      page: newPage + 1,
      search,
      status: statusFilter || undefined,
    });
  };

  const handleOpenReplyDialog = (comment) => {
    setReplyTarget(comment);
    setReplyDialogOpen(true);
  };

  const handleCloseReplyDialog = () => {
    setReplyTarget(null);
    setReplyDialogOpen(false);
  };

  const handleSendReply = async (body) => {
    try {
      const response = await replyToComment(replyTarget.id, body);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: response?.data?.message ?? "پاسخ ارسال شد.",
        });

        return true;
      }

      return false;
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "ارسال پاسخ با خطا مواجه شد.",
      });

      return false;
    }
  };

  const handleAiReply = async () => {
    const comment = selectedComment;

    handleMenuClose();

    try {
      const response = await aiReplyToComment(comment.id);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message:
            response?.data?.message ??
            "تولید پاسخ با هوش مصنوعی در صف انجام گرفت.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "درخواست پاسخ هوش مصنوعی با خطا مواجه شد.",
      });
    }
  };

  const handleHide = async () => {
    const comment = selectedComment;

    handleMenuClose();

    try {
      const response = await updateCommentStatus(comment.id, "hidden");

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: "کامنت مخفی شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "مخفی کردن کامنت با خطا مواجه شد.",
      });
    }
  };

  const handleSpam = async () => {
    const comment = selectedComment;

    handleMenuClose();

    try {
      const response = await updateCommentStatus(comment.id, "spam");

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: "کامنت به عنوان اسپم علامت‌گذاری شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "علامت‌گذاری اسپم با خطا مواجه شد.",
      });
    }
  };

  const handleDelete = async () => {
    const comment = selectedComment;

    handleMenuClose();

    try {
      const response = await deleteComment(comment.id);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: response?.data?.message ?? "کامنت حذف شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "حذف کامنت با خطا مواجه شد.",
      });
    }
  };

  const stats = [
    {
      title: "کل کامنت‌ها",
      value: english2persian(String(commentStats?.data?.total ?? 0)),
      icon: ChatRounded,
    },
    {
      title: "پاسخ داده شده",
      value: english2persian(String(commentStats?.data?.replied ?? 0)),
      icon: CheckCircleRounded,
    },
    {
      title: "پاسخ خودکار",
      value: english2persian(String(commentStats?.data?.auto_replied ?? 0)),
      icon: AutoAwesomeRounded,
    },
    {
      title: "منتظر بررسی",
      value: english2persian(String(commentStats?.data?.pending ?? 0)),
      icon: BlockRounded,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="کامنت‌ها"
        description="مدیریت و بررسی کامنت‌های اینستاگرام"
        icon={ChatRounded}
      />

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {stats.map((item) => (
          <Grid
            key={item.title}
            size={{
              xs: 12,
              sm: 6,
              lg: 3,
            }}
          >
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>

      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            p: 2.5,
            alignItems: { sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <TextField
            size="small"
            placeholder="جستجوی کامنت یا نام کاربری..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            sx={{ minWidth: { sm: 300 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            select
            size="small"
            label="وضعیت"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);

              getComments({
                search,
                status: e.target.value || undefined,
              });
            }}
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="">همه</MenuItem>

            {Object.entries(statusConfig).map(([value, config]) => (
              <MenuItem key={value} value={value}>
                {config.label}
              </MenuItem>
            ))}
          </TextField>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>کاربر</TableCell>
                <TableCell>کامنت</TableCell>
                <TableCell align="center">نوع رسانه</TableCell>
                <TableCell align="center">وضعیت</TableCell>
                <TableCell align="center">پاسخ</TableCell>
                <TableCell align="center">تاریخ دریافت</TableCell>
                <TableCell align="center">عملیات</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {comments.loading ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 4,
                      }}
                    >
                      <CircularProgress size={28} />
                    </Box>
                  </TableCell>
                </TableRow>
              ) : comments.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      align="center"
                      sx={{ py: 4 }}
                    >
                      کامنتی یافت نشد.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                comments.data.map((comment) => {
                  const status =
                    statusConfig[comment.status] ?? statusConfig.pending;

                  return (
                    <TableRow key={comment.id} hover>
                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={1.5}
                          sx={{ alignItems: "center" }}
                        >
                          <Avatar
                            src={comment.author_profile_picture}
                            alt={comment.author_username ?? "user"}
                            sx={{ width: 36, height: 36 }}
                          >
                            {(
                              comment.author_username ?? "U"
                            ).charAt(0).toUpperCase()}
                          </Avatar>

                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {comment.author_name ??
                                comment.author_username ??
                                "کاربر"}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              @{comment.author_username ?? "unknown"}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell
                        sx={{
                          maxWidth: 320,
                          whiteSpace: "normal",
                        }}
                      >
                        <Typography variant="body2">{comment.body}</Typography>
                      </TableCell>

                      <TableCell align="center">
                        <Chip
                          label={
                            mediaTypeConfig[comment.media_type] ??
                            comment.media_type
                          }
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>

                      <TableCell align="center">
                        <Chip
                          label={status.label}
                          color={status.color}
                          size="small"
                          variant={
                            comment.status === "pending"
                              ? "outlined"
                              : "filled"
                          }
                        />
                      </TableCell>

                      <TableCell align="center">
                        {comment.reply_body ? (
                          <Tooltip title={comment.reply_body}>
                            <Chip
                              icon={<ReplyRounded />}
                              label={comment.is_ai_reply ? "AI" : "دستی"}
                              size="small"
                              color="info"
                              variant="outlined"
                            />
                          </Tooltip>
                        ) : (
                          <Typography variant="caption" color="text.secondary">
                            —
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell align="center">
                        <Typography variant="body2">
                          {comment.received_at
                            ? english2persian(
                                new Date(comment.received_at).toLocaleDateString(
                                  "fa-IR",
                                ),
                              )
                            : "—"}
                        </Typography>
                      </TableCell>

                      <TableCell align="center">
                        <Tooltip title="پاسخ">
                          <IconButton
                            size="small"
                            color="primary"
                            disabled={comment.status === "replied"}
                            onClick={() => handleOpenReplyDialog(comment)}
                          >
                            <SendRounded fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, comment)}
                        >
                          <MoreVertRounded fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={comments.pagination.total}
          page={(comments.pagination.page ?? 1) - 1}
          onPageChange={handlePageChange}
          rowsPerPage={comments.pagination.rows}
          rowsPerPageOptions={[15]}
          labelDisplayedRows={({ from, to, count }) =>
            english2persian(`${from} - ${to} از ${count}`)
          }
        />
      </Card>

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <MenuItem onClick={handleAiReply}>
          <AutoFixHighRounded fontSize="small" sx={{ mr: 1.25 }} />
          پاسخ با هوش مصنوعی
        </MenuItem>

        <MenuItem onClick={handleHide}>
          <VisibilityOffRounded fontSize="small" sx={{ mr: 1.25 }} />
          مخفی کردن
        </MenuItem>

        <MenuItem onClick={handleSpam}>
          <BlockRounded fontSize="small" sx={{ mr: 1.25 }} />
          علامت‌گذاری اسپم
        </MenuItem>

        <MenuItem
          onClick={handleDelete}
          sx={{
            color: "error.main",
            "& .MuiListItemIcon-root": {
              color: "error.main",
            },
          }}
        >
          <DeleteOutlineRounded fontSize="small" sx={{ mr: 1.25 }} />
          حذف کامنت
        </MenuItem>
      </Menu>

      <ReplyDialog
        open={replyDialogOpen}
        comment={replyTarget}
        onClose={handleCloseReplyDialog}
        onSend={handleSendReply}
      />
    </Box>
  );
};

export default Comments;
