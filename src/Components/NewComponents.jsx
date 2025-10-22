const Process=(obj)=>{
    return(
        <div className="myForm">
            <div>Contact Form For {obj.name}</div>
            <div>Name:{obj.name}</div>
            <div>Age:{obj.age}</div>
            <div>{obj.mobile&& <p>Mobile:{obj.mobile}</p>}</div>
            <div>interest:</div>
            <div classname="interests">
                <ul>
                   {obj?.interests?.map((interest)=>(
                    <li key="interest">{interest}</li>
                   ))}
                </ul>
            </div>
            <div>Hobbies:</div>
            <div className="hobbies">
                <ul>
                    {obj?.hobbies?.map((hobbie)=>(
                        <li key="hobbie">{hobbie}</li>
                    ))}
                </ul>
            </div>
            <div>Passions:</div>
            <div className="passions">
                <ul>
                    {obj?.passions?.map((passion)=>(
                        <li key="passion">{passion}</li>
                    ))}
                </ul>
            </div>
            
        </div>
    )
}



export default Process