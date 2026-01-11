import React, { useEffect, useState } from "react";
import { Container, Stack, Box, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Rating from "@mui/material/Rating";
import Divider from "../../components/divider";
import "swiper/css";
import "swiper/css/navigation";
import { FreeMode, Navigation, Thumbs } from "swiper";

import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { useParams } from "react-router-dom";

import { setChosenProduct, setRestaurant } from "./slice";
import { retrieveChosenProduct, retrieveRestaurant } from "./selector";

import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";

import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { CartItem } from "../../../lib/types/search";
import { ProductSizes } from "../../../lib/enums/products.enum";
import { serverApi } from "../../../lib/config";

/* REDUX */

const actionDispatch = (dispatch: Dispatch) => ({
  setRestaurant: (data: Member) => dispatch(setRestaurant(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);

const restaurantRetriever = createSelector(
  retrieveRestaurant,
  (restaurant) => ({ restaurant })
);

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct({ onAdd }: ChosenProductProps) {
  const { productId } = useParams<{ productId: string }>();
  const { setRestaurant, setChosenProduct } = actionDispatch(useDispatch());

  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { restaurant } = useSelector(restaurantRetriever);

  const [selectedSize, setSelectedSize] =
    useState<ProductSizes | null>(null);

  useEffect(() => {
    if (!productId) return;

    new ProductService()
      .getProduct(productId)
      .then(setChosenProduct)
      .catch(console.log);

    new MemberService()
      .getRestaurant()
      .then(setRestaurant)
      .catch(console.log);
  }, [productId]);

  if (!chosenProduct) return null;

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>Product Detail</Box>

      <Container className={"product-container"}>
        {/* SLIDER */}
        <Stack className={"chosen-product-slider"}>
          <Swiper
            loop
            spaceBetween={10}
            navigation
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct.productImages.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img
                  className="slider-image"
                  src={`${serverApi}/${img}`}
                  alt={chosenProduct.productName}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>

        {/* INFO */}
        <Stack className={"chosen-product-info"}>
          <Box className={"info-box"}>
            <strong className={"product-name"}>
              {chosenProduct.productName}
            </strong>

            <span className={"resto-name"}>
              {restaurant?.memberNick}
            </span>
            <span className={"resto-name"}>
              {restaurant?.memberPhone}
            </span>

            <Box className={"rating-box"}>
              <Rating defaultValue={2.5} precision={0.5} />
              <div className={"evaluation-box"}>
                <div className={"product-view"}>
                  <RemoveRedEyeIcon sx={{ mr: "10px" }} />
                  <span>{chosenProduct.productViews}</span>
                </div>
              </div>
            </Box>

            <p className={"product-desc"}>
              {chosenProduct.productDesc ?? "No Description"}
            </p>

            <Divider height="1" width="100%" bg="#000000" />

            <div className={"product-price"}>
              <span>Price:</span>
              <span>${chosenProduct.productPrice}</span>
            </div>

            {/* SIZE */}
            {Array.isArray(chosenProduct.productSizes) && (
              <div className="size-selector">
                <span>Select size:</span>
                <div className="sizes">
                  {chosenProduct.productSizes.map((size) => (
                    <Button variant="contained"
                      key={size}
                      className={`size-btn ${
                        selectedSize === size ? "active" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <Button className="add-card"
              variant="contained"
              disabled={!selectedSize}
              onClick={() =>
                onAdd({
                  _id: chosenProduct._id,
                  name: chosenProduct.productName,
                  price: chosenProduct.productPrice,
                  image: chosenProduct.productImages[0],
                  quantity: 1,
                  size: selectedSize!,
                })
              }
            >
              Add To Basket
            </Button>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}

