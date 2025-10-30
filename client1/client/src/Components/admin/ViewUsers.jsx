

import { useState,useEffect } from "react"
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'
// import {UserAuthorContextObj} from '../contexts/UserAuthorContext'

function ViewUsers() {
    const [users,setUsers]=useState([])
    ////get all users
    async function getUsers(){
        let res=await axios.get("http://localhost:3000/admin-api/users")
        
        if(res.data.message==="Dbusers"){
            setUsers(res.data.payload)
        }
    }


///////to block the user
 async function blockUser(email) {
    let res =await axios.put(`http://localhost:3000/admin-api/block-user/${email}`,{isActive:false})
    if(res.data.message==="User updated"){
        setUsers(users.map(user => 
            user.email === email ? { ...user, isActive: false } : user
       ));
    }
    
}


///to unblock the user
async function unblockUser(email) {
    let res =await axios.put(`http://localhost:3000/admin-api/unblock-user/${email}`,{isActive:true})
    if(res.data.message==="Unblocked user"){
        setUsers(users.map(user => 
            user.email === email ? { ...user, isActive:true} : user
       ));
    }
   
}


    //goto specific user
    useEffect(()=>{
        getUsers()
      },[])

    console.log(users)
   
  return (
    <div>
      
          
        
        <div className="row row-col-1 row-cols-sm-2 row-cols-md-3 mt-5">
            {
                users.map((userObj)=><div className="col" key={userObj.email}>
                    <div className="card h-100">
                        <div className="card-body">
                            <div className="text-end">
                            <img src={userObj.profileImageUrl} width="40px" className="rounded-circle" alt="" srcset="" />
                              <p>
                                 <small className="text-secondary">
                                 {userObj.email}

                            </small>
                           </p>
                           
                            </div>
                            <h5 className='card-title'>{userObj.firstName}</h5>
                            
                            {/* <button type="button" className={`btn ${userObj.isActive ? "btn-success" : "btn-danger"}`}
                            onClick={() => blockUser(userObj.email,userObj.isActive)}>
                                  {userObj.isActive ? "Block" : "UnBlock"}
                              </button>  */}
                          {
                           userObj.isActive?(
                            <button className="btn btn-success" onClick={()=>blockUser(userObj.email)}>
                            Block
                            </button>):<button className="btn btn-danger" onClick={()=>unblockUser(userObj.email)}>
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

export default ViewUsers