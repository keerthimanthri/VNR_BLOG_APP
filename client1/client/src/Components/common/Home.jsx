import { useContext, useEffect, useState } from "react";
import {useNavigate} from 'react-router-dom'
import { UserAuthorContextObj } from "../contexts/UserAuthorContext";
import { useUser } from "@clerk/clerk-react";
import axios from "axios";

function Home() {
  /// Get the current user and setUser from UserAuthorContext
  const { CurrentUser, SetUser } = useContext(UserAuthorContextObj);
  const { isSignedIn, user, isLoaded } = useUser();
  const navigate=useNavigate()

  //////---To display the error on webpage---------
  const [error,setError]=useState("")

  console.log("isSignedIn:", isSignedIn);
  console.log("User:", user);
  console.log("isLoaded:", isLoaded);

  //  Ensure required user details are stored before making an API call
  async function onSelectionRole(e) {
    setError('')
    const selectedRole = e.target.value;
    console.log("Selected Role:", selectedRole);

    // Ensure CurrentUser has all required fields before making a request
    const updatedUser = {
      ...CurrentUser,
      role: selectedRole,
      firstName: user?.firstName || "", 
      lastName: user?.lastName || "",  
      email: user?.emailAddresses?.[0]?.emailAddress || "",
      profileImageUrl: user?.imageUrl || "",
      isActive: true // Ensure this is included
    };

    console.log("Sending user data:", updatedUser); // Debugging

    try {
      let res;
      if (selectedRole === "author") {
        res = await axios.post("http://localhost:3000/author-api/author", updatedUser);
      } else if (selectedRole === "user") {
        res = await axios.post("http://localhost:3000/user-api/user", updatedUser);
      }else if(selectedRole === "admin1"){
        res=await axios.post("http://localhost:3000/admin-api/admin",updatedUser)
      }
      else{
        setError("Invalid role")
     
      }

      console.log("Response from server:", res.data);

      if (res.data.message === selectedRole) {
        SetUser({ ...updatedUser, ...res.data.payload });
      }
    } catch (error) {
      console.error("Error in onSelectionRole:", error.response?.data || error.message);
    }
  }

  //  Ensure useEffect is outside the function and properly updates state
  useEffect(() => {
    if (isLoaded) {
      SetUser((prevUser) => ({
        ...prevUser,
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        email: user?.emailAddresses?.[0]?.emailAddress || "",
        profileImageUrl: user?.imageUrl || "",
        role: prevUser?.role || ""
      }));
    }
  }, [isLoaded, user]); 


  useEffect(() => {
    console.log("CurrentUser updated:", CurrentUser);
    console.log("CurrentUser.role:", CurrentUser?.role);
    console.log("Error length:", error.length);
    console.log(" Error Message:", error);
    console.log(CurrentUser.role)

    if (CurrentUser?.role && error.length === 0 && CurrentUser.isActive===true) {
    
        setTimeout(() => { //  Added delay to ensure state update
            if (CurrentUser.role === "user") {
                console.log("Navigating to user-profile...");
                navigate(`/user-profile/${CurrentUser.email}`);
            }
            if (CurrentUser.role === "author") {
                console.log("Navigating to author-profile...");
                navigate(`/author-profile/${CurrentUser.email}`);
            }

            ////admin
            if(CurrentUser.role==="admin1"){
              console.log("Navogating to admin-api......")
              navigate(`/admin-profile/${CurrentUser.email}`);
            }




        }, 500); // Wait 500ms to let state update
    }else{
      console.log("your account is blocked")
    }
}, [CurrentUser]); //  Keep only CurrentUser as dependency
  return (
    <div >
      
      {isSignedIn === false && (
        <div className="container" >
          <img src="https://solwincdn-79e1.kxcdn.com/wp-content/uploads/2019/08/Create-WordPress-Blog.png"className="img1" alt="" />
          <p className="lead">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor iusto id cum totam ab. Asperiores, excepturi repudiandae iste voluptatem error harum officia cupiditate delectus dignissimos quo distinctio vitae. Saepe, deleniti!
          </p>
          <p className="lead">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor iusto id cum totam ab. Asperiores, excepturi repudiandae iste voluptatem error harum officia cupiditate delectus dignissimos quo distinctio vitae. Saepe, deleniti!
          </p>
          <p className="lead">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor iusto id cum totam ab. Asperiores, excepturi repudiandae iste voluptatem error harum officia cupiditate delectus dignissimos quo distinctio vitae. Saepe, deleniti!
          </p>
          <p className="lead">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor iusto id cum totam ab. Asperiores, excepturi repudiandae iste voluptatem error harum officia cupiditate delectus dignissimos quo distinctio vitae. Saepe, deleniti!
          </p>
          
        </div>
      )}
      
      {isSignedIn === true && (
        <div>
          <div className="d-flex justify-content-evenly align-items-center bg-info p-3">
            <img src={user.imageUrl} width="100px" className="rounded-circle" alt="" />
            <p className="display-6">{user.firstName}</p>
          </div>

          {
            CurrentUser.isActive===false &&(
              <div>
                <p className="lead p1">Your account is blocked by admin</p>
              </div>
            )
          }

          {/* Role selection form */}
          <p className="lead role">Select role</p>
{/* error message sending to the web page */}
{error.length!=0 && (
            <p className='text-danger fs-5'
              style={{fontFamily:"sans-serif"}}
            >
              {error}
            </p>
          )

          }

          <div className="d-flex role-radio py-3 justify-content-center bg-danger">
            <div className="form-check me-4">
              <input type="radio" name="role" id="author" value="author" className="form-check-input" onChange={onSelectionRole} />
              <label htmlFor="author" className="form-check-label">Author</label>
            </div>

            <div className="form-check me-4">
              <input type="radio" name="role" id="user" value="user" className="form-check-input" onChange={onSelectionRole} />
              <label htmlFor="user" className="form-check-label">User</label>
            </div>
          {/* admin */}
          <div className="form-check me-4">
              <input type="radio" name="role" id="admin" value="admin1" className="form-check-input" onChange={onSelectionRole} />
              <label htmlFor="user" className="form-check-label">Admin</label>
            </div>



          </div>
        </div>
      )}
    </div>
  );
}

export default Home;