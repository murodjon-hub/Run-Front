import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CancelIcon from "@mui/icons-material/Cancel";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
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

  const itemPrice = cartItems.reduce(
    (a, c) => a + c.quantity * c.price,
    0
  );
  const shippingCost = itemPrice < 100 ? 5 : 0;
  const totalPrice = (itemPrice + shippingCost).toFixed(1);

  const [anchorEl, setAnchorEl] =
    React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) =>
    setAnchorEl(e.currentTarget);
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
    <Box className={"hover-line"}>
      <IconButton onClick={handleClick}>
        <Badge badgeContent={cartItems.length} color="secondary">
          <img src={"/icons/shopping-cart.svg"} />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className={"basket-frame"}>
          <Box className={"all-check-box"}>
            {cartItems.length === 0 ? (
              <div>Cart is empty!</div>
            ) : (
              <Stack flexDirection={"row"}>
                <div>Cart products:</div>
                <DeleteForeverIcon
                  sx={{ ml: "5px", cursor: "pointer" }}
                  color="primary"
                  onClick={onDeleteAll}
                />
              </Stack>
            )}
          </Box>

          <Box className={"orders-main-wrapper"}>
            <Box className={"orders-wrapper"}>
              {cartItems.map((item) => (
                <Box
                  className={"basket-info-box"}
                  key={`${item._id}-${item.size}`}
                >
                  <div className={"cancel-btn"}>
                    <CancelIcon
                      color="primary"
                      onClick={() => onDelete(item)}
                    />
                  </div>

                  <img
                    src={`${serverApi}/${item.image}`}
                    className={"product-img"}
                  />

                  <span className={"product-name"}>
                    {item.name}
                  </span>

                  <span className="product-size">
                    Size: {item.size}
                  </span>

                  <p className={"product-price"}>
                    ${item.price} x {item.quantity}
                  </p>

                  <div className="col-2">
                    <button
                      className="remove"
                      onClick={() => onRemove(item)}
                    >
                      -
                    </button>
                    <button
                      className="add"
                      onClick={() => onAdd(item)}
                    >
                      +
                    </button>
                  </div>
                </Box>
              ))}
            </Box>
          </Box>

          {cartItems.length !== 0 && (
            <Box className={"basket-order"}>
              <span className={"price"}>
                Total: ${totalPrice} ({itemPrice} + {shippingCost})
              </span>
              <Button
                variant="contained"
                startIcon={<ShoppingCartIcon />}
                onClick={proceedOrderHandler}
              >
                Order
              </Button>
            </Box>
          )}
        </Stack>
      </Menu>
    </Box>
  );
}

