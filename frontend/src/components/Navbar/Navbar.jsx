import React, { useContext, useState } from 'react'
import './Navbar.CSS'
import {assets} from '../../assets/assets.js'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext.jsx'



const Navbar = ({setShowLogin}) => {
  const [menu,setMenu] = useState("home"); 
  const navigate = useNavigate();
  const {getTotalCartAmount,token,setToken,setCartItems} = useContext(StoreContext);
  const logout = ()=>{
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/")
  }
  return (
    <div className ='navbar'>

       <Link to='/'><h1>FOOD ON</h1></Link> 
       
        <ul className="navbar-menu">
            <Link to='/' onClick={()=>setMenu("home")} className= {menu==="home"?"active":""}>Home</Link>
            <a href='/#explore-menu' onClick={()=>setMenu("menu")} className= {menu==="menu"?"active":""} >menu</a>
            <a href='#footer' onClick={()=>setMenu("contact-us")} className= {menu==="contact-us"?"active":""}>contact us</a>

        </ul>
        <div className="navbar-right">
            
            <div className="navbar-search-icon">
               <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link> 
                <div className={getTotalCartAmount()?"dot":""}></div>
            </div>
            {!token?<button onClick={()=>setShowLogin(true)}>Sign in</button>: <div className='navbar-profile'>
              <img src={assets.profile_icon} alt=""/>
              <ul className="nav-profile-dropdown">
              
                <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li></ul></div>}
            
        </div>
    </div>
  )
}

export default Navbar