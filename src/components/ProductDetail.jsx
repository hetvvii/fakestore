import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  selectedProduct,
  removeSelectedProduct,
  addToCart,
  removeFromCart,
} from "../redux/actions/productActions";
import {
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import Alert from "@mui/material/Alert";
import { useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const navigate = useNavigate();

  const { productId } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) => state.product);
  const cart = useSelector((state) => state.cart);

  const quantity = Array.isArray(cart)
    ? cart.find((item) => item.id === product.id)?.qty || 0
    : 0;

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${productId}`
        );
        dispatch(selectedProduct(response.data));
      } catch (error) {
        console.error("Failed to fetch product", error);
      }
    };

    if (productId) fetchProductDetail();

    return () => {
      dispatch(removeSelectedProduct());
    };
  }, [productId, dispatch]);

  const handleAdd = () => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  const handleRemove = () => {
    dispatch(removeFromCart(product));
  };

  if (!Object.keys(product).length)
    return (
      <Box
        sx={{
          height: "85vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // backgroundColor: "#f5f5f5",
        }}
      >
        <CircularProgress thickness={6} size={60} sx={{ color: "#A67B5B" }} />
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <img src={product.image} alt={product.title} width={200} />
      <Typography variant="h5">{product.title}</Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {product.category}
      </Typography>
      <Typography variant="h6">${product.price}</Typography>
      <Typography variant="body1">{product.description}</Typography>

      <Box sx={{ mt: 2, display: "flex", alignItems: "center" }}>
        {quantity > 0 ? (
          <>
            <IconButton onClick={handleRemove}>
              {quantity === 1 ? <DeleteIcon /> : <RemoveIcon />}
            </IconButton>
            <Typography>{quantity}</Typography>
            <IconButton onClick={handleAdd}>
              <AddIcon />
            </IconButton>
          </>
        ) : (
          <Button
            variant="contained"
            onClick={handleAdd}
            style={{
              backgroundColor: "#A67B5B",
              "&:hover": {
                backgroundColor: "#966F51",
              },
            }}
          >
            Add to Cart
          </Button>
        )}
        <Button
          variant="contained"
          onClick={() => navigate("/payment")}
          style={{
            marginLeft: "10px",
            backgroundColor: "#A67B5B",
            "&:hover": {
              backgroundColor: "#966F51",
            },
          }}
        >
          BUY NOW
        </Button>
      </Box>
    </Box>
  );
};

export default ProductDetail;
