import Task from "../models/Task.js";
import { handleError } from "../middleware/errorHandler.js";

// 1. Create new task with priority
export const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, priority, assignedTo } = req.body;
        const userId = req.user._id; 

        if (!title || !dueDate) {
            return handleError(res, new Error("Title and due date are required"), 400);
        }

        const newTask = new Task({
            title,
            description,
            dueDate: new Date(dueDate),
            priority: priority || 'medium',
            userId,
            assignedTo: assignedTo || userId 
        });

        await newTask.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: newTask
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 2. Get all tasks with pagination
export const getAllTasks = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, priority, userId } = req.query;
        const skip = (page - 1) * limit;

        // Build filter
        const filter = {};
        if (status) filter.status = status;
        if (priority) filter.priority = priority;
        if (userId) filter.userId = userId;

        // Get tasks with pagination
        const tasks = await Task.find(filter)
            .populate('userId', 'name email')
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const totalTasks = await Task.countDocuments(filter);
        const totalPages = Math.ceil(totalTasks / limit);

        res.status(200).json({
            success: true,
            tasks,
            pagination: {
                currentPage: parseInt(page),
                totalPages,
                totalTasks,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 3.  Get single task by ID
export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findById(id)
            .populate('userId', 'name email')
            .populate('assignedTo', 'name email');

        if (!task) {
            return handleError(res, new Error("Task not found"), 404);
        }

        res.status(200).json({
            success: true,
            task
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 4.  Update task details
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, dueDate } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { 
                title, 
                description, 
                dueDate: dueDate ? new Date(dueDate) : undefined,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        ).populate('userId', 'name email').populate('assignedTo', 'name email');

        if (!updatedTask) {
            return handleError(res, new Error("Task not found"), 404);
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task: updatedTask
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 5. Delete task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return handleError(res, new Error("Task not found"), 404);
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 6.  Mark as completed/pending
export const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['pending', 'completed', 'in-progress'].includes(status)) {
            return handleError(res, new Error("Invalid status value"), 400);
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { 
                status,
                updatedAt: Date.now()
            },
            { new: true }
        ).populate('userId', 'name email').populate('assignedTo', 'name email');

        if (!updatedTask) {
            return handleError(res, new Error("Task not found"), 404);
        }

        res.status(200).json({
            success: true,
            message: `Task marked as ${status}`,
            task: updatedTask
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 7.Move tasks between priority lists
export const updateTaskPriority = async (req, res) => {
    try {
        const { id } = req.params;
        const { priority } = req.body;

        if (!['high', 'medium', 'low'].includes(priority)) {
            return handleError(res, new Error("Invalid priority value"), 400);
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { 
                priority,
                updatedAt: Date.now()
            },
            { new: true }
        ).populate('userId', 'name email').populate('assignedTo', 'name email');

        if (!updatedTask) {
            return handleError(res, new Error("Task not found"), 404);
        }

        res.status(200).json({
            success: true,
            message: `Task priority changed to ${priority}`,
            task: updatedTask
        });
    } catch (error) {
        handleError(res, error);
    }
};

// 8. Get tasks assigned to specific user
export const getUserTasks = async (req, res) => {
    try {
        const { userId } = req.params;
        const { page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        const tasks = await Task.find({ assignedTo: userId })
            .populate('userId', 'name email')
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        const totalTasks = await Task.countDocuments({ assignedTo: userId });

        res.status(200).json({
            success: true,
            tasks,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(totalTasks / limit),
                totalTasks
            }
        });
    } catch (error) {
        handleError(res, error);
    }
};