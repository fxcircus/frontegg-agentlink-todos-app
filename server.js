require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const ngrok = require('@ngrok/ngrok');

const app = express();
const PORT = process.env.PORT || 3000;

// Store ngrok URL
let ngrokUrl = null;

// Middleware
app.use(cors());
app.use(express.json());
// Handle text/plain content type (some tools send JSON with wrong content-type)
app.use(express.text({ type: 'text/plain' }));
// Parse text/plain as JSON if possible
app.use((req, res, next) => {
    if (req.headers['content-type']?.includes('text/plain') && typeof req.body === 'string') {
        try {
            req.body = JSON.parse(req.body);
            console.log('[MIDDLEWARE] Parsed text/plain as JSON');
        } catch (e) {
            console.log('[MIDDLEWARE] Failed to parse text/plain as JSON:', e.message);
        }
    }
    next();
});
app.use(express.static('.'));

// In-memory storage (for demo purposes)
let tasks = [];
let taskIdCounter = 1;

// Helper function to generate task ID
function generateTaskId() {
    return `task_${taskIdCounter++}`;
}

// Helper function to get current timestamp
function getCurrentTimestamp() {
    return new Date().toISOString();
}

// Initialize with sample data
function initializeSampleData() {
    tasks = [
        {
            id: generateTaskId(),
            title: "Review Q4 financial report",
            description: "Review and analyze the Q4 financial report, focusing on revenue growth and expense management",
            status: "in_progress",
            priority: "high",
            dueDate: "2025-12-31T23:59:59Z",
            assignedTo: "user_abc123",
            tags: ["finance", "q4", "urgent"],
            createdAt: "2025-11-10T09:00:00Z",
            updatedAt: "2025-11-11T10:00:00Z"
        },
        {
            id: generateTaskId(),
            title: "Update product documentation",
            description: "Update the product documentation to reflect new AgentLink features",
            status: "todo",
            priority: "medium",
            dueDate: "2025-11-20T17:00:00Z",
            tags: ["documentation", "agentlink"],
            createdAt: "2025-11-09T14:30:00Z",
            updatedAt: "2025-11-09T14:30:00Z"
        },
        {
            id: generateTaskId(),
            title: "Prepare demo for sales call",
            description: "Create a compelling demo showcasing AgentLink capabilities for the enterprise client meeting",
            status: "todo",
            priority: "urgent",
            dueDate: "2025-11-12T15:00:00Z",
            assignedTo: "user_xyz789",
            tags: ["demo", "sales", "agentlink"],
            createdAt: "2025-11-11T08:00:00Z",
            updatedAt: "2025-11-11T08:00:00Z"
        },
        {
            id: generateTaskId(),
            title: "Fix authentication bug",
            description: "Investigate and fix the OAuth authentication issue reported by customer",
            status: "in_progress",
            priority: "urgent",
            assignedTo: "user_dev456",
            tags: ["bug", "authentication"],
            createdAt: "2025-11-10T16:20:00Z",
            updatedAt: "2025-11-11T09:30:00Z"
        },
        {
            id: generateTaskId(),
            title: "Schedule team standup",
            description: "Organize the weekly team standup meeting for next Monday",
            status: "completed",
            priority: "low",
            tags: ["meeting", "team"],
            createdAt: "2025-11-08T10:00:00Z",
            updatedAt: "2025-11-09T11:00:00Z",
            completedAt: "2025-11-09T11:00:00Z"
        }
    ];
}

// Initialize sample data on startup
initializeSampleData();

// API Routes

// GET /api/tasks - List all tasks
app.get('/api/tasks', (req, res) => {
    const { status, priority, limit } = req.query;
    let filteredTasks = [...tasks];

    // Apply filters
    if (status) {
        filteredTasks = filteredTasks.filter(task => task.status === status);
    }

    if (priority) {
        filteredTasks = filteredTasks.filter(task => task.priority === priority);
    }

    // Apply limit
    const maxLimit = limit ? Math.min(parseInt(limit), 100) : 50;
    filteredTasks = filteredTasks.slice(0, maxLimit);

    res.json({
        tasks: filteredTasks,
        total: filteredTasks.length
    });
});

// POST /api/tasks - Create a new task
app.post('/api/tasks', (req, res) => {
    // Log the incoming request for debugging
    console.log('[CREATE REQUEST] Received payload:', JSON.stringify(req.body, null, 2));
    console.log('[CREATE REQUEST] Content-Type:', req.get('Content-Type'));

    const { title, description, priority, dueDate, assignedTo, tags } = req.body;

    // Validation
    if (!title || typeof title !== 'string' || title.trim() === '') {
        console.log('[CREATE ERROR] Validation failed - title:', title, 'type:', typeof title);
        return res.status(400).json({
            error: 'BAD_REQUEST',
            message: 'Title is required and must be a non-empty string'
        });
    }

    // Create new task
    const newTask = {
        id: generateTaskId(),
        title: title.trim(),
        description: description?.trim() || '',
        status: 'todo',
        priority: priority || 'medium',
        dueDate: dueDate || null,
        assignedTo: assignedTo || null,
        tags: Array.isArray(tags) ? tags : [],
        createdAt: getCurrentTimestamp(),
        updatedAt: getCurrentTimestamp()
    };

    tasks.unshift(newTask); // Add to beginning of array
    console.log(`[CREATE] Task created: ${newTask.id} - "${newTask.title}"`);

    res.status(201).json(newTask);
});

// GET /api/tasks/:taskId - Get task details
app.get('/api/tasks/:taskId', (req, res) => {
    const { taskId } = req.params;
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            error: 'NOT_FOUND',
            message: `Task with ID ${taskId} not found`
        });
    }

    res.json(task);
});

// PATCH /api/tasks/:taskId - Update a task
app.patch('/api/tasks/:taskId', (req, res) => {
    const { taskId } = req.params;
    const updates = req.body;

    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({
            error: 'NOT_FOUND',
            message: `Task with ID ${taskId} not found`
        });
    }

    // Apply updates
    const task = tasks[taskIndex];
    const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate', 'assignedTo', 'tags'];

    allowedFields.forEach(field => {
        if (updates[field] !== undefined) {
            task[field] = updates[field];
        }
    });

    task.updatedAt = getCurrentTimestamp();

    // If status changed to completed, set completedAt
    if (updates.status === 'completed' && !task.completedAt) {
        task.completedAt = getCurrentTimestamp();
    }

    console.log(`[UPDATE] Task updated: ${task.id} - "${task.title}"`);

    res.json(task);
});

// DELETE /api/tasks/:taskId - Delete a task
app.delete('/api/tasks/:taskId', (req, res) => {
    const { taskId } = req.params;
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({
            error: 'NOT_FOUND',
            message: `Task with ID ${taskId} not found`
        });
    }

    const deletedTask = tasks[taskIndex];
    tasks.splice(taskIndex, 1);

    console.log(`[DELETE] Task deleted: ${taskId} - "${deletedTask.title}"`);

    res.status(204).send();
});

// POST /api/tasks/:taskId/complete - Mark task as complete
app.post('/api/tasks/:taskId/complete', (req, res) => {
    const { taskId } = req.params;
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            error: 'NOT_FOUND',
            message: `Task with ID ${taskId} not found`
        });
    }

    task.status = 'completed';
    task.completedAt = getCurrentTimestamp();
    task.updatedAt = getCurrentTimestamp();

    console.log(`[COMPLETE] Task completed: ${task.id} - "${task.title}"`);

    res.json(task);
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: getCurrentTimestamp(),
        tasksCount: tasks.length
    });
});

// Ngrok URL endpoint
app.get('/api/ngrok-url', (req, res) => {
    res.json({
        url: ngrokUrl,
        apiUrl: ngrokUrl ? `${ngrokUrl}/api` : null
    });
});

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, async () => {
    console.log('='.repeat(60));
    console.log('AgentLink Task Manager Demo Server');
    console.log('='.repeat(60));
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api`);
    console.log(`Frontend: http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log('='.repeat(60));
    console.log(`Initial tasks loaded: ${tasks.length}`);
    console.log('Ready to accept requests from AI agents via AgentLink!');
    console.log('='.repeat(60));

    // Start ngrok tunnel
    try {
        console.log('\nStarting ngrok tunnel...');
        const authtoken = process.env.NGROK_AUTHTOKEN;

        if (!authtoken) {
            throw new Error('NGROK_AUTHTOKEN not found in environment');
        }

        const listener = await ngrok.forward({
            addr: PORT,
            authtoken: authtoken
        });
        ngrokUrl = listener.url();
        console.log('='.repeat(60));
        console.log('NGROK TUNNEL ACTIVE');
        console.log('='.repeat(60));
        console.log(`Public URL: ${ngrokUrl}`);
        console.log(`Public API: ${ngrokUrl}/api`);
        console.log('='.repeat(60));
        console.log('Use this URL for Frontegg API base URL configuration!');
        console.log('='.repeat(60));
    } catch (error) {
        console.error('Failed to start ngrok tunnel:', error.message);
        console.log('\nTo use ngrok, you need to:');
        console.log('1. Sign up at: https://dashboard.ngrok.com/signup');
        console.log('2. Get your authtoken from: https://dashboard.ngrok.com/get-started/your-authtoken');
        console.log('3. Add NGROK_AUTHTOKEN=your_token to the .env file');
        console.log('   Or run: npx ngrok config add-authtoken your_token_here');
        console.log('\nServer is still running locally without ngrok.');
    }
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down gracefully...');
    process.exit(0);
});
