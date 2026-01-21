import React from "react";
import { Box, Button, Stack, Typography, Divider } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useNavigate } from "react-router-dom";

import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/Order.Service";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const navigate = useNavigate();

  const itemPrice = cartItems.reduce((a, c) => a + c.quantity * c.price, 0);
  const shippingCost = itemPrice < 150 && cartItems.length > 0 ? 5 : 0;
  const totalPrice = (itemPrice + shippingCost).toFixed(2);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const proceedOrderHandler = async () => {
    try {
      handleClose();
      if (!authMember) throw new Error(Messages.error2);
      const order = new OrderService();
      await order.createOrder(cartItems);
      onDeleteAll();
      setOrderBuilder(new Date());
      navigate("/orders");
    } catch (err) {
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="basket-container">
      <IconButton onClick={handleClick} className="cart-trigger">
        <Badge badgeContent={cartItems.length} color="error" sx={{ "& .MuiBadge-badge": { fontWeight: 700 } }}>
          <img src="/icons/shopping-cart.svg" alt="cart" style={{ width: '24px' }} />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{ className: "basket-menu-paper" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className="basket-frame">
          {/* Header */}
          <Box className="basket-header">
            <Typography className="header-title">Shopping Cart</Typography>
            {cartItems.length > 0 && (
              <Typography className="clear-all" onClick={onDeleteAll}>
                Clear All
              </Typography>
            )}
          </Box>

          {/* Scrollable Content */}
          <Box className="basket-content">
            {cartItems.length === 0 ? (
              <Box className="empty-cart">
                <Typography>Your shopping cart is empty.</Typography>
              </Box>
            ) : (
              cartItems.map((item) => (
                <Box className="basket-item" key={`${item._id}-${item.size}`}>
                  <img src={`${serverApi}/${item.image}`} className="item-image" alt={item.name} />
                  
                  <Box className="item-details">
                    <Box className="item-header">
                      <Typography className="item-name">{item.name}</Typography>
                      <IconButton size="small" onClick={() => onDelete(item)} className="delete-btn">
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Box>
                    
                    <Typography className="item-meta">Size: {item.size}</Typography>
                    
                    <Box className="item-footer">
                      <Box className="quantity-controls">
                        <button onClick={() => onRemove(item)} disabled={item.quantity <= 1}>
                          <RemoveIcon sx={{ fontSize: 14 }} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => onAdd(item)}>
                          <AddIcon sx={{ fontSize: 14 }} />
                        </button>
                      </Box>
                      <Typography className="item-price">${(item.price * item.quantity).toFixed(2)}</Typography>
                    </Box>
                  </Box>
                </Box>
              ))
            )}
          </Box>

          {/* Footer Summary */}
          {cartItems.length > 0 && (
            <Box className="basket-footer">
              <Box className="delivery-banner">
                <LocalShippingOutlinedIcon className="delivery-icon" />
                <Box>
                  <Typography className="delivery-status">
                    {shippingCost === 0 ? "Free Shipping" : "Standard Shipping: $5.00"}
                  </Typography>
                  <Typography className="delivery-sub">
                    {shippingCost === 0 ? "Member benefit applied" : "Free shipping on orders over $150"}
                  </Typography>
                </Box>
              </Box>

              <Stack className="summary-section" spacing={1}>
                <Box className="summary-row">
                  <Typography>Subtotal</Typography>
                  <Typography>${itemPrice.toFixed(2)}</Typography>
                </Box>
                <Box className="summary-row">
                  <Typography>Delivery</Typography>
                  <Typography>{shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}</Typography>
                </Box>
                <Divider sx={{ my: 1.5, borderColor: '#e5e5e5' }} />
                <Box className="summary-row total">
                  <Typography>Total</Typography>
                  <Typography>${totalPrice}</Typography>
                </Box>
              </Stack>

              <Button variant="contained" fullWidth className="checkout-button" onClick={proceedOrderHandler}>
                Checkout
              </Button>
            </Box>
          )}
        </Stack>
      </Menu>
    </Box>
  );
}


