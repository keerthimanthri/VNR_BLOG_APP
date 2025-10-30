import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import {createBrowserRouter, Navigate, RouterProvider} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.css';
import Rootlayout1 from './Components/Rootlayout1.jsx'
import Home from './Components/common/Home.jsx'
import Signin from './Components/common/Signin.jsx'
import Signup from './Components/common/Signup.jsx'
import UserProfile from './Components/user/UserProfile.jsx'
import AuthorProfile from './Components/author/AuthorProfile.jsx'
import Articles from './Components/common/Articles.jsx'
import ArticlesByID from './Components/common/ArticleByID.jsx'
import PostArticle from './Components/author/PostArticle.jsx'
import Admin from './Components/admin/Admin.jsx'
import UserAuthorContext from './Components/contexts/UserAuthorContext.jsx'
import ViewUsers from './Components/admin/ViewUsers.jsx';
import ViewAuthors from './Components/admin/ViewAuthors.jsx'

const browserRouterObj=createBrowserRouter([
  {
    path:"/",
    element:<Rootlayout1/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path:"signin",
        element:<Signin/>
      },
      {
        path:"signup",
        element:<Signup/>
      },
      {
        path:"user-profile/:email",
        element:<UserProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articleId",
            element:<ArticlesByID/>
          },
          {
            path:'article',
            element:<PostArticle/>
          },
          {
            path:"",
            element:<Navigate to="articles"/>
          }
        ]
      },
      {
        path:"author-profile/:email",
        element:<AuthorProfile/>,
        children:[
          {
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articleId",
            element:<ArticlesByID/>
          },
          {
            path:"article",
            element:<PostArticle/>
          },
          {
            path:"",
            element:<Navigate to="articles"/>
          }
        ]
      },
      //////admin-profile
      {
        path:"admin-profile/:email",
        element:<Admin/>,
        children:[
          {
            path:"view-users",
            element:<ViewUsers/>
          },{
            path:"articles",
            element:<Articles/>
          },
          {
            path:":articleId",
            element:<ArticlesByID/>
          },
          {
            path:"view-authors",
            element:<ViewAuthors/>
          }
        ]

      }

    ]
  },

])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserAuthorContext>
    <RouterProvider router={browserRouterObj}/>
    </UserAuthorContext>
  </StrictMode>
)
