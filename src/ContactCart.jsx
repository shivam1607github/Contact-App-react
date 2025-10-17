import assests from "./assets/blue-circle-with-white-user_78370-4707-removebg-preview.png";
const ContactCart = (props) =>{
 const {  id ,email, name } = props.contact;
  return(
    <div className="item">
                <img className="ui avatar image " src={assests} alt="user"/>
                <div className="content">
                    <div className="header">{name}</div>
                    {email}
                    
                </div>
                <i className="trash alternate outline icon" 
                style={{color:"red", marginTop :"7px"}}
                 onClick={() => props.clickHandler(id)}></i>
            </div>
  );
}

export default ContactCart;