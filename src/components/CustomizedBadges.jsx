import React from "react";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
    backgroundColor: "#1976d2",
    color: "white",
    fontWeight: "bold",
  },
}));

const CustomizedBadges = () => {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart);
  const itemCount = cartItems?.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <IconButton aria-label="cart" onClick={() => navigate("/cart")}>
      <StyledBadge badgeContent={itemCount} color="secondary">
        <ShoppingCartIcon sx={{ color: "#000" }} />
      </StyledBadge>
    </IconButton>
  );
};

export default CustomizedBadges;
