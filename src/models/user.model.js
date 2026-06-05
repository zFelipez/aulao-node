import mongoose from "mongoose";


const userSchema = await mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },

  lastName: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
    minLength: 7,
  },
});

//agora se fara o model em si

export const UserModel = mongoose.model("User", userSchema);

 
