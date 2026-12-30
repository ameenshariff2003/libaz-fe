import { createBrowserRouter } from "react-router";
import Signup from "../features/auth/pages/SignUp.jsx";
import Login from "../features/auth/pages/Login.jsx";
import CreateProduct from "../features/product/pages/CreateProduct.jsx";
import GetSellerProducts from "../features/product/pages/GetSellerProducts.jsx";


export const routes = createBrowserRouter([
    {
        path:'/',
        element:<h1>hello</h1>
    },
    {
        path:'/signup',
        element:<Signup/>
    },
    {
        path:'/login',
        element:<Login/>
    },
    {
        path:'/product/seller/create',
        element:<CreateProduct/>
    },
     {
        path:'/product/seller',
        element:<GetSellerProducts/>
    }

])