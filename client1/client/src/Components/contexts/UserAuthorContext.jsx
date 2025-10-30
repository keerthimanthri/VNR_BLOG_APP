import { createContext,useState } from "react";
export const UserAuthorContextObj=createContext()

function UserAuthorContext({children}){
    let [CurrentUser,SetUser]=useState({
        firstName:"",
        lastName:"",
        email:"",
        profileImageUrl:"",
        role:""
    })
    return(
        <UserAuthorContextObj.Provider value={{CurrentUser,SetUser}}>
            {children}
        </UserAuthorContextObj.Provider>
    )
}

export default UserAuthorContext;