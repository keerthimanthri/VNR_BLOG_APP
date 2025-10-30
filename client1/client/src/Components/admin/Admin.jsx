import React from 'react'
import { Link,Outlet } from 'react-router-dom'

function Admin() {
  return (
    <div>
        <ul className="d-flex justify-content list-unstyled fs-3">
                <li className="nav-item">
                  <Link to='view-users' className='nav-link ms-5'>Users</Link>
                </li>
                <li className="nav-item">
                  <Link to='view-authors' className='nav-link ms-5'>Authors</Link>
                </li>
                <li className="nav-item">
                  <Link to='articles' className='nav-link  ms-5 '>Articles</Link>
                </li>
                
              </ul>
              <div className='mt-5'>
                <Outlet/>
              </div>
    </div>
  )
}

export default Admin