// backend/index.js
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js'
import taskRoutes from './routes/taskRoutes.js';



const app = express();
dotenv.config();

app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true
}));


app.use(express.json());
//app.use(handleError);


// routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes); 


//mongoDB Connection 
const PORT = process.env.PORT || 9001;
const URI = process.env.MONGODB_URI;

try {
    mongoose.connect(URI,{ 
        useNewUrlParser: true,
        useUnifiedTopology:true
        });
        console.log("✅ Connected to MongoDB");
} catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
}

app.listen(PORT, () => {
    console.log(`🚀 server is running on port ${PORT}`);
});
