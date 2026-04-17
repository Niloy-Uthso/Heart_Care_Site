 


import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import {  useEffect, useState } from "react";
import { auth } from "../Firebase/FirebaseInt";
import useAxiosSecure from "../api/axiosInstance";
 
import { AuthContext } from "../context/AuthContext";
 

const AuthProvider = ({children}) => {
    const axiosSecure = useAxiosSecure();
    const provider=new GoogleAuthProvider()
    const [user,setUser]=useState(null)
    const [role, setRole] = useState(null);
const [roleLoading, setRoleLoading] = useState(true);
    const [loading,setLoading]=useState(true)

    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const singInUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    
    const singInWithGoogle=()=>{
        return signInWithPopup(auth,provider)
    }
    
    const manageProfile = (name,image) =>{
        return updateProfile(auth.currentUser,{
             displayName:name,photoURL:image
         }).then(() => {
             return auth.currentUser.reload();
         });
       }
    const singOutUser=()=>{
        setLoading(true)
        return signOut(auth)
    }
    
    useEffect(()=>{
        const unSubscribe=onAuthStateChanged(auth,currentUser=>{
            // console.log("currently logged",currentUser);
             setUser(currentUser)  
             setLoading(false)
             
             
        })
        return()=>{
            unSubscribe()
        }
    } ,[])

    useEffect(() => {
  if (!user) {
    setRole(null);
    setRoleLoading(false);
    return;
  }

  setRoleLoading(true);

  axiosSecure
    .get(`/users/${user.email}`)
    .then((res) => {
      if (res.data.success) {
        setRole(res.data.user.role);
      }
    })
    .catch((err) => console.log(err))
    .finally(() => setRoleLoading(false));

}, [user, axiosSecure]);

    const authMember={
        loading,
        createUser,
        singInUser,
        singOutUser,
        singInWithGoogle,
        manageProfile,
        user,
   setRole,
         role,          // ✅ added
       roleLoading,   // ✅ added
    }

    return (
        <AuthContext.Provider value={authMember}>
            {children}
        </AuthContext.Provider>
        
    );
};

export default AuthProvider;

 