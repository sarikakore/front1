import React from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useSearch } from '../context/search';
import { useNavigate } from 'react-router-dom';
function SearchInput() {
    const [search,setSearch]=useSearch()
    const navigate=useNavigate()
    function handleSearch(e)
    {
        e.preventDefault()
        fetch(`https://back1-5uhl.onrender.com/product/search-products/${search.keyword}`).then((res1)=>{
            res1.json().then((res2)=>{
                console.log(res2)
                setSearch({...search,result:res2})
                navigate("/search")
            })
        })
    }
  return (
    <div>
        <Form inline onSubmit={handleSearch}>
        <Row>
          <Col xs="auto">
            <Form.Control
              type="text"
              placeholder="Search"
              className=" mr-sm-2"
              value={search.keyword}
              onChange={(e)=>setSearch({...search,keyword:e.target.value})}
            />
          </Col>
          <Col xs="auto">
            <Button type="submit">Submit</Button>
          </Col>
        </Row>
      </Form>
    </div>
  )
}

export default SearchInput