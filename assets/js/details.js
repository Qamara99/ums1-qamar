const getuser=async()=>{

  const param=new URLSearchParams(location.search);
  const userId=param.get('userId');
      const response= await axios.get(`http://ums12.runasp.net/api/users/${userId}`);

  return response.data;
}

const displayUserData=async()=>{
    const response=await getuser();
    document.querySelector(".username").textContent=response.data.name;
    document.querySelector(".age").textContent=response.data.age;
    document.querySelector(".email").textContent=response.data.email;
}
displayUserData();