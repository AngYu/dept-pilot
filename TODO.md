# dept-pilot TODO

## Phase 1: Core Backend (CRUD + DB)
- [ ] Install dependencies, verify server starts
- [ ] Run `drizzle-kit generate` to create migrations
- [ ] Run migrations against PostgreSQL
- [ ] Implement CRUD for organizations
- [ ] Implement CRUD for departments (nested tree)
- [ ] Implement CRUD for members (with role assignment)
- [ ] Implement CRUD for products
- [ ] Implement CRUD for releases
- [ ] Implement CRUD for features
- [ ] Implement CRUD for tasks (with status transitions)
- [ ] Implement task dependencies (create, resolve, check blocked)
- [ ] Implement activity log (auto-log on mutations)

## Phase 2: PM Agent (Core Feature)
- [ ] Integrate Anthropic Claude API in `pm-agent.ts`
- [ ] Design PM system prompt (role, capabilities, output format)
- [ ] PM can create products/features/tasks from natural language
- [ ] PM can set deadlines and auto-schedule (reverse from deadline)
- [ ] PM can assign tasks to members by role
- [ ] PM can set task dependencies automatically
- [ ] PM chat API: `/api/pm/chat` with conversation history
- [ ] Store conversations in `pm_conversations` table
- [ ] PM tool-use: call internal APIs to create/update entities

## Phase 3: Scheduler & Alerts
- [ ] Implement `scheduler.ts` with node-cron (daily check)
- [ ] Detect tasks behind schedule (estimated_end passed, not done)
- [ ] Detect tasks blocked too long (> N days)
- [ ] Detect deadline risks (not enough time for dependency chain)
- [ ] Write alerts to `schedule_alerts` table
- [ ] Alerts API: list, resolve

## Phase 4: UI — Dashboard & Chat
- [ ] Dashboard: fetch real data from API, show KPIs
- [ ] Dashboard: recent activity feed
- [ ] Dashboard: blocked tasks warning
- [ ] PM Chat: connect to `/api/pm/chat` API
- [ ] PM Chat: streaming response display
- [ ] PM Chat: show created entities inline (task cards, etc.)
- [ ] PM Chat: conversation history (list + select)

## Phase 5: UI — Task & Product Management
- [ ] Products page: list, create, edit, delete
- [ ] Product detail: features list, release timeline
- [ ] Task Board: fetch tasks, render in Kanban columns
- [ ] Task Board: drag-and-drop status change
- [ ] Task detail: edit, assignee, dependencies, comments
- [ ] Dependency graph visualization (DAG)
- [ ] Gantt chart / Roadmap view

## Phase 6: UI — Members & Departments
- [ ] Members page: list, create, edit, assign to department
- [ ] Department tree view
- [ ] Org chart visualization

## Phase 7: Datasets
- [ ] Datasets CRUD API
- [ ] Dataset items management
- [ ] Resource requests (request dataset for a task)
- [ ] Datasets UI page

## Phase 8: Polish
- [ ] Authentication (login/signup)
- [ ] Multi-org support
- [ ] Error handling & validation (Zod on all routes)
- [ ] Responsive UI / mobile support
- [ ] Dark mode
- [ ] Deployment (Docker / Vercel)
