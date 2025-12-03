import React from 'react'
import { useCart } from '../context/cart'
import { useAuth } from '../context/auth'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import Button from 'react-bootstrap/esm/Button'
import { LiaRupeeSignSolid } from "react-icons/lia";

function Cartitems() {
  const [cart,setCart]=useCart()
  const [auth,setAuth]=useAuth()
  function removecartitem(cid)
  {
    let myCart=[...cart]
    let index=myCart.findIndex(item=>item._id===cid)
    myCart.splice(index,1)
    setCart(myCart)
    localStorage.setItem("cart",JSON.stringify(myCart))
  }
  const totalPrice=()=>{
    let total=0
    cart.map(item=>{total=total+item.price})
    return total
  }
  return (
    <div>
      <Container>
        <h1 className='text-center p-3 mb-2'>{`Hello ${auth?.token && auth?.user?.name}`}</h1>
        <h4 className='text-center'>{cart.length>0?`You have ${cart.length} items in your cart ${auth.token?"":"Please login to check cart items"}`:"Please add products in cart, your cart is empty"}</h4>
        {
          auth.token?(
            <>
            <Row className='my-4'>
              <Col md={9}>
              <table className='table'>
                <thead>
                  <tr>
                    <th>Image</th><th>Product Name</th><th>Price</th><th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    cart.map((c,i)=>{
                      return (
                        <tr key={i}>
                          <td><img src={`https://back1-5uhl.onrender.com/product/product-photo/${c._id}`} height={100} width={100}/></td>
                          <td>{c.name}</td>
                          <td><LiaRupeeSignSolid/> {c.price}</td>
                          <td><Button variant='danger'
                          onClick={()=>removecartitem(c._id)}>Remove</Button></td>
                        </tr>
                      )
                    })
                  }
                </tbody>
              </table>
              </Col>
              <Col md={3} className='p-4'>
              <h4 className='my-4'>Cart Summary</h4>
              <h5 className='my-4'>Total Cart Items: {cart.length}</h5>
              <h5>Total Amount: <LiaRupeeSignSolid/> {totalPrice()}</h5>
              </Col>
            </Row>
            </>
          ):""
        }
      </Container>
    </div>
  )
}

export default Cartitems