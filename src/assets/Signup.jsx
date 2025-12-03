import React, { useState } from 'react'
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import {useNavigate} from 'react-router-dom'
function Signup() {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [address,setAddress]=useState("")
    const [phone,setPhone]=useState("")
    const [answer,setAnswer]=useState("")
    let navigate=useNavigate()

    function adduser(e)
    {
        e.preventDefault()
        let user={name,email,password,address,phone,answer}
        fetch("https://back1-5uhl.onrender.com/auth/register",{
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
                    alert(`${name} addedd successfully`)
                    navigate("/signin")
                }
                else
                {
                    alert("Please enter correct details")
                }
            })
        })
    }

    return (
        <div className='d'>
            <Container className='text-center'>
                <Form className='w-25 mx-auto d-block shadow p-2 mt-4 px-3' onSubmit={adduser}>
                    <h2 className='my-4'>Registration Form</h2>
                    <Form.Group className="mb-3" controlId="formGroupName">
                        <Form.Control type="text" placeholder="Enter name" 
                        value={name} onChange={(e)=>setName(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupEmail">
                        <Form.Control type="email" placeholder="Enter email" 
                        value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupPassword">
                        <Form.Control type="password" placeholder="Password" 
                        value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupAddress">
                        <Form.Control type="text" placeholder="Enter address" 
                        value={address} onChange={(e)=>setAddress(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupPhone">
                        <Form.Control type="text" placeholder="Enter phone number" 
                        value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="formGroupAnswer">
                        <Form.Control type="text" placeholder="Which is your favourate sports?" 
                        value={answer} onChange={(e)=>setAnswer(e.target.value)}/>
                    </Form.Group>
                    <Button variant="primary" type="submit" className='mt-3'>
                        Sign Up
                    </Button>
                </Form>
            </Container>
        </div>
    )
}

export default Signup