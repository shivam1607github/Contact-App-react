import { Link } from 'react-router-dom';
import ContactCart from "./ContactCart";

const ContactList = (props) =>{
    console.log(props);
    
    const deleteContactHandler = (id) =>{
        props.getContactId(id);
    }
    
    const renderContactList = props.contacts.map((contact) =>{
        return (
           <ContactCart contact= {contact}  clickHandler= {deleteContactHandler} key={contact.id}/>
        );
    });
    return(
        <div className="main">
            <h2>Contact List.   
                <Link to='/add' >
                <button className="ui button blue right ">Add contact</button></Link>
                </h2>
        <div className="ui celled list">
             {renderContactList}
        </div>
        </div>
        
    );
};

export default ContactList;