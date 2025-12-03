import React from 'react'
import ListGroup from 'react-bootstrap/ListGroup';
import { NavLink } from 'react-router-dom';
function UserMenu() {
  return (
    <div>
      <ListGroup className='m-4'>
      <NavLink to="/Dashboard/user/profile" className="list-group-item">Profile</NavLink>
      <NavLink to="/Dashboard/user/orders"  className="list-group-item">Orders</NavLink>
    </ListGroup>
    </div>
  )
}

export default UserMenu