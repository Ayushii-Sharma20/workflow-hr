# HR Workflow Designer

A React + TypeScript + React Flow prototype for designing and testing internal HR workflows such as onboarding, approval, document collection, and automated actions.

This project was built for the Tredence Full Stack Engineering Intern case study: **HR Workflow Designer Module (React + React Flow)**.

## Objective

The application allows an HR admin to:

- drag workflow nodes onto a canvas
- connect nodes to define flow order
- configure each node from a right-side inspector panel
- run a workflow simulation in a sandbox panel
- import/export workflow JSON

## Tech Stack

- React
- TypeScript
- Vite
- React Flow
- Zustand

## Features Implemented

### 1. Workflow Canvas

The canvas supports:

- drag-and-drop node creation from the sidebar
- node movement and snapping to grid
- edge creation between nodes
- node and edge deletion
- zoom controls using React Flow controls

### 2. Supported Node Types

The following workflow nodes are available:

- `Start`
- `Task`
- `Approval`
- `Automated`
- `End`

### 3. Node Configuration Panel

Each selected node opens a configuration form in the inspector panel.

Implemented forms:

- **Start Node**
  - title
  - optional metadata key-value pairs

- **Task Node**
  - title
  - description
  - assignee
  - due date
  - optional custom fields using dynamic key-value pairs

- **Approval Node**
  - title
  - approver role
  - auto-approve threshold

- **Automated Step Node**
  - title
  - action selection from mock automation API
  - dynamic parameters based on selected action

- **End Node**
  - end message
  - summary flag

### 4. Mock API Layer

The project uses a lightweight local mock API approach.

Implemented mock endpoints through utility functions:

- `getAutomations()`
  - returns available automated actions such as:
    - `Send Email`
    - `Generate Document`

- `simulateWorkflowAPI()`
  - accepts workflow graph data
  - returns step-by-step simulated execution output

### 5. Workflow Simulation / Sandbox

The simulation panel supports:

- serializing the current workflow graph
- validating workflow structure before simulation
- sending graph data to the mock simulation API
- displaying step-by-step execution logs

Current validation includes:

- exactly one `Start` node required
- at least one `End` node required
- `Start` cannot have incoming edges
- `Start` must connect to exactly one next node
- `End` cannot have outgoing edges
- intermediate nodes must be connected
- cycle detection from the start path

### 6. Import / Export

Bonus functionality implemented:

- export workflow as JSON
- import workflow from JSON

## Architecture / Folder Structure

The codebase is organized by responsibility:

```text
src/
  api/           mock API and simulation logic
  components/    canvas, sidebar, inspector, simulation panel
  components/forms/  node-specific edit forms
  hooks/         reusable hooks
  nodes/         custom React Flow node renderer
  store/         Zustand workflow state
  types/         shared types
```

## Design Choices

### React Flow for graph editing

React Flow was chosen to handle:

- node rendering
- drag/drop workflow editing
- edge connections
- viewport controls

This keeps the implementation focused on workflow behavior rather than low-level graph rendering.

### Zustand for workflow state

Zustand is used as a lightweight global store for:

- nodes
- edges
- selected node state
- node updates

This makes it easy to keep the canvas and inspector synchronized.

### Reusable form patterns

Dynamic key-value input fields are used for metadata and custom task fields so the forms are easier to extend later.

### Mock-first simulation flow

Instead of backend persistence, the workflow is serialized locally and passed through a mock simulation API. This matches the case-study expectation while keeping the prototype simple and focused.

## Assumptions

- Persistence is not required beyond import/export JSON
- Authentication is out of scope
- Simulation is a mock logical traversal, not a real workflow engine
- Automated actions are mock actions and do not trigger real emails or document generation
- Validation is focused on core structure rules required for the prototype

## How to Run

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Known Limitations

- validation errors are shown through alerts instead of inline visual markers on nodes
- simulation is a simplified graph traversal model
- UI styling is intentionally lightweight and prototype-focused
- there is no backend persistence

## Deliverables Covered

This repository includes:

- React application using Vite
- React Flow canvas with multiple node types
- editable node forms
- mock API integration
- workflow testing / sandbox panel
- import/export JSON support

## Future Improvements

If extended further, the next improvements would be:

- inline validation errors on nodes
- richer simulation timeline UI
- node templates
- undo/redo
- mini-map
- auto-layout
- backend persistence
