import React, { useEffect, useState } from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'
import { LiaRupeeSignSolid } from "react-icons/lia";
import { Link } from 'react-router-dom'
import Card from 'react-bootstrap/Card';
function Products() {
  const [products, setProducts] = useState([])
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
  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <AdminMenu />
          </Col>
          <Col md={9}>
          <h2 className='text-center my-4'>All Products</h2>
            <div class="row row-cols-1 row-cols-md-3 g-4">
              {
                products.map((p, i) => {
                  return (
                    <Link to={`/Dashboard/admin/update-product/${p.slug}`} key={p._id} className='prod_link'>
                    <Col>
                      <Card style={{ width: '18rem' }} className='h-100 text-center'>
                        <Card.Img variant="top" src={`https://back1-5uhl.onrender.com/product/product-photo/${p._id}`} className='img-fix'/>
                        <Card.Body>
                          <Card.Title>{p.name}</Card.Title>
                          <Card.Text>
                            <h5>{p.description}</h5>
                            <h5><LiaRupeeSignSolid/> {p.price}</h5>
                          </Card.Text>
                        </Card.Body>
                      </Card>
                    </Col>
                    </Link>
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

export default Products