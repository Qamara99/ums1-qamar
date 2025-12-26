const inputs=document.forms["adduser"];

inputs.addEventListener("submit",async(e)=>{
    e.preventDefault();
   
    const formdata= new FormData(inputs);
  

    const response= await axios.post(`http://ums12.runasp.net/api/users`,formdata) 
    console.log(response);
})