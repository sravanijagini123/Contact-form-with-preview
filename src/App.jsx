import {useState} from "react";
import ContactForm from "./ContactForm";
import Preview from "./Preview";
import "./App.css";


function App(){


const [formData,setFormData]=useState({

name:"",
email:"",
category:"",
message:""

});


return(

<div className="container">

<h1>✨ Contact Us</h1>

<p className="card-title">
Fill the form and see live preview
</p>


<ContactForm

formData={formData}
setFormData={setFormData}

/>


<Preview formData={formData}/>


</div>

)


}


export default App;
