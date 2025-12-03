import React from 'react'
import ListGroup from 'react-bootstrap/ListGroup';
import { NavLink } from 'react-router-dom';
function AdminMenu() {
  return (
    <div>
      <ListGroup className='m-4'>
      <NavLink to="/Dashboard/admin/create-category" className="list-group-item">Categories</NavLink>
      <NavLink to="/Dashboard/admin/create-product"  className="list-group-item">Create Product</NavLink>
      <NavLink to="/Dashboard/admin/products"  className="list-group-item">Products</NavLink>
      <NavLink to="/Dashboard/admin/users" className="list-group-item">Users</NavLink>
    </ListGroup>
    </div>
  )
}

export default AdminMenu