import React, { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Container, CssVarsProvider, Stack, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Badge from "@mui/material/Badge";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Rowing } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import {setProducts} from "./slice";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/products.enum";
import { serverApi } from "../../../lib/config";
import { useNavigate } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";



/* REDUX SLICE & SELECTOR */


const actionDispatch = (dispatch: Dispatch) => ({
    setProducts: (data: Product[]) => dispatch(setProducts(data))
});

const  productsRetriever = createSelector(
    retrieveProducts, 
    ( products) => ({ products}));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products(props: ProductsProps) {
const {setProducts} = actionDispatch(useDispatch());
const { products } = useSelector(productsRetriever);
const [productSearch, setProductSearch] = useState<ProductInquiry>({
   page: 1,
    limit: 12,
    order: "createdAt",
    search: "",
});
 const { authMember } = useGlobals(); // user info
const [searchText, setSearchText] = useState<string>("");
const navigate = useNavigate();
const [likedProducts, setLikedProducts] = useState<Record<string, { liked: boolean; totalLikes: number }>>({});


useEffect(() => {
  const product = new ProductService();
  product.getProducts(productSearch)
  .then(data => setProducts(data))
  .catch(err => console.log(err));
}, [productSearch])

useEffect(() => {
  if (searchText === "") {
    productSearch.search = "";
    setProductSearch({ ...productSearch });
  }
}, [searchText]);

// INIT LIKES BASED ON CURRENT USER
useEffect(() => {
  if (!products.length) return;
  const currentUserId = authMember?._id;
  setLikedProducts(prev => {
    const newLikes: Record<string, { liked: boolean; totalLikes: number }> = {};
    products.forEach(p => {
      newLikes[p._id] = prev[p._id] || {
        liked: p.productLikes?.some(id => id.toString() === currentUserId) ?? false,
        totalLikes: p.productLikes?.length ?? 0
      };
    });
    return newLikes;
  });
}, [products, authMember]);





/* HANDLERS*/

const searchCollectionHandler = (collection: ProductCollection) => {
productSearch.page =1;
productSearch.productCollection = collection;
setProductSearch({ ...productSearch });
};

const searchOrderHandler = (order: string) => {
  productSearch.page =1;
  productSearch.order = order;
  setProductSearch({ ...productSearch });
};

const searchProductHandler = () => {
 productSearch.search = searchText;
 setProductSearch({...productSearch});
};

const paginationHandler = (e: ChangeEvent<any>, value: number) => {
   productSearch.page = value;
   setProductSearch({ ...productSearch})
}

const chooseDishHandler = (id: string) => {
  navigate(`/products/${id}`);
}

const toggleLikeHandler = async (productId: string) => {
  if (!authMember?._id) return;

  const productService = new ProductService();
  const result = await productService.toggleLike(productId);

  console.log("LIKE RESULT:", result);

  setLikedProducts(prev => ({
    ...prev,
    [productId]: {
      liked: result.liked,
      totalLikes: result.totalLikes
    }
  }));
};






  return (
<div className={"products-frame"} >
 <Container>
    <Stack flexDirection={"column"} alignItems={"center"} className={"main-products"}>
     <Box className={"category-title"}>Products</Box>
    <Stack className="head-card">
        
      <Box className="box-search"
      component="form"
      sx={{ '& > :not(style)': {  width: '34ch' } }}
      noValidate
      autoComplete="off"
    >
<Box display={"flex"} flexDirection={"row"}>      
  <TextField id="outlined-basic" label="Search"  variant="outlined" 
  type={"search"} value={searchText} 
  onChange={(e) => setSearchText(e.target.value)}
  onKeyDown={(e) => {
    if(e.key === "Enter") searchProductHandler();
  }}
  ></TextField>

            <Button className= "frame-btn-selected5" onClick={searchProductHandler}
              variant="contained">Search</Button></Box>
    </Box> 
    </Stack>
      <Box className="btn-box">
      <Button color= {productSearch.order === "createdAt" ? "primary" : "secondary"}
              onClick={() => searchOrderHandler("createdAt")}
              variant="contained" 
      >NEW</Button>
      <Button  variant="contained" 
              color= {productSearch.order === "productPrice" ? "primary" : "secondary"}
              onClick={() => searchOrderHandler("productPrice")}>PRICE</Button>
      <Button variant="contained" 
              color= 
             {productSearch.order === "productViews" ? "primary" : "secondary"}
              onClick={() => searchOrderHandler("productViews")} >VIEWS</Button>
      <Button variant="contained" 
              color= 
             {productSearch.order === "productLikes" ? "primary" : "secondary"}
              onClick={() => searchOrderHandler("productLikes")} >LIKES</Button>
    </Box>  
    

  </Stack>
<Stack display={"flex"} flexDirection={"row"} gap={"20px"} >
    <Stack>
      <Box className="btn-box2">

        <Button
          variant="contained" className= "frame-btn2"
          onClick={() => searchCollectionHandler(ProductCollection.NIKE)}
            color={
            productSearch.productCollection === ProductCollection.NIKE
             ? "primary" : "secondary"
          }
        >
          <img src="/img/nike.png"></img>
        </Button>

        <Button
          variant="contained" className= "frame-btn2"
          onClick={() => searchCollectionHandler(ProductCollection.ADIDAS)}
            color={
            productSearch.productCollection === ProductCollection.ADIDAS
             ? "primary" : "secondary"
          }
        >
          <img src="/img/adidas.png"></img>
        </Button>

        <Button
          variant="contained" className= "frame-btn2"
          onClick={() => searchCollectionHandler(ProductCollection.PUMA)}
            color={
            productSearch.productCollection === ProductCollection.PUMA
             ? "primary" : "secondary"
          }
        >
          <img src="/img/puma.png"></img>
        </Button>

        <Button
          variant="contained" className= "frame-btn2"
          onClick={() => searchCollectionHandler(ProductCollection.NEWBALANCE)}
            color={
            productSearch.productCollection === ProductCollection.NEWBALANCE
             ? "primary" : "secondary"
          }
        >
          <img src="/img/new-balance.png"></img>
        </Button>

        <Button
          variant="contained" className= "frame-btn2"
          onClick={() => searchCollectionHandler(ProductCollection.FILA)}
            color={
            productSearch.productCollection === ProductCollection.FILA
             ? "primary" : "secondary"
          }
        >
          <img src="/img/fila.png"></img>
        </Button>

      </Box>
    </Stack>

  <Stack className={"cards-frame"}>
             {products.length !== 0 ? (
              products.map((product: Product) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                return (
                  <Stack key={product._id} className="card" 
                  onClick={() => chooseDishHandler(product._id)}>
                    
                      <Stack>
                        <Stack className="shoppingcard2">
                         
                        </Stack>                        
                        <img className="img" src={imagePath} alt="" />
                        </Stack>
                      

                    <Box className="product-detail2">
                          <Typography className={"collection"}>
                            {product.productCollection}
                          </Typography>
                          <Stack direction="row" alignItems="center" spacing={0.5} mt={1}>
  <IconButton className="icon"
    onClick={(e) => {
      e.stopPropagation(); // stop card click
      toggleLikeHandler(product._id);
    }}
    disabled={!authMember?._id}
    sx={{
      color: likedProducts[product._id]?.liked ? "#dc004e" : "#1976d2",
      padding: "6px",
    }}
  >
    {likedProducts[product._id]?.liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
  </IconButton>
  <Typography fontWeight={600} fontSize={14}>
    {likedProducts[product._id]?.totalLikes ?? 0}
  </Typography>
</Stack>
                    </Box>
                    <Box className="product-detail">
                          <Typography className={"title"}>
                            {product.productName}
                          </Typography>
                    </Box>
                    <Box className="price">
                        <p className="price-txt"> ${Number(product.productPrice)}</p>
                        <Box className="views">  <RemoveRedEyeIcon
                         sx={{
                          color: product.productViews === 0 ? "gray" : "gray",
                         }} /> 
                         <Badge 
                         badgeContent={Number(product.productViews)}
                         >
                         </Badge></Box>
                    </Box>
                  </Stack>
                  
                  
                );
              })
            ) : (
             <Box className="no-data">New products are not available</Box>
            )}
            

  </Stack>
</Stack>
<Stack display="flex" alignItems="center" spacing={2}>
  <Pagination
    count={
      products.length !== 0 ? productSearch.page + 1 : productSearch.page}
    page={productSearch.page}
    renderItem={(item) => (
      <PaginationItem
        slots={{
          previous: ArrowBackIcon,
          next: ArrowForwardIcon,
        }}
        {...item}
        size="large"
      />
    )}
    onChange={paginationHandler}
  />
</Stack>




</Container>

<div className="adress">
   <Container>
    <Box className="title">Our address</Box>
  <iframe
  style={{ marginTop: "60px" }}
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916298539284!2d2.2922650000000003!3d48.8582705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x87d1774e14f6f558!2sEiffel%20Tower!5e0!3m2!1sen!2skr!4v1669460000000!5m2!1sen!2skr"
  width="100%"
  height="500"

  referrerPolicy="no-referrer-when-downgrade"
>
</iframe>
</Container>


        </div>
    </div>
  );
  
  
}

export function App() {
  function onAdd(item: CartItem): void {
    throw new Error("Function not implemented.");
  }

  return (
    <CssVarsProvider>
      <Products onAdd= {onAdd} />
    </CssVarsProvider>
  );
}

