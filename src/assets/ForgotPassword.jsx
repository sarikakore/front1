import React, { useState } from 'react'
import Button from 'react-bootstrap/esm/Button';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {
  const [email,setEmail]=useState("")
  const [answer,setAnswer]=useState("")
  const [newPassword,setNewPassword]=useState("")
  const navigate=useNavigate()
  function chngpass(e)
  {
    e.preventDefault()
    let user={email,answer,newPassword}
    fetch("https://back1-5uhl.onrender.com/auth/forgotpass",{
            method:"post",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(user)
        }).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                alert("Password changed successfully")                
                navigate("/signin")
            })
        })
  }
  return (
    <div className='d'>
      <Container>
        <Form className='m-5 p-4 shadow w-25 mx-auto d-block text-center' onSubmit={chngpass}>
          <h3 className='my-3'>Change Password</h3>
      <Form.Group className="mb-3" controlId="formGroupEmail">
        <Form.Control type="email" placeholder="Enter email address" 
        value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupAnswer">
        <Form.Control type="text" placeholder="Which is your favourate sports?" 
        value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formGroupPassword">
        <Form.Control type="password" placeholder="Enter Password" 
        value={newPassword} onChange={(e)=>setNewPassword(e.target.value)}/>
      </Form.Group>
      <Button variant='primary' type='submit'>Submit</Button>
    </Form>
    </Container>
    </div>
  )
}

export default ForgotPassword