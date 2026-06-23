export const validation = (obj)=>{

    let errorObj = {};
    if(!obj.fname.trim()){
        errorObj.fname = "Fname is required.";
    }

    if(!obj.lname.trim()){
        errorObj.lname = "Lname is required.";
    }

    if (!obj.role.trim()) {
        errorObj.role = "Role is required."
    }

    if(!obj.email.trim()){
        errorObj.email = "Email is required.";
    }

    if(!obj.pass.trim()){
        errorObj.pass = "Password is required.";
    }

    if(!obj.cpass.trim()){
        errorObj.cpass = "Confirm Password is required.";
    }else if(obj.pass != obj.cpass){
        errorObj.cpass = "Password and Confirm Password not same."
    }

    return errorObj;

}