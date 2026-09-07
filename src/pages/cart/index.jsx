import { useCallback, useContext, useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Collapse,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  CreditScore,
  KeyboardArrowDown,
  KeyboardArrowUp,
  LocalOffer,
  MonetizationOn,
  Close,
  ShoppingCartCheckout,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";

import useServices from "../../utils/useServices";
import AuthContext from "../../context/AuthContext";
import CartContext from "../../context/CartContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { EmptyCart } from "../../components/CustomIcons";
import { separateNumbers, ex_normalNum } from "../../components/PriceFormat";

const formatPrice = (value = 0) => `${separateNumbers(value)} تومان`;

// --------------------------------------------------
// Cart Item
// --------------------------------------------------

const CartItem = ({ row, onRemove, baseImageUrl, percent }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = useState(false);

  const toggleDetails = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <TableRow
        hover
        sx={{
          "&:last-child td, &:last-child th": {
            borderBottom: 0,
          },
          transition: "background-color 0.2s ease",
        }}
      >
        {/* Expand */}
        <TableCell
          sx={{
            width: 50,
          }}
        >
          <IconButton
            size="small"
            onClick={toggleDetails}
            aria-label={open ? "بستن جزئیات" : "نمایش جزئیات"}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: "action.hover",
              },
            }}
          >
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>

        {/* Image */}
        {!isMobile && (
          <TableCell
            align="center"
            sx={{
              width: 180,
            }}
          >
            <Box
              component="img"
              src={`${baseImageUrl}${row?.cover}`}
              alt={row?.course_name || "دوره"}
              loading="lazy"
              sx={{
                width: 150,
                height: 90,
                objectFit: "cover",
                borderRadius: 2,
                display: "block",
                mx: "auto",
                boxShadow: 1,
              }}
            />
          </TableCell>
        )}

        {/* Course */}
        <TableCell>
          <Stack spacing={0.7}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                lineHeight: 1.8,
              }}
            >
              {row?.course_name}
            </Typography>

            {row?.category?.category_name && (
              <Chip
                size="small"
                label={row.category.category_name}
                sx={{
                  width: "fit-content",
                  fontSize: 12,
                }}
              />
            )}
          </Stack>
        </TableCell>

        {/* Price */}
        <TableCell
          align="center"
        >
          <Typography
            sx={{
              whiteSpace: "nowrap",
              fontWeight: 800,
              color: "primary.main",
            }}
          >
            {formatPrice(row?.total)}
          </Typography>
        </TableCell>

        {/* Remove */}
        <TableCell
          align="center"
          sx={{
            width: 70,
          }}
        >
          <Tooltip title="حذف از سبد خرید">
            <IconButton
              onClick={() => onRemove(row?.id)}
              aria-label="حذف دوره"
              sx={{
                color: "error.main",
                "&:hover": {
                  backgroundColor: "error.lighter",
                },
              }}
            >
              <Close />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>

      {/* Details */}
      <TableRow>
        <TableCell
          colSpan={isMobile ? 4 : 5}
          sx={{
            p: 0,
            borderBottom: open ? undefined : 0,
          }}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box
              sx={{
                px: { xs: 1, sm: 3 },
                py: 2,
                backgroundColor: "action.hover",
              }}
            >
              <Table
                size="small"
                sx={{
                  "& .MuiTableCell-root": {
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  },
                }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell align="center">
                      <Typography
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        دسته‌بندی
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        قیمت
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        تخفیف
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        sx={{
                          fontWeight: 700,
                        }}
                      >
                        قیمت نهایی
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  <TableRow>
                    <TableCell align="center">
                      {row?.category?.category_name || "-"}
                    </TableCell>

                    <TableCell align="center">
                      {formatPrice(row?.price)}
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`${row?.discount || 0} ${percent}`}
                        sx={{
                          color: "success.main",
                        }}
                      />
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        sx={{
                          fontWeight: 700,
                          color: "primary.main",
                        }}
                      >
                        {formatPrice(row?.total)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

// --------------------------------------------------
// Cart Table
// --------------------------------------------------

const CartTable = ({ cartItems, onRemove, baseImageUrl, percent }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        overflow: "hidden",
      }}
    >
      <Table
        aria-label="سبد خرید"
        sx={{
          minWidth: isMobile ? 500 : 650,
        }}
      >
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: "action.hover",
            }}
          >
            <TableCell
              sx={{
                width: 50,
              }}
            />

            {!isMobile && (
              <TableCell align="center">
                <Typography
                  sx={{
                    fontWeight: 800,
                  }}
                >
                  تصویر
                </Typography>
              </TableCell>
            )}

            <TableCell>
              <Typography
                sx={{
                  fontWeight: 800,
                }}
              >
                دوره
              </Typography>
            </TableCell>

            <TableCell align="center">
              <Typography
                sx={{
                  fontWeight: 800,
                }}
              >
                قیمت نهایی
              </Typography>
            </TableCell>

            <TableCell align="center">
              <Typography
                sx={{
                  fontWeight: 800,
                }}
              >
                حذف
              </Typography>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {cartItems.map((item) => (
            <CartItem
              key={item?.id}
              row={item}
              onRemove={onRemove}
              baseImageUrl={baseImageUrl}
              percent={percent}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

// --------------------------------------------------
// Empty Cart
// --------------------------------------------------

const EmptyCartState = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        minHeight: 360,
        width: "100%",
        borderRadius: 3,
        border: "1px dashed",
        borderColor: "divider",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        p: 3,
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {/* آیکن */}
        <Box
          sx={{
            width: 110,
            height: 110,
            mb: 2,

            borderRadius: "50%",

            backgroundColor: "action.hover",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            "& svg": {
              width: 65,
              height: 65,
            },
          }}
        >
          <EmptyCart />
        </Box>

        {/* عنوان */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            color: "text.primary",
            mb: 0.75,
          }}
        >
          سبد خرید خالی است
        </Typography>

        {/* توضیح */}
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            maxWidth: 360,
            lineHeight: 2,
          }}
        >
          انگار هیچ دوره‌ای در سبد خریدتان ندارید.
        </Typography>
      </Box>
    </Paper>
  );
};

// --------------------------------------------------
// Summary Item
// --------------------------------------------------

const SummaryItem = ({ icon, title, value, valueColor = "text.primary" }) => {
  return (
    <ListItem
      disableGutters
      sx={{
        py: 1.5,
        display: "flex",
        alignItems: "center",
      }}
    >
      <Avatar
        variant="rounded"
        sx={{
          width: 40,
          height: 40,
          mr: 1.5,
          backgroundColor: "action.hover",
          color: "primary.main",
        }}
      >
        {icon}
      </Avatar>

      <Typography
        variant="body2"
        sx={{
          color: "text.secondary",
          flex: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          whiteSpace: "nowrap",
          fontWeight: 700,
          color: valueColor,
        }}
      >
        {value}
      </Typography>
    </ListItem>
  );
};

// --------------------------------------------------
// Payment Summary
// --------------------------------------------------

const PaymentSummary = ({
  price,
  discount,
  total,
  cartItems,
  loading,
  onCheckout,
}) => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        position: {
          lg: "sticky",
        },
        top: {
          lg: 24,
        },
      }}
    >
      <CardContent
        sx={{
          p: {
            xs: 2,
            sm: 3,
          },
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            mb: 2,
          }}
        >
          <Avatar
            variant="rounded"
            sx={{
              width: 42,
              height: 42,
              backgroundColor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <ShoppingCartCheckout />
          </Avatar>

          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
              }}
            >
              خلاصه پرداخت
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
              }}
            >
              جزئیات سفارش شما
            </Typography>
          </Box>
        </Stack>

        <Divider />

        {/* Summary */}
        <List disablePadding>
          <SummaryItem
            icon={<MonetizationOn fontSize="small" />}
            title="جمع دوره‌ها"
            value={formatPrice(price)}
          />

          <SummaryItem
            icon={<LocalOffer fontSize="small" />}
            title="تخفیف"
            value={formatPrice(discount)}
            valueColor="success.main"
          />
        </List>

        <Divider />

        {/* Total */}
        <Box
          sx={{
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 800,
            }}
          >
            قابل پرداخت
          </Typography>

          <Typography
            variant="h6"
            sx={{
              whiteSpace: "nowrap",
              fontWeight: 900,
              color: "primary.main",
            }}
          >
            {formatPrice(total)}
          </Typography>
        </Box>

        {/* Checkout */}
        {cartItems.length > 0 && (
          <Button
            fullWidth
            variant="contained"
            size="large"
            loading={loading}
            loadingPosition="start"
            startIcon={<CreditScore />}
            onClick={onCheckout}
            sx={{
              minHeight: 54,
              borderRadius: 2,
              fontWeight: 800,
              fontSize: {
                xs: 16,
                sm: 18,
              },
              boxShadow: 2,
              "&:hover": {
                boxShadow: 4,
              },
            }}
          >
            ورود به درگاه پرداخت
          </Button>
        )}

        {cartItems.length > 0 && (
          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              textAlign: "center",
              display: "block",
              mt: 1.5,
            }}
          >
            پرداخت شما از طریق درگاه امن بانکی انجام می‌شود.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

// --------------------------------------------------
// Main Cart Component
// --------------------------------------------------

const Cart = () => {
  const { user } = useContext(AuthContext);
  const { cartItems, removeFromCart } = useContext(CartContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const { postMethod } = useServices();

  const navigate = useNavigate();
  const location = useLocation();

  const [loadingStoreButton, setLoadingStoreButton] = useState(false);

  // ------------------------------------------------
  // Cart Summary
  // ------------------------------------------------

  const summary = useMemo(() => {
    return cartItems.reduce(
      (result, item) => {
        const itemPrice = Number(ex_normalNum(item?.price || 0));

        const itemTotal = Number(ex_normalNum(item?.total || 0));

        result.price += itemPrice;
        result.discount += itemPrice - itemTotal;
        result.total += itemTotal;

        return result;
      },
      {
        price: 0,
        discount: 0,
        total: 0,
      },
    );
  }, [cartItems]);

  // ------------------------------------------------
  // Remove Item
  // ------------------------------------------------

  const handleRemove = useCallback(
    (id) => {
      removeFromCart(id);
    },
    [removeFromCart],
  );

  // ------------------------------------------------
  // Checkout
  // ------------------------------------------------

  const handleStore = useCallback(async () => {
    if (loadingStoreButton) {
      return;
    }

    setLoadingStoreButton(true);

    // ----------------------------------------------
    // Authentication
    // ----------------------------------------------

    if (user === null) {
      navigate("/login", {
        replace: true,
        state: {
          from: location,
        },
      });

      setLoadingStoreButton(false);
      return;
    }

    // ----------------------------------------------
    // Profile validation
    // ----------------------------------------------

    const profileIsIncomplete =
      !user?.first_name ||
      !user?.last_name ||
      !user?.province_id ||
      !user?.city_id ||
      !user?.address ||
      !user?.zip_code;

    if (profileIsIncomplete) {
      navigate("/profile");

      handleOpenSnackbar({
        severity: "info",
        message: "جهت ثبت سفارش تکمیل این فرم الزامی می‌باشد",
      });

      setLoadingStoreButton(false);
      return;
    }

    // ----------------------------------------------
    // Empty cart
    // ----------------------------------------------

    if (cartItems.length === 0) {
      handleOpenSnackbar({
        severity: "error",
        message: "سبد خرید خالی است",
      });

      setLoadingStoreButton(false);
      return;
    }

    // ----------------------------------------------
    // Create transaction
    // ----------------------------------------------

    try {
      const response = await postMethod("/transactions", {
        cartItems,
      });

      const reference = response?.data?.reference;

      if (!reference) {
        throw new Error("شناسه پرداخت از سرور دریافت نشد.");
      }

      window.location.href = `https://bpm.shaparak.ir/pgwchannel/startpay.mellat?RefId=${reference}`;
    } catch (error) {
      const serverMessage = error?.response?.data?.errors?.message;

      handleOpenSnackbar({
        severity: "error",
        message: serverMessage || "خطا در برقراری ارتباط با سرور",
      });
    } finally {
      setLoadingStoreButton(false);
    }
  }, [
    cartItems,
    handleOpenSnackbar,
    loadingStoreButton,
    location,
    navigate,
    postMethod,
    user,
  ]);

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  const hasItems = cartItems.length > 0;

  return (
    <Box
      sx={{
        width: "100%",
        py: {
          xs: 2,
          sm: 3,
          md: 4,
        },
      }}
    >
      {/* Page Header */}
      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        spacing={1}
        sx={{
          mb: 3,
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
        }}
      >
        {hasItems && (
          <Chip
            icon={<ShoppingCartCheckout />}
            label={`${cartItems.length} دوره`}
            color="primary"
            variant="outlined"
          />
        )}
      </Stack>

      {/* Content */}
      <Grid
        container
        spacing={{
          xs: 2,
          md: 3,
        }}
        sx={{
          alignItems: "flex-start",
        }}
      >
        {/* Cart */}
        <Grid
          size={{
            xs: 12,
            lg: 8,
          }}
        >
          {hasItems ? (
            <CartTable
              cartItems={cartItems}
              onRemove={handleRemove}
              baseImageUrl={baseImageUrl}
              percent={percent}
            />
          ) : (
            <EmptyCartState />
          )}
        </Grid>

        {/* Summary */}
        <Grid
          size={{
            xs: 12,
            lg: 4,
          }}
        >
          <PaymentSummary
            price={summary.price}
            discount={summary.discount}
            total={summary.total}
            cartItems={cartItems}
            loading={loadingStoreButton}
            onCheckout={handleStore}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Cart;