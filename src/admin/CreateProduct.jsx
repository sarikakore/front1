import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useAuth } from '../context/auth'
import { useNavigate } from 'react-router-dom'

function CreateProduct() {
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState("")
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [quantity, setQuantity] = useState("")
  const [description, setDescription] = useState("")
  const [photo, setPhoto] = useState("")
  const [auth]=useAuth()
  const navigate=useNavigate()

  function getcategories() {
    fetch("https://back1-5uhl.onrender.com/category/all-categories").then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        setCategories(res2.categories)
      })
    })
  }
  useEffect(() => {
    getcategories()
  }, [])
  function addproduct(e)
  {
    e.preventDefault()
    const prod=new FormData()
    prod.append("name",name)
    prod.append("price",price)
    prod.append("quantity",quantity)
    prod.append("description",description)
    photo && prod.append("photo",photo)
    prod.append("category",category)
    fetch("https://back1-5uhl.onrender.com/product/create-product",{
        method:"post",
        headers:{
          "authorization":auth.token
        },
        body:prod
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        navigate("/Dashboard/admin/products")
      })
    })
  }
  return (
    <div className='d'>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu />
          </Col>
          <Col md={9}>
            <Container className='text-center'>
              <h1 className='my-4'>Add New Product</h1>
              <Form className='w-25 mx-auto d-block' onSubmit={addproduct}>
                <Form.Select aria-label="Default select example" className='mb-3' value={category} onChange={(e)=>setCategory(e.target.value)}>
                  <option>---select category---</option>
                  {
                    categories.map((c)=>{
                      return (
                        <option key={c._id} value={c._id}>{c.name}</option> 
                      )
                    })
                  }
                </Form.Select>
                <Form.Group className="mb-3" controlId="formGroupName">
                  <Form.Control type="text" placeholder="Enter name" 
                  value={name} onChange={(e)=>setName(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupPrice">
                  <Form.Control type="text" placeholder="Enter price" 
                   value={price} onChange={(e)=>setPrice(e.target.value)}/>
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupDescription">
                  <Form.Control type="text" placeholder="Enter description" 
                   value={description} onChange={(e)=>setDescription(e.target.value)}/>
                </Form.Group>
                <Form.Group className="mb-3" controlId="formGroupQuantity">
                  <Form.Control type="text" placeholder="Enter quantity" 
                   value={quantity} onChange={(e)=>setQuantity(e.target.value)}/>
                </Form.Group>
                <Form.Group controlId="formFile" className="mb-3">
                  <Form.Control type="file" name="photo" accept='image/*' 
                  onChange={(e)=>setPhoto(e.target.files[0])}/>
                </Form.Group>
                <Button variant="primary" type="submit">
        Submit
      </Button>
              </Form>
            </Container>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default CreateProduct