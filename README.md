# AgentLink Task Manager Demo

A simple demonstration of Frontegg's [AgentLink](https://frontegg.com/blog/introducing-agentlink) product - showing how AI agents can interact with SaaS APIs through the Model Context Protocol (MCP).

## What This Demo Shows

This demo showcases the AgentLink value proposition:
1. **Upload your API spec** - The `task-management-api.json` file represents a basic task management API for demonstration purposes
2. **AgentLink auto-generates tools** - AI agents can understand and call your API endpoints
3. **Agents interact naturally** - Users can say "Create a task for the Q4 review" instead of making manual API calls
4. **See results in real-time** - The SPA shows tasks created/updated by AI agents

### Key Benefits:
- **Fast Time to Value**: API to agent-ready in minutes
- **No Vendor Lock-in**: Standard OpenAPI spec, standard OAuth
- **Security Built-in**: Existing access controls apply to agents
- **Agent IAM**: Can extend with agent-specific permissions via AgentLink
- **Analytics**: Track how agents use your API (via AgentLink dashboard)

![Task Manager UI](screenshots/ui_init.png)
*The web interface showing initial tasks and the public ngrok URL for Frontegg configuration*

## Project Structure

```
agentlink/
├── task-management-api.json    # OpenAPI spec to upload to Frontegg AgentLink
├── index.html                  # Simple SPA frontend
├── server.js                   # Basic Express API server
├── package.json                # Node.js dependencies
├── screenshots/                # Demo screenshots for documentation
├── .env.example                # Environment variable template
└── README.md                   # This file
```

## Quick Start

### 1. Create Frontegg Account & Upload API Spec (Prerequisite)

**Skip this step if you already have a Frontegg account configured with AgentLink.**

1. Navigate to [portal.frontegg.com](https://portal.frontegg.com)
2. Select your preferred deployment region from the region selector
3. On the onboarding screen, select **"Make your applications agent-ready"**

![Account Type Selection](screenshots/account_type_selection.png)
*Select "Make your applications agent-ready" to enable AgentLink features*

4. Follow the onboarding instructions to upload the `task-management-api.json` file
   - This OpenAPI spec defines a basic task management API for demonstration purposes
   - AgentLink will auto-generate MCP tools based on your API endpoints
5. Copy the **MCP Gateway URL** provided by Frontegg (e.g., `https://your-gateway.mcp-gw.us.frontegg.com`)
6. **Note:** You can update your API spec later from the **Tools** tab in your Frontegg portal

![Update API Spec](screenshots/update_api_spec.png)
*You can modify or update your API spec anytime from the Tools tab*

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure ngrok (Required for Remote Access)

The server uses ngrok to create a public URL for demo purposes.

**Option 1: Using .env file (Recommended)**
```bash
cp .env.example .env
# Edit .env and add your ngrok token
```

**Option 2: System-wide configuration**
```bash
ngrok config add-authtoken YOUR_NGROK_TOKEN
```

Get your free token at: https://dashboard.ngrok.com/get-started/your-authtoken

### 4. Start the API Server

```bash
npm start
```

The server will start on `http://localhost:3000` and display a public ngrok URL for external access.

> **⚠️ IMPORTANT: ngrok URL Changes on Restart**
> The ngrok URL changes **every time you restart the server** (on the free tier).
> After each restart, you MUST update the API base URL in Frontegg:
> **Frontegg Portal → Configuration → Your API base URL**
> Copy the new `https://XXXXXXXX.ngrok-free.app/api` URL from the console.

![Frontegg Configuration](screenshots/frontegg_configuration.png)
*Update your API base URL in Frontegg after each server restart*

### 5. Open the Frontend

Open your browser to `http://localhost:3000` to see the task management interface.

### 6. Connect Your AI Agent to Frontegg MCP Gateway

These instructions work for Claude Desktop, Claude Code, OpenAI ChatGPT, Google Gemini, and other AI agents that support MCP.

**For Claude Desktop/Claude Code:**
1. Open **Claude Desktop** or **Claude Code**
2. Click on your **name** in the **bottom left corner** of the UI
3. Click on **Connectors**
4. Click **Add Custom Connector**
5. Paste the **MCP Gateway URL** from Frontegg
6. Click **Continue**
7. Click **Connect**
8. You will be redirected to authenticate with Frontegg
9. After authentication, you should see a confirmation that you're connected
10. The agent will now have access to tools like `createTask`, `listTasks`, `updateTask`, etc.

**For other AI agents:** Refer to your AI agent's documentation for connecting to MCP servers.

## How to Demo AgentLink

### Step 1: Show the Current State
Open the SPA at `http://localhost:3000` and show the existing tasks.

### Step 2: Connect an AI Agent (via AgentLink)
Once you've uploaded the API spec to Frontegg AgentLink:
- Follow the instructions in [Step 6](#6-connect-your-ai-agent-to-frontegg-mcp-gateway) above to connect your AI agent (Claude Desktop, ChatGPT, Gemini, etc.) to your Frontegg MCP Gateway
- The agent will have access to tools like `createTask`, `listTasks`, `updateTask`, etc.

### Step 3: Use Natural Language
In your AI agent (Claude Desktop, ChatGPT, etc.), you can say things like:

```
"Create a new task for preparing the investor pitch deck,
make it high priority and due next Friday"
```

Claude will:
1. Understand the request
2. Call the `POST /api/tasks` endpoint via AgentLink
3. Create the task with appropriate parameters

### Step 4: Show the Results
Refresh the SPA to see the newly created task appear in the list!

## API Endpoints

The demo API implements these endpoints (defined in the OpenAPI spec):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks (with optional filters) |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:taskId` | Get task details |
| PATCH | `/api/tasks/:taskId` | Update a task |
| DELETE | `/api/tasks/:taskId` | Delete a task |
| POST | `/api/tasks/:taskId/complete` | Mark task as complete |

## Example Agent Interactions

### Quick Start - Test These Prompts

Once connected, try these prompts in your AI agent (Claude Desktop, ChatGPT, Gemini, etc.) to test the integration:

**1. List all tasks:**
```
Show me all the tasks in the system
```

![Claude listing tasks](screenshots/claude_list_tool.png)
*Claude Desktop using the ListTasks tool to retrieve all tasks from the system*

**2. Create a new task:**
```
Create a new task called "Test AgentLink Integration" with high priority,
due tomorrow, and tag it with "demo" and "agentlink"
```

![Claude creating a task](screenshots/claude_new_task_tool.png)
*Claude Desktop using the CreateTask tool to add a new task*

![New task in UI](screenshots/ui_new_task.png)
*The new task appears in the web interface immediately after creation*

**3. Filter tasks:**
```
Show me all urgent priority tasks
```

**4. Complete a task:**
```
Find the task about "Test AgentLink Integration" and mark it as completed
```

**5. Create multiple tasks at once:**
```
I need to prepare for a product demo. Create three tasks:
1. "Review demo script" - high priority, due in 2 days
2. "Test all features" - urgent priority, due tomorrow
3. "Prepare slides" - medium priority, due in 3 days
Tag all of them with "product-demo"
```

### More Example Interactions

**Creating Tasks:**
- "Create a task to review the security audit findings, make it urgent"
- "Add a new task: Schedule Q1 planning meeting"
- "Create a task for the investor pitch deck, high priority, due next Friday"

**Updating Tasks:**
- "Mark the Q4 financial report task as completed"
- "Change the priority of the authentication bug task to urgent"
- "Update the documentation task to be due next week"

**Querying Tasks:**
- "Show me all high priority tasks"
- "List all tasks that are in progress"
- "What tasks are due this week?"
- "Show me all completed tasks"

**Managing Tasks:**
- "Delete the task about scheduling the standup"
- "Assign the documentation task to user_abc123"

## Key Features Demonstrated

### 1. No Code Changes Required
The API server (`server.js`) is a standard REST API. No special agent-specific code needed.

### 2. Schema-Driven
The OpenAPI spec (`task-management-api.json`) is the source of truth. AgentLink uses it to generate agent tools.

### 3. Real-Time Updates
The SPA polls the API every 5 seconds, so you can see agent-created tasks appear automatically.

### 4. Standard Authentication
The API spec includes OAuth 2.0 security definitions. Agents authenticate like any other API consumer.

## Customization

### Update the API Spec
Edit `task-management-api.json` to add new endpoints or modify existing ones. Then re-upload to AgentLink.

### Add More Endpoints
Extend `server.js` with additional endpoints (e.g., `/api/projects`, `/api/teams`).

### Modify the UI
Edit `index.html` to change how tasks are displayed or add new features.

## Technical Details

### Stack
- **Backend**: Node.js + Express
- **Frontend**: Vanilla JavaScript (no frameworks)
- **Storage**: In-memory (resets on server restart)
- **API Spec**: OpenAPI 3.0.3

## Troubleshooting

**After restarting the server, agents can't create/update tasks?**
- **This is the most common issue!** The ngrok URL changes every time you restart the server (on free tier)
- Go to **Frontegg Portal → Configuration → Your API base URL**
- Update it with the new ngrok URL shown in your console (e.g., `https://XXXXXXXX.ngrok-free.app/api`)
- Save the changes in Frontegg
- Try the agent request again

**Tasks not loading?**
- Make sure the server is running on port 3000
- Check the browser console for errors

**Agent can't connect?**
- Verify you've uploaded the API spec to Frontegg AgentLink
- Check that your AgentLink MCP server URL is correct
- Ensure OAuth authentication is properly configured

**Agent can read but not create/update tasks? (Content-Type issue)**
- Frontegg may be sending requests with `Content-Type: text/plain` instead of `application/json`
- The server includes middleware to handle this automatically (see `server.js` lines 15-28)
- If you still see "Title is required" errors, check server logs for `[CREATE REQUEST]` to see what's being received

**Need to reset data?**
- Restart the server (`Ctrl+C` then `npm start`)
- Sample tasks will be reloaded

## Next Steps for Your Demo

1. **Upload the spec** to your Frontegg AgentLink portal
2. **Configure authentication** (OAuth settings in Frontegg)
3. **Connect your AI agent** (Claude Desktop, ChatGPT, Gemini, or another MCP-compatible client)
4. **Test natural language requests** and watch tasks appear
5. **Show prospects** how easy it is to make APIs agent-accessible

