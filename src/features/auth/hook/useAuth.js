import { setError,setUser,setLoading } from "../state/auth.slice";
import { login, signup } from "../services/auth.api";
import { useDispatch } from "react-redux";


export const useAuth = ()=>{
    const dispatch = useDispatch()

    async function handelRegister({email,contact,password,fullName,isSeller=false}){
        const data = await signup({email,contact,password,fullName,isSeller:false});
        dispatch(setUser(data.user))
    }

    async function handelLogin({email,password}){
        const data = await login({email,password})
        dispatch(setUser(data.user))
    }

    return {handelRegister,handelLogin}
}