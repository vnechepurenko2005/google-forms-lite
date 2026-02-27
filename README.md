# Google Forms Lite Clone

A simplified clone of Google Forms built as a monorepo. This application provides core functionality for creating customized forms, filling them out, and viewing submitted responses.

This project was created as a Trainee Front-End Developer Test Task.

## 💻 Technologies Used

**Front-End ('/client'):**
* React 18 (via Vite)
* TypeScript
* Redux Toolkit (RTK) & RTK Query
* React Router v6
* GraphQL Code Generator (for automatic types and React hooks generation)

**Back-End ('/server'):**
* Node.js
* Apollo Server (GraphQL API)
* TypeScript
* In-memory data store (Arrays)

**Architecture:**
* `npm workspace` for monorepo management
* `concurrently` for running client and server simultaneously

## ✨ Features

* **Form Builder**: Create new form with a title, description, and dynamic questions.
* **Question Types**: Add Text, Multiple Choice, Checkboxes, or Date questions. Options can be added/removed dynamically.
* **Form Filler**: View a specific form and submit answers.
* **Responses View**: Browse all submitted answers for a given form.
* **Code Generation**: RTK Query hooks and TypeScript interfaces are automatically generated directly from the GraphQL schema, providing a 100% type-safe environment without manual typing.
* **Validation**: Implemented client-side business-logic validation to prevent saving empty forms/questions or submitting incomplete answers.

## 📁 Project Structure

\`\`\`text
google-forms-lite/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── app/            # Redux store and generated API hooks
│   │   ├── graphql/        # Raw .graphql query and mutation files
│   │   ├── hooks/          # Separated business logic (useFormBuilder, etc.)
│   │   └── pages/          # UI Components
│   └── codegen.ts          # GraphQL Codegen configuration
├── server/                 # Node.js GraphQL API
│   ├── index.ts            # Apollo Server setup and schema/resolvers
│   └── package.json
└── package.json            # Root configuration for npm workspaces
\`\`\`

## 🛠️ Getting Started

### Prerequisites
* **Node.js**: v18 or higher recommended.
* **npm**: v7 or higher (required for workspace support).

### 1. Installation

Clone the repository and install dependencies for the entire monorepo from the root folder:

\`\`\`bash
npm install
\`\`\`

### 2. Running Locally

You can start both the React client and the Apollo GraphQL server concurrently with a single command from the root directory:

\`\`\`bash
npm run dev
\`\`\`

* **Front-End Client**: [http://localhost:5173](http://localhost:5173)
* **GraphQL Playground**: [http://localhost:4000](http://localhost:4000)

### 3. Generating GraphQL Hooks (Optional)

If you modify the GraphQL schema in `server/index.ts` or add new queries in `client/src/graphql/*.graphql`, make sure the server is running (`npm run dev`), open a new terminal, and run:

\`\`\`bash
npm run generate --workspace=client
\`\`\`

This will update the `generatedApi.ts` file with the latest types and hooks.

## 👤 Author
**Vladyslav Nechepurenko**