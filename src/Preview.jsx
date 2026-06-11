function Preview({formData}){


return(

<div className="preview">


<h2>🌟 Live Preview</h2>


<p>
<strong>Name:</strong> {formData.name || "Your Name"}
</p>


<p>
<strong>Email:</strong> {formData.email || "example@mail.com"}
</p>


<p>
<strong>Category:</strong> {formData.category || "Not selected"}
</p>


<p>
<strong>Message:</strong> {formData.message || "Your message appears here"}
</p>



</div>


)

}


export default Preview;