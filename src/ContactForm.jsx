function ContactForm({formData,setFormData}){


const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

}



const submitForm=(e)=>{

e.preventDefault();


if(!formData.name ||
!formData.email ||
!formData.message){

alert("⚠ Please fill all fields");
return;

}


if(!formData.email.includes("@")){

alert("⚠ Enter valid email");
return;

}


alert("✅ Message Sent Successfully");

}



return(

<form onSubmit={submitForm}>


<input

name="name"
placeholder="👤 Enter Name"
value={formData.name}
onChange={handleChange}

/>



<input

name="email"
placeholder="📧 Enter Email"
value={formData.email}
onChange={handleChange}

/>



<select

name="category"
value={formData.category}
onChange={handleChange}

>

<option>
Choose Category
</option>

<option>
Support
</option>

<option>
Feedback
</option>

<option>
Enquiry
</option>

</select>



<textarea

name="message"
placeholder="💬 Write Message"
value={formData.message}
onChange={handleChange}

/>



<button>
Send Message 🚀
</button>


</form>

)

}


export default ContactForm;