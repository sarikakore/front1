import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/esm/Container';
function CategoryForm({handleSubmit,value,setValue}) {
  return (
    <div>
        <Container className='mt-3 text-center'>
        <h2 className='my-4'>Manage Category</h2>
        <Form className='w-25 mx-auto d-block' onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="exampleForm.ControlText">
        <Form.Control type="text" placeholder="Enter Name" 
        value={value} onChange={(e)=>setValue(e.target.value)}/>
      </Form.Group>
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
    </Container>
    </div>
  )
}

export default CategoryForm