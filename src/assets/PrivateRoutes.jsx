import { useEffect, useState } from "react";
import { useAuth } from "../context/auth";
import { Outlet } from "react-router-dom";

export default function PrivateRoute()
{
    const [ok,setOk]=useState(false)
    const [auth,setAuth]=useAuth()
    useEffect(()=>{
        const authcheck=()=>{
            fetch("https://back1-5uhl.onrender.com/auth/user",{
                headers:{
                    "authorization":auth.token
                }
            }).then((res1)=>{
                res1.json().then((res2)=>{
                    console.log(res2)
                    if(res1.ok)
                    {
                        setOk(true)
                    }
                    else
                    {
                        setOk(false)
                    }
                })
            })
        }
        if(auth.token)
            authcheck()
    },[auth.token])

    return ok?<Outlet/>:null
}