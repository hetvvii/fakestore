import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../redux/actions/productActions";
import {
  Box,
  Typography,
  IconButton,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  CardActions,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import ClearIcon from "@mui/icons-material/Clear";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  const subtotal = cartItems.reduce((total, item) => {
    return total + item.price * item.qty;
  }, 0);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
  };

  const handleRemove = (product) => {
    dispatch(removeFromCart(product));
  };

  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          p: 4,
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="text.secondary">
          Your cart is empty.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignSelf="center"
        maxWidth={1100}
      >
        {cartItems.map((item) => (
          <Grid item xs={12} sm={6} md={6} key={item.id}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                maxWidth: "250px",
                position: "relative",
              }}
            >
              <ClearIcon
                onClick={() => handleRemove(item)}
                sx={{
                  cursor: "pointer",
                  position: "absolute",
                  right: 8,
                  top: 8,
                  color: "grey.600",
                  "&:hover": {
                    color: "error.main",
                  },
                }}
              />

              <CardMedia
                component="img"
                height="150"
                image={item.image}
                alt={item.title}
                sx={{ objectFit: "contain", p: 2 }}
              />
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  {item.title.length > 50
                    ? `${item.title.slice(0, 50)}...`
                    : item.title}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  Price: ${item.price}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography>Quantity:</Typography>
                  <IconButton onClick={() => handleRemove(item)} color="error">
                    <RemoveIcon />
                  </IconButton>
                  <Typography>{item.qty}</Typography>
                  <IconButton onClick={() => handleAdd(item)} color="primary">
                    <AddIcon />
                  </IconButton>
                </Box>
              </CardContent>
              <CardActions sx={{ justifyContent: "center", mt: 1 }} />
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Subtotal + Buy Now Section */}
      <Box
        sx={{
          mt: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Divider sx={{ width: "100%", maxWidth: 800, mb: 2 }} />
        <Typography variant="h6" fontWeight="bold" color="text.primary">
          Subtotal: ${subtotal.toFixed(2)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Taxes and shipping calculated at checkout.
        </Typography>

        {/* BUY NOW BUTTON */}
        <Box sx={{ mt: 2, width: "100%", maxWidth: 300 }}>
          <Button
            variant="contained"
            fullWidth
            endIcon={<ShoppingCartCheckoutIcon />}
            onClick={() => navigate("/payment")}
            sx={{
              backgroundColor: "#A67B5B",
              "&:hover": {
                backgroundColor: "#966F51",
              },
              fontWeight: "bold",
              borderRadius: 2,
              py: 1.5,
              fontSize: "1rem",
            }}
          >
            BUY NOW
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Cart;
