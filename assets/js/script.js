const getuser=async()=>{

    const response= await axios.get(`http://ums12.runasp.net/api/users`);
    // console.log(response);
    return response.data;
}


const displayuser=async()=>{

    const result=await getuser();
    const users=result.users.map((user)=>{
        return `

        <tr>
        <td>${user.name}</td>
        <td><img src="${user.imageUrl}" width="100px"></td>
        <td>
    <button class ="btn btn-outline-danger" onclick=deleteuser(${user.id})>DELETE</button>
        
    </td>
        </tr>
        


        `
    }).join(' ');

    document.querySelector(".users .row .users-data").innerHTML=users;
}
displayuser();
const deleteuser=async(id)=>{

    const response= await axios.delete(`http://ums12.runasp.net/api/users/${id}`);
    // console.log(response);
    return response.data;
}

