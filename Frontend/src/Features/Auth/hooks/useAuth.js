import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { getInfo, login, logout, register } from "../Services/auth.api";

export const useAuth=()=>{
    const context=useContext(AuthContext)
    const {user,setuser,loading,setloading}=context

    const handleLogin=async({email,password})=>{
        setloading(true)
        try{
        const data=await login({email,password})
        setuser(data.user)
    }
        catch(err){

        }
        finally{setloading(false)}
    }
    const handleRegister=async({username,email,password})=>{
        setloading(true)
        try{const data=await register({username,email,password})
        setuser(data.user)}
        catch(err){

        }
        finally{setloading(false)}
    }
    const handleLogout=async({email,password})=>{
        setloading(true)
        try{const data=await logout()
        setuser(null)}
        catch(err){

        }
        finally{setloading(false)}
    }
    useEffect(() => {
    const getAndSetUser = async () => {
        try {
            const data = await getInfo();
            setuser(data.user);
        } catch (err) {
            setuser(null);
        } finally {
            setloading(false);
        }
    };

    getAndSetUser();
}, []);
    return {user,loading,handleLogin,handleLogout,handleRegister}
}
