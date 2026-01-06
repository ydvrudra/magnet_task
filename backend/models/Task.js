//models//Task.js
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true,
        trim: true 
    },
    description: { 
        type: String, 
        trim: true 
    },
    dueDate: { 
        type: Date,
        required: true 
    },
    status: { 
        type: String, 
        enum: ['pending', 'completed', 'in-progress'],
        default: 'pending'
    },
    priority: { 
        type: String, 
        enum: ['high', 'medium', 'low'],
        default: 'medium'
    },
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    assignedTo: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    updatedAt: { 
        type: Date, 
        default: Date.now 
    }
}, {
    timestamps: true 
});

taskSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Task = mongoose.model("Task", taskSchema);

export default Task;