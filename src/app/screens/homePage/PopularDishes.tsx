import { Box, Container, Stack } from "@mui/material";
import React from "react";
import Card from '@mui/joy/Card';
import CardCover from '@mui/joy/CardCover';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import { CssVarsProvider } from "@mui/joy";
import CardOverflow from '@mui/joy/CardOverflow';
import VisibilityIcon from "@mui/icons-material/Visibility";
import DescribtionOutlenedIcon from "@mui/icons-material/DescriptionOutlined"

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePopularDishes } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/* REDUX SLICE & SELECTOR */

const popularDishesRetriever = createSelector(
    retrievePopularDishes, 
    (popularDishes) => ({popularDishes}));



export default function PopularDishes () {
  const {popularDishes} = useSelector(popularDishesRetriever);
    return(
 <div className="popular-dishes-frame">
<Container>
  <Stack className="popular-section">
                    <Box className="category-title">Trending Products</Box>
                    <Stack className="cards-frame">
                    {popularDishes.length !== 0 ? (
                     popularDishes.map((product: Product) => {
                    const imagePath = `${serverApi}/${product.productImages[0]}`

 return (
    <CssVarsProvider key={product._id}>
      <Stack display={"flex"}>
      <Card className={"card"}>
        <Box className="product-price">${product.productPrice}</Box>
      <CardCover>
        <img className="product__image" src={imagePath} alt=""/>
      </CardCover>
      <CardCover className={"card-cover"}/>
      <CardContent sx={{ justifyContent: 'flex-end' }}>
      <Stack
       flexDirection={"row"}
       justifyContent={"space-between"}>
  <Typography
    level="h2"
    fontSize="lg"
    textColor="#000000ff"
    mb={1}
  >
    {product.productName}
  </Typography>
  <Typography
    sx={{
      fontWeight: "md",
      color: "neutral.300",
      alignItems: "center",
      display: "flex",
    }}
  >
    {String(product.productViews)}
    <VisibilityIcon
      sx={{ fontSize: 25, marginLeft: "5px" }}
    />
  </Typography>
      </Stack>
      </CardContent>
      
  <Typography
    textColor="neutral.300">
    {product.productDesc}
  </Typography>
   <button className="product__btn">Buy Now</button>
  </Card>
  </Stack>
 </CssVarsProvider>
);
})
) : (
             <Box className="no-data">Popular products are not available!</Box>
            )}
   </Stack>
                </Stack>
            </Container>
        </div>
    );
}