import { Routes, Route} from "react-router-dom";
import Products from "./Products";
import ChosenProduct from "./ChosenProduct";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import "../../../css/products.css"
import { CartItem } from "../../../lib/types/search";

interface ProductsPageProps {
  onAdd: (item: CartItem) => void;
}

export default function ProductsPage(props: ProductsPageProps) {
   const {onAdd} = props;
  return (
    <div className="products-page">
      <Routes>
        <Route index element={<Products onAdd= {onAdd}/>} />
        <Route path=":productId" element={<ChosenProduct  onAdd= {onAdd} />} />
      </Routes>
    </div>
  );
}




function routeMatch() {
  throw new Error("Function not implemented.");
}

