import React, { useState } from 'react'
import Button from 'react-bootstrap/esm/Button';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth';
function Signin() {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [auth,setAuth]=useAuth()
  let navigate=useNavigate()

  function loginuser(e)
  {
    e.preventDefault()
    let user={email,password}
    fetch("https://back1-5uhl.onrender.com/auth/login",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(user)
        }).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                if(res2.user)
                {
                alert(`${email} logged in successfully`)
                setAuth({
                  ...auth,
                  user:res2.user,
                  token:res2.token
                })
                localStorage.setItem("auth",JSON.stringify({
                  ...auth,
                  user:res2.user,
                  token:res2.token
                }))
                navigate("/")
                }
                else
                {
                  alert("Please enter correct details")
                  navigate("/signin")
                }
                
            })
        })
  }

  return (
    <div className='d'>
      <Container className='text-center m-4'>
      <Form className='w-25 mx-auto d-block p-3 shadow' onSubmit={loginuser}>
        <h2 className='my-3'>Login Form</h2>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email" 
        value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Password" 
        value={password} onChange={(e)=>setPassword(e.target.value)}/>
      </Form.Group>
      <Button variant='primary' className='my-3' type="submit">Sign In</Button>
      <NavLink to="/forgotpass" className="text-dark ms-3 text-decoration-none">Forgot Password?</NavLink>
    </Form>
    </Container>
    </div>
  )
}

export default Signin