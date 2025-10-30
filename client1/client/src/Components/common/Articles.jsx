import { useState,useEffect } from "react"
import axios from 'axios'
import { Navigate, useNavigate } from "react-router-dom"
import {useAuth} from '@clerk/clerk-react'


function Articles() {
  const [articles,setArticles]=useState([])
  const [error,setError]=useState('')
 const [selectedArticle,setCategory]=useState("All")

  const navigate =useNavigate()
  const {getToken}=useAuth()

  //////get all articles
  async function getArticles(){
////get jwt token
const token =await getToken()

///make authenticated req
    ///////get the  data from the database
  

    let res=await axios.get('http://localhost:3000/author-api/articles',{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    if(res.data.message==='articles'){
      setArticles(res.data.payload)
      setError('')
    }
    else{
      setError(res.data.message)
    }

  }

///Go to specific article

function gotoArticleById(articleObj){
  navigate(`../${articleObj.articleId}`,{state:articleObj})
  
}


function getCategory(e){
  setCategory(e.target.value)
}



  useEffect(()=>{
    getArticles()
  },[])


////filter the category

const displayCategory=selectedArticle=="All"?articles:articles.filter((article)=>article.category.toLowerCase()===selectedArticle.toLowerCase())

  // console.log(articles)
  return (
    <div className="container">

      <select name="category" id="category" className="form-select mb-5 dropdown"
      value={selectedArticle} onChange={getCategory}>
        <option value=""disabled>categories</option>
        <option value="All">All</option>
        <option value="programming">Programming</option>
        <option value="AI&ML">AI&ML</option>
        <option value="database">Database</option>
      </select>

<div>
  <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3">
{displayCategory.length>0?(displayCategory.map((articleObj)=>(


  <div className="col" key={articleObj.articleId}>
    <div className="card h-100">
      <div className="card-body">
       <div className="author-details text-end">


        <img src={articleObj.authorData.profileImageUrl} width="40px" className="rounded-circle" alt="" srcset="" />
        <p>
          <small className="text-secondary">
            {articleObj.authorData.nameOfAuthor}

          </small>
        </p>
       </div>
 
 {/* article title */}

 <h5 className="card-title">{articleObj.title}</h5>
 <p className="card-text">
  {articleObj.content.substring(0,88)+"......"}
 </p>
{/* Readmore button */}
<button className="custom-btn btn-4 bg-primary" onClick={()=>gotoArticleById(articleObj)}>Read more</button>
      </div>

      <div className="card-footer">
        <small className="text-body-secondary">
          Lastupdated on{articleObj.dateOfModification}
        </small>
      </div>

    </div>
     
  </div>

  ))


): (
  <p className="text-center">No articles found for this category.</p>
)}

  </div>
  
</div>

    </div>
  )
}

export default Articles