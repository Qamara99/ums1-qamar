const inputs=document.forms["adduser"];
inputs.image.addEventListener("change",()=>{
    const file=inputs.image.files[0];
    const reader=new FileReader();
    reader.readAsDataURL(file);
    reader.onload=function(e){
        document.querySelector(".preview").setAttribute("src",e.target.result);
    }
});
inputs.addEventListener("submit",async(e)=>{
    e.preventDefault();
   
    const formdata= new FormData(inputs);
  

    const response= await axios.post(`http://ums12.runasp.net/api/users`,formdata);
    if(response.status==200) 
        location.href='./index.html';
    console.log(response);
})