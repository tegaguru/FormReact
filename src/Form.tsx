import * as React from 'react'
import { useState } from 'react';
function Form (){

    const [formData, setFormData] = React.useState({
        email: "",
        password: ""
    })

    const [users, setUsers] = useState([]);
    const handleChange = (event:MouseEvent) => {
        //console.log(event.target);
        const {name, value} = event.target;
        setFormData(prevData=>({...prevData, [name]: value}))         
    }
    const handleSubmit = (e) =>{
        e.preventDefault();
        setUsers([...users, formData]);
        setFormData({
            email: "",
            password: ""
        })
        console.log(formData.email,formData.password);
        
    }
    
    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    Name: <input type="email" name="email" id="emails" value={formData.email} onChange={handleChange} />
                    Password: <input type="password" name="password" id="password" value={formData.password} onChange={handleChange}/>
                    <button type="submit" >Submit</button>
                </form>

                <div className="list-of-users">
                    {users.map((user,index)=>(<div key={index}>{user.email}|{user.password}</div>))}
                        ;
                </div>
                    
            </div>
            
        </>
    )
}

export default Form;