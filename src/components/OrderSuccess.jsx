import React from "react";
import { Box, Typography, Button, Paper, Grid, Divider } from "@mui/material";
import { CheckCircleOutline } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        marginTop: "50px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          maxWidth: 600,
          p: 4,
          borderRadius: 4,
          textAlign: "center",
        }}
      >
        <CheckCircleOutline sx={{ fontSize: 80, color: "green", mb: 2 }} />

        <Typography variant="h4" gutterBottom fontWeight="bold">
          Order Successful!
        </Typography>

        <Typography variant="body1" sx={{ mb: 3 }}>
          Thank you for your purchase. Your order has been placed and is being
          processed.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6}>
            <Typography variant="subtitle2" color="textSecondary">
              Order ID:
            </Typography>
            <Typography variant="body1">#ORD-839221</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="subtitle2" color="textSecondary">
              Estimated Delivery:
            </Typography>
            <Typography variant="body1">3 - 5 business days</Typography>
          </Grid>
        </Grid>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2, borderRadius: 2, backgroundColor: "#A67B5B" }}
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </Button>
      </Paper>
    </Box>
  );
};

export default OrderSuccess;
