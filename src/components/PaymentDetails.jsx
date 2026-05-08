import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Paper,
  Divider,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ActionTypes } from "../redux/constants/action-types";

const PaymentDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0,
  );
  const shipping = 9.99;
  const total = subtotal + shipping;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = "Required";
    if (!formData.lastName.trim()) tempErrors.lastName = "Required";
    if (!formData.email.includes("@")) tempErrors.email = "Invalid email";
    if (!formData.address.trim()) tempErrors.address = "Required";
    if (!formData.city.trim()) tempErrors.city = "Required";
    if (!formData.zip.trim()) tempErrors.zip = "Required";
    if (!formData.cardName.trim()) tempErrors.cardName = "Required";
    if (!/^\d{16}$/.test(formData.cardNumber))
      tempErrors.cardNumber = "Must be 16 digits";
    if (!/^\d{2}\/\d{2}$/.test(formData.expiry))
      tempErrors.expiry = "Format MM/YY";
    if (!/^\d{3}$/.test(formData.cvv)) tempErrors.cvv = "Must be 3 digits";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    navigate("/ordersuccessfull");

    dispatch({ type: ActionTypes.EMPTY_CART });
  };

  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      <Typography variant="h4" align="center" fontWeight="bold" color="#1a237e">
        Payment Details
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {/* Billing Info */}
        <Grid item xs={12} md={6}>
          <Paper elevation={6} sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Billing Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={!!errors.address}
                  helperText={errors.address}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  error={!!errors.city}
                  helperText={errors.city}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Zip Code"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  error={!!errors.zip}
                  helperText={errors.zip}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Payment Info */}
        <Grid item xs={12} md={6}>
          <Paper elevation={6} sx={{ p: 3, borderRadius: 4 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Payment Method
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Cardholder Name"
                  name="cardName"
                  value={formData.cardName}
                  onChange={handleChange}
                  error={!!errors.cardName}
                  helperText={errors.cardName}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Card Number"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Expiry Date (MM/YY)"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  error={!!errors.expiry}
                  helperText={errors.expiry}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="CVV"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleChange}
                  error={!!errors.cvv}
                  helperText={errors.cvv}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h6" gutterBottom color="primary">
              Order Summary
            </Typography>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography>Subtotal</Typography>
              <Typography>${subtotal.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography>Shipping</Typography>
              <Typography>${shipping.toFixed(2)}</Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
                mt: 1,
                mb: 3,
              }}
            >
              <Typography>Total</Typography>
              <Typography>${total.toFixed(2)}</Typography>
            </Box>

            <Button
              variant="contained"
              color="success"
              fullWidth
              size="large"
              onClick={handleSubmit}
              sx={{
                borderRadius: 3,
                fontWeight: "bold",
              }}
            >
              Confirm Payment
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PaymentDetails;
