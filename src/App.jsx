//import { Router } from 'express';
import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';
import AddContact from './AddContact';
import './App.css';
import ContactList from './ContactList';
import Header from "./Header1";

function App() {
  const LOCAL_STORAGE_KEY = "contacts";                 //by this the contact will be stored in local storage of the browser we can see by the inspect option 
  const [contacts , setContacts ] = useState([]);       //state is used to store the data in the array
  //const navigate = useNavigate();
  const addContactHandler = (contact) =>{
    console.log(contact);
    setContacts([...contacts, {id : uuidv4(),...contact}]) //...contacts is used to copy the previous data and id is used to give the unique id to each contact
   //  navigate('/'); // Add this line to go back to home
  };

  const removeContactHandler = (id) =>{           // to remove the contact from the list
    const newContactList = contacts.filter((contact)=>{
      return contact.id !== id;
    })
    setContacts(newContactList);
  }      

//  useEffect(() =>{                                                       // by this the data will be retrieved from the local storage of the browser 
//    const retrieveContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY, ));
//  if(retrieveContacts) setContacts(retrieveContacts);
//  },[])
//
//
// useEffect(() =>{                                                       //well this is use when the page refresh or load then it won't loses the data
//   localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
//  },[contacts])

    return (
    
    <div className='ui container' style={{ backgroundColor: "lightorange"  }}>
     <Router>
      <Header/>
    
          <Routes>
             <Route path="/" exact 
             Component={() => (
              <ContactList contacts={contacts} getContactId = { removeContactHandler}/>) } />
           <Route path="/add" Component={()=> (
            <AddContact  addContactHandler = { addContactHandler }/>
            )} />
          
          
          </Routes>
     
     
     {/**
      * <AddContact  addContactHandler = { addContactHandler }/>
       <ContactList contacts={contacts} getContactId = { removeContactHandler}/>
     */}
     </Router>
     
     
      
    </div>
  );   
}

export default App;

