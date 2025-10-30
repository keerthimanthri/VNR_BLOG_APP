import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useClerk,useUser } from '@clerk/clerk-react'
import { UserAuthorContextObj } from '../contexts/UserAuthorContext'

function Header() {

  const {signOut} =useClerk()
  const {isSignedIn,user,isLoaded}=useUser()
  const {CurrentUser,SetUser} =useContext(UserAuthorContextObj)
  const navigate=useNavigate()

  ///function to sign out
  async function handleSignOut() {
    await signOut()
    SetUser(null)
    navigate('/')
    
  }

  return (
    <div className='h'>
      <nav className="header d-flex justify-content-between nav-1">
        <div className="d-flex justify-content-senter">
          {/* <Link to='/'>
          LOGO</Link> */}
          <img src="https://pbwebdev.co.uk/wp-content/uploads/2018/12/blogs.jpg" alt="" srcset="" />
          </div>
          <h2 className='b'>BLOG-APP</h2>
          <div className="d-flex  justify-content-around list-unstyled header-links">
            {
              !isSignedIn ?
              <> <li className='l'>
              <Link to='' className='ms-3 h-link sign '>Home</Link>
            </li>
            <li className='l'>
              <Link to='signin'className='ms-3 h-link sign' >Signin</Link>
            </li>
            <li className='l'>
              <Link to='signup'className=' ms-3 me-5 pe-5 h-link '>SignUp</Link>
            </li></>:
            <div className='user-button'>
              <div style={{position:'relative'}}>
                <img src={user.imageUrl} width='40px' className='rounded-circle' alt="" srcset="" />
                <p className="role" style={{position:'absolute',top:'0px',right:"-20px"}}>{CurrentUser.role}</p>
              </div>
              <p className='mb-0 user-name ms-5' style={{position:'absolute'}}>{user.firstName}</p>
              <button className="btn btn-danger signout-btn mt-5" onClick={handleSignOut}>SignOut</button>
              </div>
            }
           
          </div>

        
      </nav>
      
    </div>
  )
}

export default Header