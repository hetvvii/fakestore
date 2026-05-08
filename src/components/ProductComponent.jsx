import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
  Grid,
  Box,
} from "@mui/material";

const ProductComponent = () => {
  const products = useSelector((state) => state.allProducts?.products || []);

  return (
    <Box sx={{ flexGrow: 1, padding: 4 }}>
      <Grid container spacing={4}>
        {products.map((product) => {
          const { id, title, category, price, image } = product;

          return (
            <Grid item key={id} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: 3,
                }}
              >
                <Link
                  to={`/product/${id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <CardMedia
                    component="img"
                    height="250"
                    image={image}
                    alt={title}
                    sx={{ objectFit: "contain", padding: 2 }}
                  />
                  <CardContent>
                    <Typography
                      gutterBottom
                      variant="subtitle1"
                      fontWeight="bold"
                    >
                      {title}
                    </Typography>
                    <Typography variant="h6" color="text.primary">
                      ${price}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {category}
                    </Typography>
                  </CardContent>
                </Link>
                <CardActions sx={{ marginTop: "auto" }}>
                  <Button size="small" color="secondary">
                    Buy Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default ProductComponent;
