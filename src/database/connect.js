import mongoose from "mongoose";

export const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cursojs01.5l2g4fr.mongodb.net/?appName=cursojs01`,
    );

    console.log("Banco conectado com sucesso");
  } catch (error) {
    console.log(error);
  }
};


