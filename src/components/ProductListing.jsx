import React, { useEffect } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  removeFromCart,
  setProducts,
} from "../redux/actions/productActions";
import { Link } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  IconButton,
  Grid,
  Paper,
  Stack,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";

const ProductListing = () => {
  const navigate = useNavigate();
  const products = useSelector((state) => state.allProducts.products);
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const fetchproducts = async () => {
    const response = await axios
      .get("https://fakestoreapi.com/products")
      .catch((err) => console.log("error", err));
    dispatch(setProducts(response.data));
  };

  useEffect(() => {
    fetchproducts();
  }, []);

  const getQuantity = (id) => {
    if (!cart) return 0;
    const item = cart.find((item) => item.id === id);
    return item ? item.qty : 0;
  };

  const handleAdd = (product) => {
    dispatch(addToCart(product));
  };

  const handleRemove = (product) => {
    dispatch(removeFromCart(product));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 6,
        px: 3,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignSelf="center"
        maxWidth={1100}
      >
        {products.map((product) => {
          const quantity = getQuantity(product.id);
          return (
            <Grid item xs={12} sm={6} md={6} key={product.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.03)",
                  },
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  maxWidth: "250px",
                }}
              >
                {/* <Link
                  to={`/product/${product.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                > */}
                <CardMedia
                  component="img"
                  height="150"
                  image={product.image}
                  alt={product.title}
                  sx={{
                    objectFit: "contain",
                    p: 2,
                  }}
                />
                <CardContent sx={{ height: 110 }}>
                  <Typography
                    variant="subtitle1"
                    noWrap
                    title={product.title}
                    sx={{ fontWeight: 500 }}
                  >
                    {product.title}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    ${product.price}
                  </Typography>
                </CardContent>
                {/* </Link> */}

                <Box
                  sx={{
                    px: 2,
                    pb: 2,
                    display: "flex",
                    
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {quantity > 0 ? (
                    <>
                      <Box
                        elevation={2}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "8px 12px",
                          borderRadius: "12px",
                          backgroundColor: "#f5f5f5",
                          mt: 1,
                        }}
                      >
                        <IconButton
                          color="error"
                          onClick={() => handleRemove(product)}
                          size="small"
                        >
                          {quantity === 1 ? <DeleteIcon /> : <RemoveIcon />}
                        </IconButton>
                        <Typography>{quantity}</Typography>
                        <IconButton
                          color="primary"
                          onClick={() => handleAdd(product)}
                          size="small"
                        >
                          <AddIcon />
                        </IconButton>
                      </Box>
                    </>
                  ) : (
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => handleAdd(product)}
                      sx={{
                        backgroundColor: "#A67B5B",
                        height: 45,
                        mt: 1,
                        "&:hover": {
                          backgroundColor: "#8b6548",
                        },
                      }}
                    >
                      Add to Cart
                    </Button>
                  )}

                  <Box mt={2} textAlign="center">
                    <Link
                      to={`/product/${product.id}`}
                      style={{
                        textDecoration: "underline",
                        color: "#1976d2",
                        fontWeight: "500",
                        fontSize: "14px",
                        display: "inline-block",
                        justifyContent: "space-between",
                      }}
                    >
                      Learn More
                    </Link>
                  </Box>
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default ProductListing;
