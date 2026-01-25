import React from "react";
import { Box, Container, Stack } from "@mui/material";
import AspectRatio from "@mui/joy/AspectRatio";
import Card from "@mui/joy/Card";
import CardOverflow from "@mui/joy/CardOverflow";
import Typography from "@mui/joy/Typography";
import { CssVarsProvider } from "@mui/joy/styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Divider from "../../components/divider";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveNewDishes } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import {
  ProductCollection,
  ProductSizes,
} from "../../../lib/enums/products.enum";
import { useNavigate } from "react-router-dom";

/* REDUX SLICE & SELECTOR */

const newDishesRetriever = createSelector(retrieveNewDishes, (newDishes) => ({
  newDishes,
}));

export default function NewDishes() {
  const { newDishes } = useSelector(newDishesRetriever);
  const navigate = useNavigate();
  const chooseDishHandler = (id: string) => navigate(`/products/${id}`);
  return (
    <div className={"new-products-frame"}>
      <Container>
        <Box className={"category-title"}>New products</Box>
        <Stack className={"cards-frame"}>
          <CssVarsProvider>
            {newDishes.length !== 0 ? (
              newDishes.map((product: Product) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                return (
                  <Card
                    className="product-card"
                    onClick={() => chooseDishHandler(product._id)}
                  >
                    <Stack display={"flex"} flexDirection={"row"}>
                      <Box className="product-img">
                        <img src={imagePath} alt={product.productName} />
                      </Box>
                      <Box className="product-info">
                        <Typography className="collection">
                          {product.productCollection}
                        </Typography>
                        <Typography className="name">
                          {product.productName}
                        </Typography>
                        <Typography className="price">
                          ${product.productPrice}
                        </Typography>
                      </Box>
                    </Stack>
                  </Card>
                );
              })
            ) : (
              <Box className="no-data">New products are not available</Box>
            )}
          </CssVarsProvider>
        </Stack>
      </Container>
    </div>
  );
}
