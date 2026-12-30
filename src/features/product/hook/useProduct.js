import { setProductDetails } from "../state/product.slice.js";
import {createProduct,getSellerProduct} from "../services/product.api.js"
import { useDispatch } from "react-redux";


export const useProduct=()=>{

const dispatch = useDispatch()
    async function handelCreateProduct(formdata){
        const data = await createProduct(formdata)

        return data.product
    }

    async function handelGetSellerProduct(){
        const data = await getSellerProduct()

        dispatch(setProductDetails(data.getProducts))

        return data.getProducts
    }

    return {handelCreateProduct,handelGetSellerProduct}
}