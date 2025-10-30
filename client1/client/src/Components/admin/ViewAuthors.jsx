

import { useState,useEffect } from "react"
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
import {UserAuthorContextObj} from '../contexts/UserAuthorContext'

function ViewAuthors() {
    const [authors,setAuthors]=useState([])
    
    ////get all users
    async function getAuthors(){
        let res=await axios.get("http://localhost:3000/admin-api/authors")
        
        if(res.data.message==="Dbauthors"){
            setAuthors(res.data.payload)
        }
    }

////to block author
async function blockAuthor(email) {
    let res =await axios.put(`http://localhost:3000/admin-api/block-author/${email}`,{isActive:false})
    if(res.data.message==="Author updated"){
        setAuthors(authors.map(author => 
            author.email === email ? { ...author, isActive: false } : author
       ));
    }

    
}

///to unblock author
async function unblockAuthor(email) {
    let res =await axios.put(`http://localhost:3000/admin-api/unblock-author/${email}`,{isActive:true})
    if(res.data.message==="Unblocked author"){
        setAuthors(authors.map(author => 
            author.email === email ? { ...author, isActive: true } : author
       ));
    }
   
}







    //goto specific user
    useEffect(()=>{
        getAuthors()
      },[])

    console.log(authors)
   
  return (
    <div>
        <div className="row row-col-1 row-cols-sm-2 row-cols-md-3 mt-5">
            {
                authors.map((authorObj)=><div className="col" key={authorObj.email}>
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="text-end">
                            <img src={authorObj.profileImageUrl} width="40px" className="rounded-circle" alt="" srcset="" />
                              <p>
                                 <small className="text-secondary">
                                 {authorObj.role}
                                 {/* {authorObj.email} */}

                            </small>
                           </p>
                           
                            </div>
                            <h5 className='card-title'>{authorObj.firstName}</h5>
                           

                            {
                           authorObj.isActive?(
                            <button className="btn btn-success" onClick={()=>blockAuthor(authorObj.email)}>
                            Block
                            </button>):<button className="btn btn-danger" onClick={()=>unblockAuthor(authorObj.email)}>
                               Unblock
                            </button>
                           
                          }


                        </div>
                    </div>
                </div>)
            }
        </div>

    </div>
  )
}

export default ViewAuthors