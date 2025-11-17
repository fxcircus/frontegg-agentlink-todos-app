# AgentLink Demo Script

This script walks through a live demonstration of Frontegg's AgentLink product using this Task Manager demo.

## Pre-Demo Setup (5 minutes)

### 1. Start the Demo Environment
```bash
cd agentlink
npm install
npm start
```

Verify the server is running at `http://localhost:3000`

### 2. Open the Frontend
Navigate to `http://localhost:3000` in your browser

### 3. Configure AgentLink (In Frontegg Portal)
- Upload `task-management-api.json` to AgentLink
- Note the generated MCP server URL
- Configure OAuth settings (if not already done)

### 4. Connect Your AI Agent
- Configure Claude Desktop (or your MCP client) with the AgentLink MCP server
- Verify connection is successful

## Demo Flow (10-15 minutes)

### Part 1: Show the Problem (2 minutes)

**Talking Points:**
- "Traditional way: Customers need to learn your API, write code, handle auth"
- "What if their users could just... talk to your product?"

**Show:**
- Display the current task list in the SPA
- Open the OpenAPI spec briefly: "Here's a standard REST API - nothing special"

### Part 2: The AgentLink Solution (3 minutes)

**Talking Points:**
- "With AgentLink, you upload your API spec..."
- "AgentLink auto-generates MCP tools..."
- "AI agents can now interact with your API using natural language"

**Show:**
- Frontegg AgentLink portal showing the uploaded spec
- The auto-generated tools list
- MCP server endpoint URL

### Part 3: Live Agent Interaction (5 minutes)

**Open Claude Desktop and demonstrate these interactions:**

#### Example 1: Create a Task
```
"Create a new task for preparing the investor presentation.
Make it urgent priority and due in 3 days.
Tag it with 'sales' and 'presentation'."
```

**Expected Result:**
- Claude understands the request
- Calls `createTask` tool via AgentLink
- Task appears in the API
- Refresh the SPA to show the new task

#### Example 2: Query Tasks
```
"Show me all urgent tasks that are not completed yet."
```

**Expected Result:**
- Claude calls `listTasks` with appropriate filters
- Returns filtered results

#### Example 3: Update a Task
```
"Find the task about the Q4 financial report
and mark it as completed."
```

**Expected Result:**
- Claude calls `listTasks` to find the task
- Calls `updateTask` or `completeTask`
- Task status updates
- Refresh SPA to show status change

#### Example 4: Complex Workflow
```
"Create three tasks for our product launch:
1. Update marketing materials (high priority, due next week)
2. Schedule announcement email (medium priority)
3. Prepare press release (urgent, due in 2 days)
Tag all of them with 'product-launch'."
```

**Expected Result:**
- Claude creates three tasks sequentially
- All properly tagged and prioritized
- Refresh SPA to show all three new tasks

### Part 4: Show the Value (3 minutes)

**Switch between views:**
- **SPA**: "Here's what your users see - tasks created by AI agents"
- **AgentLink Analytics** (in Frontegg portal): "Track which tools agents use most"
- **Audit Logs**: "Full audit trail of agent actions"

**Key Points:**
- No code changes to your API
- Works with existing authentication
- Agents follow same permissions as users
- Full observability and control

### Part 5: Security & Governance (2 minutes)

**Talking Points:**
- "But what about security? AgentLink has you covered..."

**Show in Frontegg Portal:**
- **Agent IAM**: Set agent-specific permissions
- **Rate Limiting**: Prevent agent abuse
- **Access Controls**: Grant/revoke agent access per customer
- **Anomaly Detection**: Alert on unusual agent behavior

## Common Questions & Answers

**Q: "Do I need to rewrite my API?"**
A: No! If you have an OpenAPI spec, you're ready. AgentLink wraps your existing API.

**Q: "What about authentication?"**
A: Agents use your existing OAuth flow. They're just another API consumer.

**Q: "Which AI agents does this work with?"**
A: Any that support MCP - Claude Desktop, custom agents, future platforms.

**Q: "How long does setup take?"**
A: Minutes. Upload spec → Auto-generate tools → Connect agents → Done.

**Q: "Can I control what agents can do?"**
A: Yes! Agent IAM lets you set granular permissions different from human users.

**Q: "What if an agent does something wrong?"**
A: Full audit trail, rollback capabilities, and real-time monitoring.

## Demo Variations

### For Technical Audiences
- Show the OpenAPI spec in detail
- Explain MCP architecture
- Demonstrate agent tool calls in Claude Desktop
- Walk through the code in `server.js`

### For Business Audiences
- Focus on the UI and user experience
- Emphasize ROI: "API to agent-ready in minutes"
- Show customer use cases
- Highlight competitive advantage

### For Security-Focused Audiences
- Deep dive into Agent IAM
- Show audit logs and analytics
- Explain OAuth flow
- Demonstrate permission controls

## Post-Demo Actions

### For Prospects
- Provide access to this GitHub repo
- Schedule technical deep-dive
- Offer trial AgentLink account
- Share case studies

### For Customers
- Help upload their API specs
- Configure authentication
- Set up agent permissions
- Train on analytics dashboard

## Tips for a Great Demo

1. **Practice First**: Run through the script 2-3 times
2. **Have Backup Data**: Keep extra example tasks ready
3. **Prepare for Latency**: Agent calls may take 2-5 seconds
4. **Show Don't Tell**: More live interaction, less slides
5. **Have Fallbacks**: Record a video demo in case of connectivity issues
6. **Customize Examples**: Use industry-specific task examples for your audience

## Troubleshooting During Demo

**Agent doesn't respond:**
- Check MCP connection in Claude Desktop settings
- Verify AgentLink server URL is correct
- Check network connectivity

**Tasks don't appear in UI:**
- Click "Refresh Data" button
- Check browser console for errors
- Verify server is still running

**Agent gets wrong results:**
- Could be model hallucination
- Verify task IDs in the database match
- Check agent's interpretation of the request

**Authentication fails:**
- Verify OAuth config in Frontegg
- Check token expiration
- Confirm scopes are correct

---

## Quick Reference: Natural Language Examples

**Creating:**
- "Create a task for [description]"
- "Add a new [priority] priority task about [topic]"
- "Make a task: [title], due [date]"

**Reading:**
- "Show me all [status] tasks"
- "List tasks tagged with [tag]"
- "What tasks are assigned to [user]?"

**Updating:**
- "Mark [task] as [status]"
- "Change the priority of [task] to [priority]"
- "Update [task] to be due [date]"

**Deleting:**
- "Delete the task about [topic]"
- "Remove task [id]"

---

**Good luck with your demo!**

For support: solutions-engineering@frontegg.com
