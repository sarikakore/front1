import React from 'react'
import { useSearch } from '../context/search'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Card from 'react-bootstrap/Card';
import { LiaRupeeSignSolid } from "react-icons/lia";
import Button from 'react-bootstrap/Button';
import { useCart } from '../context/cart'
function Search() {
    const [search,setSearch]=useSearch()
    const [cart,setCart]=useCart()
  return (
    <div className='text-center'>
        <h2>Search Result</h2>
        <h4>
            {
                search.result.length<1?"No Products Found":`Total ${search.result.length} Products Found`
            }
        </h4>
        <Container>
            <div class="row row-cols-1 row-cols-md-4 g-4">
              {
                search.result.map((p, i) => {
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
        </Container>
    </div>
  )
}

export default Search