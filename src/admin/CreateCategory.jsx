import React from 'react'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import AdminMenu from '../assets/AdminMenu'
import CategoryForm from '../assets/CategoryForm'
import { useState } from 'react'
import { useAuth } from '../context/auth'
import { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
function CreateCategory() {
  const [categories,setCategories]=useState([])
  const [name,setName]=useState("")
  const [updatedName,setUpdatedName]=useState("")
  const [selected,setSelected]=useState(null)
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const auth=useAuth()
  console.log(auth)
  function getcategories()
  {
    fetch("https://back1-5uhl.onrender.com/category/all-categories").then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        setCategories(res2.categories)
      })
    })
  }
  useEffect(()=>{
    getcategories()
  },[])
  function handleSubmit(e)
  {
    e.preventDefault()
    let data={name}
    fetch("https://back1-5uhl.onrender.com/category/create-category",{
      method:"post",
      headers:{
        "content-type":"application/json",
        "authorization":auth[0].token
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        getcategories()
      })
    })
  }
  function handleUpdate(e)
  {
    e.preventDefault()
    let data={name:updatedName}
    fetch(`https://back1-5uhl.onrender.com/category/update-category/${selected._id}`,{
      method:"put",
      headers:{
        "content-type":"application/json",
        "authorization":auth[0].token
      },
      body:JSON.stringify(data)
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        setSelected(null)
        setUpdatedName("")
        setShow(false)
        getcategories()
      })
    })
  }
  function handelDelete(id)
  {
    fetch(`https://back1-5uhl.onrender.com/category/delete-category/${id}`,{
      method:"delete",
      headers:{
        "content-type":"application/json",
        "authorization":auth[0].token
      }
    }).then((res1)=>{
      res1.json().then((res2)=>{
        console.log(res2)
        getcategories()
      })
    })
  }
  return (
    <div className='d'>
      <Container>
        <Row>
          <Col md={3}>
          <AdminMenu/>
          </Col>
          <Col md={9}>
          <CategoryForm value={name} setValue={setName} handleSubmit={handleSubmit}/>
          <h3 className='my-4 text-center'>All Categories</h3>
          <table className='table w-50 mx-auto d-block'>
            <thead>
              <tr><th>NAME</th><th>ACTIONS</th></tr>
            </thead>
            <tbody>
              {
                categories.map((c,i)=>{
                  return (
                    <tr key={i}>
                      <td>{c.name}</td>
                      <td><Button variant="primary" onClick={()=>{handleShow();setUpdatedName(c.name);setSelected(c)}}>
                    Edit
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <CategoryForm value={updatedName} setValue={setUpdatedName} handleSubmit={handleUpdate}/>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Button variant='danger' className='ms-3' onClick={()=>handelDelete(c._id)}>Delete</Button>
      </td>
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

export default CreateCategory