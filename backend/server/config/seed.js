const userModel=require('../api/users/userModel');
const Joi = require('joi');
const bcrypt = require('bcrypt');
const saltRounds=10;
const salt=bcrypt.genSaltSync(saltRounds);

// seeder => first time user bante hain(server)
const data={
    email:'admin@gmail.com',
    password:'Admin@321',
    name:"Admin",
    role:"admin"
}
const createFirstUser=async()=>{
    try{
        //checking admin is present or not
        const user= await  userModel.findOne({email:data.email});
        if(user){
            if(user.role !== data.role){
                user.role = data.role;
                await user.save();
                console.log("Admin role updated successfully");
            } else {
                console.log("Admin already exist");
            }
            
        }else{
            //add new admim
            const userObj= new userModel();
            userObj.email=data.email;
            userObj.name=data.name;
            userObj.role=data.role;
            

            const hash=bcrypt.hashSync(data.password,saltRounds);
            userObj.password=hash;
            // userObj.save().then((info)=>{
            //     console.log("admin created successfully");
                
            // }).catch((error)=>{
            //     console.log('Seeder First user Error: ',error);
                
            // })
            await userObj.save();
console.log("Admin created successfully");
        }

    }catch(error){
        console.log(error);
    }
}
module.exports={
    createFirstUser
}

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQWRtaW4iLCJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSIsImlhdCI6MTc5MTY0NjYwMiwiZXhwIjoxNzkxNjQ3NjAyfQ.jd4KB84_8hSj7-VaoDyf1q9KBiAQLSJQ7Q8Waa40TDc