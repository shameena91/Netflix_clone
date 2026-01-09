
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword,getAuth,
  signInWithEmailAndPassword,signOut
} from "firebase/auth"
import {addDoc,collection,getFirestore} from "firebase/firestore"
import { toast } from "react-toastify";



const firebaseConfig = {
  apiKey: "AIzaSyA9wVWtMc5fXpFxPk63oF0qIuAczTCPC-8",
  authDomain: "netflic-clone-e6373.firebaseapp.com",
  projectId: "netflic-clone-e6373",
  storageBucket: "netflic-clone-e6373.firebasestorage.app",
  messagingSenderId: "679827585238",
  appId: "1:679827585238:web:67a15d8f8819ea966d7177",
  measurementId: "G-5WLETC8N94"
};


const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

const auth=getAuth(app)

const db=getFirestore(app)

const signUp=async(name,email,password)=>{
    try {
    const res=await createUserWithEmailAndPassword(auth,email,password)
   const user=res.user;
   console.log(user)
   await addDoc(collection(db,'users'),{
    uid:user.uid,
    name,
    authProvider:"local"
    ,email,
   })
    } catch (error) {
       console.log(error) 
       toast.error(error.code.split('/')[1].split('-').join(" "))
    }

}

const login=async(email,password)=>{
try {
  await signInWithEmailAndPassword(auth,email,password)
} catch (error) {
    console.log(error)
  toast.error(error.code.split('/')[1].split('-').join(" "))
}
}

const logOut=async()=>{
  signOut(auth);
}

export {auth,db,login,signUp,logOut}