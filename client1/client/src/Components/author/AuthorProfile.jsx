import React from 'react'
import { NavLink,Outlet } from 'react-router-dom'

function AuthorProfile() {
  return (
    <div className='author-profile'>
      <ul className="d-flex justify-content list-unstyled fs-3">
        <li className="nav-item">
          <NavLink to='articles' className='nav-link '>Articles</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to='article' className="nav-link ms-5">Add new Article</NavLink>
        </li>
      </ul>
      <div className='mt-5'>
        <Outlet/>
      </div>

    </div>
  )
}

export default AuthorProfile