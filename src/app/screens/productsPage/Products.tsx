import React, { ChangeEvent, useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
  IconButton,
  Badge,
  Pagination,
  PaginationItem,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { RemoveRedEye, ArrowBack, ArrowForward } from "@mui/icons-material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "reselect";
import { Dispatch } from "@reduxjs/toolkit";
import { useNavigate } from "react-router-dom";

import { setProducts, toggleLike } from "./slice";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/products.enum";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";
import { CartItem } from "../../../lib/types/search";
import { CssVarsProvider } from "@mui/joy/styles";
import Swal from "sweetalert2";

/* Redux helpers */

const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
  toggleLike: (payload: {
    productId: string;
    isLiked: boolean;
    productLikes: number;
  }) => dispatch(toggleLike(payload)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {

  const dispatch = useDispatch();
  const { setProducts: reduxSetProducts, toggleLike: reduxToggleLike } =
    actionDispatch(dispatch);
  const { products } = useSelector(productsRetriever);
  const { authMember } = useGlobals();
  const navigate = useNavigate();

  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 12,
    order: "createdAt",
    search: "",
  });
  const [searchText, setSearchText] = useState<string>("");

  /* Fetch products */
  useEffect(() => {
    const service = new ProductService();
    service
      .getProducts(productSearch)
      .then((data) => reduxSetProducts(data))
      .catch((err) => console.error(err));
  }, [productSearch]);

  /* Clear search if text empty */
  useEffect(() => {
    if (!searchText) {
      setProductSearch((prev) => ({ ...prev, search: "" }));
    }
  }, [searchText]);

  /* Handlers */
  const searchCollectionHandler = (collection: ProductCollection) =>
    setProductSearch((prev) => ({
      ...prev,
      page: 1,
      productCollection: collection,
    }));

  const searchOrderHandler = (order: string) =>
    setProductSearch((prev) => ({ ...prev, page: 1, order }));

  const searchProductHandler = () =>
    setProductSearch((prev) => ({ ...prev, search: searchText }));

  const paginationHandler = (_: ChangeEvent<any>, value: number) =>
    setProductSearch((prev) => ({ ...prev, page: value }));

  const chooseDishHandler = (id: string) => navigate(`/products/${id}`);

  /* Toggle like */
  const toggleLikeHandler = async (product: Product) => {
  if (!authMember) {
    Swal.fire({
      icon: "error",
      title: "Please login first",
      text: "You need to be logged in to like products",
      confirmButtonText: "OK",
    });
    return;
  }

  try {
    const url = `${serverApi}/product/${product._id}/like`;
    const res = await fetch(url, {
      method: "POST",
      credentials: "include",
    });

    const data: { isLiked: boolean } = await res.json();

    const updatedLikes = data.isLiked
      ? (product.productLikes ?? 0) + 1
      : Math.max((product.productLikes ?? 1) - 1, 0);

    reduxToggleLike({
      productId: product._id,
      isLiked: data.isLiked,
      productLikes: updatedLikes,
    });
  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Something went wrong. Please try again later.",
    });
    console.error("Error toggling like:", err);
  }
};


  return (
    <div className="products-frame">
      <Container>
        <Stack
          flexDirection="column"
          alignItems="center"
          className="main-products"
        >
          <Box className="category-title">Products</Box>
          <Stack className="head-card">
            <Box
              component="form"
              sx={{ "& > :not(style)": { width: "34ch" } }}
              noValidate
              autoComplete="off"
            >
              <Box display="flex" flexDirection="row">
                <TextField
                  label="Search"
                  variant="outlined"
                  type="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && searchProductHandler()}
                />
                <Button className="frame-btn-selected5" variant="contained" onClick={searchProductHandler}>
                  Search
                </Button>
              </Box>
            </Box>
          </Stack>
          <Box>
            {[
              { label: "NEW", value: "createdAt" },
              { label: "PRICE", value: "productPrice" },
              { label: "VIEWS", value: "productViews" },
              { label: "LIKES", value: "productLikes" },
            ].map((item) => (
              <FormControlLabel
                key={item.value}
                control={
                  <Checkbox
                    checked={productSearch.order === item.value}
                    onChange={() => searchOrderHandler(item.value)}
                  />
                }
                label={item.label}
              />
            ))}
          </Box>
        </Stack>
        <Stack direction="row" gap="20px">
          <Stack>
            <Box className="btn-box2">
              {[
                { collection: ProductCollection.NIKE, img: "/img/nike.png" },
                {
                  collection: ProductCollection.ADIDAS,
                  img: "/img/adidas.png",
                },
                { collection: ProductCollection.PUMA, img: "/img/puma.png" },
                {
                  collection: ProductCollection.NEWBALANCE,
                  img: "/img/new-balance.png",
                },
                { collection: ProductCollection.FILA, img: "/img/fila.png" },
              ].map((item) => (
                <Button
                  key={item.collection}
                  variant="contained"
                  className="frame-btn2"
                  color={
                    productSearch.productCollection === item.collection
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => searchCollectionHandler(item.collection)}
                >
                  <img src={item.img} alt={item.collection} />
                </Button>
              ))}
            </Box>
          </Stack>

          <Stack className="cards-frame">
            {products.length ? (
              products.map((product) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                return (
                  <Stack
                    key={product._id}
                    className="card"
                    onClick={() => chooseDishHandler(product._id)}
                  >
                    <Stack>
                      <Stack className="shoppingcard2" />
                      <img
                        className="img"
                        src={imagePath}
                        alt={product.productName}
                      />
                    </Stack>

                    <Box className="product-detail2">
                      <Typography className="collection">
                        {product.productCollection}
                      </Typography>
                      <Box> 
                      <IconButton
                      onClick={(e) => {
                        e.stopPropagation(); // prevent card click
                        toggleLikeHandler(product);
                      }}
                    >
                      {product.isLiked ? (
                        <FavoriteIcon color="error" />
                      ) : (
                        <FavoriteBorderIcon />
                      )}
                      <span style={{ fontSize: 14, marginLeft: 4 }}>
                        {product.productLikes}
                      </span>
                    </IconButton>
                    </Box>
                    </Box>

                    <Box className="product-detail">
                      <Typography className="title">
                        {product.productName}
                      </Typography>
                    </Box>

                    <Box className="price">
                      <p className="price-txt">
                        ${Number(product.productPrice)}
                      </p>
                      <Box className="views">
                        <RemoveRedEye sx={{ color: "gray" }} />
                        <Badge badgeContent={product.productViews ?? 0} />
                      </Box>
                    </Box>
                   
                  </Stack>
                );
              })
            ) : (
              <Box className="no-data">New products are not available</Box>
            )}
          </Stack>
        </Stack>

        {/* Pagination */}
        <Stack alignItems="center" spacing={2}>
          <Pagination
            count={
              products.length ? productSearch.page + 1 : productSearch.page
            }
            page={productSearch.page}
            onChange={paginationHandler}
            renderItem={(item) => (
              <PaginationItem
                {...item}
                slots={{ previous: ArrowBack, next: ArrowForward }}
              />
            )}
          />
        </Stack>
      </Container>
    </div>
  );
}


