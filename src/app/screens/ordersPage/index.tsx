import { useState, SyntheticEvent, useEffect } from "react";
import { Container, Stack, Box, Divider, Input, TextField } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { Dispatch } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import {setPausedOrders, setProcessOrders, setFinishedOrders } from "./slice";

import "../../../css/order.css";
import { Order, OrderInquiry } from "../../../lib/types/orders";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/Order.Service";
import { useGlobals } from "../../hooks/useGlobals";
import { useNavigate } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";


/* REDUX SLICE & SELECTOR */

const actionDispatch = (dispatch: Dispatch) => ({
    setPausedOrders: (data: Order[]) =>  dispatch(setPausedOrders(data)),
    setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
    setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});


export default function OrdersPage() {
  const {setPausedOrders, setProcessOrders, setFinishedOrders} = 
  actionDispatch(useDispatch());
  const {orderBuilder, authMember} = useGlobals();
  const navigate = useNavigate();
  const [value, setValue] = useState("1");
  const [orderInquiry, setOrderInquiry] = useState<OrderInquiry>({
    page: 1,
    limit: 5,
    orderStatus: OrderStatus.PAUSE,
  });

  useEffect (() =>{
    const order = new OrderService();

    order.getMyOrders({... orderInquiry, orderStatus: OrderStatus.PAUSE})
    .then((data) => setPausedOrders(data))
    .catch((err) => console.log(err));
    order.getMyOrders({... orderInquiry, orderStatus: OrderStatus.PROCESS})
    .then((data) => setProcessOrders(data))
    .catch((err) => console.log(err));
    order.getMyOrders({... orderInquiry, orderStatus: OrderStatus.FINISH})
    .then((data) => setFinishedOrders(data))
    .catch((err) => console.log(err));
  }, [orderInquiry, orderBuilder]);

  /* HANDLERS */

  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };
  useEffect(() => {
  if (!authMember) {
    navigate("/");
  }
  }, [authMember, navigate]);


  return (
    <div className="order-page">
      <Container className="order-container">
        <Stack className="order-left">
          <TabContext value={value}>
            <Box className="order-nav-frame">
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  value={value}
                  onChange={handleChange}
                  aria-label="basic tabs example"
                  className="table_list"
                >
            <Tab label="PAUSED ORDERS" value={"1"} />
            <Tab label="PROCESS ORDERS" value={"2"} />
            <Tab label="FINISHED ORDERS" value={"3"} />
          </Tabs>
        </Box>
      </Box>
      <Stack className={"order-main-content"}>
        <PausedOrders setValue={setValue} />
        <ProcessOrders setValue={setValue} />
        <FinishedOrders />
      </Stack>
    </TabContext>
  </Stack>

  <Stack className={"order-right"}>
    <div className="user-card">
        <Box>
        <img className="user-card-img" 
        src={authMember?.memberDesc? `${serverApi}/${authMember.memberImage}`
          : "/icons/default-user.svg"} alt="" />
        <Box className="user-card-box">
          <img className="user-card-icon" src={authMember?.memberType === MemberType.RESTAURANT 
                              ? "/icons/restaurant.svg"
                              : "/icons/user-badge.svg"} alt="" />
        </Box>
        <p className="user-card-txt">{authMember?.memberNick}</p>
        <p className="user-card-txt2">{authMember?.memberType}</p>
      </Box>
      <Divider style={{ width: 300, height: 3 }} />
      <Box display={"flex"} flexDirection={"row"} gap={"20px"}>
      <img className="user-location-icon" src="./icons/location.svg" alt="" />
      <p className="user-location-txt">{authMember?.memberAdress 
                ? authMember.memberAdress
                : "Do not exist"}</p>
      </Box>
    </div>

    <Stack className="payment-card">
    <Box className="card-number">
     <input type="text" placeholder="Card number : 5243 4090 2002 7495" id="card-number"></input>
    </Box>

     <Box  display={"flex"} flexDirection={"row"} gap={"30px"} >
     <Box><input type="text" placeholder="07 / 24" id="card-date"></input></Box>
    <Box> <input type="text" placeholder="CVV : 010" id="card-code"></input></Box>
    </Box>

     <Box className="card-number">
     <input type="text" placeholder="Justin Robertson" id="card-number"></input>
    </Box>

     <Box className="card-pay-img">
     <img  src="./img/cards.svg" alt="" />
     </Box>
    </Stack>
  </Stack>
  </Container>
  </div>
  )}