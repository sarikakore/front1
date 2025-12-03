import React, { useState,useEffect } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Card from 'react-bootstrap/Card';
import { LiaRupeeSignSolid } from "react-icons/lia";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useCart } from '../context/cart';

function Home() {
  const [categories,setCategories]=useState([])
  const [products,setProducts]=useState([])
  const [checked,setChecked]=useState([])
  const [cart,setCart]=useCart()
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
    function getallprods() {
        fetch("https://back1-5uhl.onrender.com/product/all-products").then((res1) => {
          res1.json().then((res2) => {
            console.log(res2)
            setProducts(res2.products)
          })
        })
      }
      useEffect(() => {
        getallprods()
      }, [])
      function handleFilter(value,id)
      {
        let all=[...checked]
        if(value)
        {
          all.push(id)
        }
        else
        {
          all=all.filter(c=>c!==id)
        }
        setChecked(all)
      }
      function filterProduct()
      {
        let data={checked}
        fetch("https://back1-5uhl.onrender.com/product/filter-product",{
          method:"post",
          headers:{
            "Content-type":"application/json"
          },
          body:JSON.stringify(data)
        }).then((res1) => {
          res1.json().then((res2) => {
            console.log(res2)
            setProducts(res2.products)
          })
        })
      }
      useEffect(()=>{
        if(checked.length)
          filterProduct()
      },[checked])
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <h5 className='my-4'>Filter By Category</h5>
            {
              categories.map((c,i)=>{
                return (
                  <Form.Check
                    label={c.name}
                    key={c._id}
                    name="group1"
                    type="checkbox"
                    className='p-3 fs-5'
                    onChange={(e)=>handleFilter(e.target.checked,c._id)}
                  />
                )
              })
            }
            <Button variant='secondary' className='mt-4 fs-5' onClick={()=>window.location.reload()}>Clear Filters</Button>
          </Col>
          <Col md={9}>
          <h2 className='text-center my-4'>All Products</h2>
            <div class="row row-cols-1 row-cols-md-3 g-4">
              {
                products.map((p, i) => {
                  return (
                    
                    <Col>
                      <Card style={{ width: '18rem' }} className='h-100 text-center'>
                        <Card.Img variant="top" src={`https://back1-5uhl.onrender.com/product/product-photo/${p._id}`} className='img-fix'/>
                        <Card.Body>
                          <Card.Title>{p.name}</Card.Title>
                          <Card.Text>
                            <h5>{p.description}</h5>
                            <h5><LiaRupeeSignSolid/> {p.price}</h5>
                            <Button variant="primary" 
                            onClick={()=>{
                              setCart([...cart,p])
                              localStorage.setItem("cart",JSON.stringify([...cart,p]))
                              }}>Add To Cart</Button>
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </Col>
                  )
                })
              }
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Home