import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { ActionTypes } from "../redux/constants/action-types";
import {
  Box,
  Typography,
  IconButton,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

const CartPage = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleAdd = (product) => {
    dispatch({ type: ActionTypes.ADD_TO_CART, payload: product });
  };

  const handleRemove = (product) => {
    dispatch({ type: ActionTypes.REMOVE_FROM_CART, payload: product });
  };

  const handleDelete = (product) => {
    dispatch({ type: ActionTypes.DELETE_FROM_CART, payload: product });
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Your Cart
      </Typography>
      {cart.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        cart.map((item) => (
          <Card key={item.id} sx={{ display: "flex", mb: 2 }}>
            <CardMedia
              component="img"
              sx={{ width: 100 }}
              image={item.image}
              alt={item.title}
            />
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="h6">{item.title}</Typography>
              <Typography>₹{item.price}</Typography>
              <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
                <IconButton onClick={() => handleRemove(item)}>
                  <RemoveIcon />
                </IconButton>
                <Typography>{item.qty}</Typography>
                <IconButton onClick={() => handleAdd(item)}>
                  <AddIcon />
                </IconButton>
                <IconButton onClick={() => handleDelete(item)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
};

export default CartPage;
