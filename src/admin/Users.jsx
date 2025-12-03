import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'

function Users() {
    const [allusers,setAllusers]=useState([])
    function getallusers()
    {
        fetch("https://back1-5uhl.onrender.com/auth/all-users").then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                setAllusers(res2.users)
            })
        })
    }
    useEffect(()=>{
        getallusers()
    },[])
  return (
    <div className='d'>
        <Container>
            <Row>
                <Col md={3}>
                    <AdminMenu/>
                </Col>
                <Col md={9}>
                    <h4 className='text-center my-4'>All Users</h4>
                    <table className='table m-3'>
                        <thead>
                            <tr>
                                <th>NAME</th><th>EMAIL ADDRESS</th><th>ADDRESS</th><th>PHONE NUMBER</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                allusers.map((a,i)=>{
                                    return (
                                        <tr key={i}>
                                            <td>{a.name}</td>
                                            <td>{a.email}</td>
                                            <td>{a.address}</td>
                                            <td>{a.phone}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </Col>
            </Row>
        </Container>
    </div>
  )
}

export default Users