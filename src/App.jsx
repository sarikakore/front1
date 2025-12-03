import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Header from './assets/Header'
import Home from './assets/Home'
import Signup from './assets/Signup'
import Signin from './assets/Signin'
import Cartitems from './assets/Cartitems'
import Footer from './assets/Footer'
import ForgotPassword from './assets/ForgotPassword'
import PrivateRoute from './assets/PrivateRoutes'
import Dashboard from './user/Dashboard'
import AdminRoute from './assets/AdminRoutes'
import AdminDashboard from './admin/AdminDashboard'
import CreateCategory from './admin/CreateCategory'
import CreateProduct from './admin/CreateProduct'
import UpdateProduct from './admin/UpdateProduct'
import Products from './admin/Products'
import Users from './admin/Users'
import Profile from './user/Profile'
import Orders from './user/Orders'
import Search from './assets/Search'
function App() {

  return (
    <>
      <BrowserRouter>
      <Header/>
      <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/cartitems' element={<Cartitems/>}/>
          <Route path='/forgotpass' element={<ForgotPassword/>}/>
          <Route path='/search' element={<Search/>}/>

          <Route path='/Dashboard' element={<PrivateRoute/>}>
          <Route path='user' element={<Dashboard/>}/>
          <Route path='user/profile' element={<Profile/>}/>
          <Route path='user/orders' element={<Orders/>}/>
          </Route>

          <Route path='/Dashboard' element={<AdminRoute/>}>
          <Route path='admin' element={<AdminDashboard/>}/>
          <Route path='admin/create-category' element={<CreateCategory/>}/>
          <Route path='admin/create-product' element={<CreateProduct/>}/>
          <Route path='admin/update-product/:slug' element={<UpdateProduct/>}/>
          <Route path='admin/products' element={<Products/>}/>
          <Route path='admin/users' element={<Users/>}/>
          </Route>          
      </Routes>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
