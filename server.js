const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files from current directory
app.use(express.static(path.join(__dirname)));

// Mock AI Logic relocated to Backend
function generateAIResponse(inputText) {
    const query = inputText.toLowerCase();

    if (query.includes('data sci')) {
        return `
### EXECUTIVE SUMMARY
You have requested a roadmap for becoming a <span class="tech-term">Data Scientist</span>. This is a highly analytical role requiring deep mathematical intuition, advanced programming skills, and strong business acumen. Your current profile indicates significant gaps in theoretical foundations and advanced analytics.

### TECHNICAL GAPS IDENTIFIED
* **Mathematics & Statistics:** Missing extensive knowledge in <span class="tech-term">Statistical Modeling</span>, <span class="tech-term">Bayesian Inference</span>, and <span class="tech-term">Hypothesis Testing</span>.
* **Data Wrangling:** Need stronger <span class="tech-term">Python Pandas</span>, <span class="tech-term">NumPy</span>, and <span class="tech-term">Advanced SQL</span> experience for ETL processes.
* **Machine Learning:** Portfolio lacks complex <span class="tech-term">Machine Learning</span> models (e.g., Random Forests, Gradient Boosting) applied to complex datasets.
* **Visualization:** Deficient in communicating insights through <span class="tech-term">Data Storytelling</span>.

### DETAILED ACTION ROADMAP

**PHASE 1: Foundation (Months 1-2)**
* Master core <span class="tech-term">Linear Algebra</span> and <span class="tech-term">Calculus</span>.
* Deep dive into <span class="tech-term">Probability Distributions</span> and <span class="tech-term">A/B Testing</span>.
* *Action Item:* Complete a rigorous course on statistical learning.

**PHASE 2: Core Skills (Months 3-4)**
* Master <span class="tech-term">Python</span> and its data ecosystem (<span class="tech-term">Scikit-learn</span>, <span class="tech-term">Matplotlib</span>, <span class="tech-term">Seaborn</span>).
* Write complex <span class="tech-term">SQL Queries</span> (Window functions, CTEs).
* Build advanced <span class="tech-term">Data Visualization</span> dashboards using <span class="tech-term">Tableau</span> or <span class="tech-term">PowerBI</span>.

**PHASE 3: Advanced ML & Portfolio (Months 5-6)**
* Complete end-to-end <span class="tech-term">Predictive Modeling</span> projects.
* Study <span class="tech-term">Natural Language Processing (NLP)</span> or <span class="tech-term">Computer Vision</span> fundamentals.
* Participate in <span class="tech-term">Kaggle Competitions</span> to prove your skills against real-world data.

\`\`\`mermaid
graph TD
    A[Current State] --> B(Phase 1: Math & Stats)
    A --> C(Phase 1: Python/SQL Core)
    B --> D[Phase 2: Data Visualization & EDA]
    C --> D
    D --> E(Phase 3: Machine Learning Algorithms)
    E --> F[Phase 3: Real-world Kaggle Projects]
    F --> G((Ready to interview for Data Scientist))
    
    style A fill:#ff9999,stroke:#333,stroke-width:2px
    style G fill:#99ff99,stroke:#333,stroke-width:4px
\`\`\`
`;
    } else if (query.includes('ml engineer') || query.includes('machine learning')) {
        return `
### EXECUTIVE SUMMARY
You have requested a roadmap for becoming a <span class="tech-term">Machine Learning Engineer</span>. This role bridges the gap between Data Science and Software Engineering. It requires writing production-grade code, scaling infrastructure, and deploying heavy computational models.

### TECHNICAL GAPS IDENTIFIED
* **Software Engineering:** Missing comprehensive knowledge in <span class="tech-term">System Design</span>, <span class="tech-term">Data Structures</span>, and <span class="tech-term">Algorithms</span>.
* **MLOps:** Severely lacking in <span class="tech-term">Model Deployment</span>, model monitoring, and <span class="tech-term">CI/CD pipelines</span> for ML.
* **Infrastructure:** Need stronger skills in containerization like <span class="tech-term">Docker</span> and orchestration using <span class="tech-term">Kubernetes</span>.
* **Frameworks:** Portfolio lacks experience with distributed deep learning frameworks like <span class="tech-term">PyTorch</span>, <span class="tech-term">TensorFlow</span>, or <span class="tech-term">JAX</span>.

### DETAILED ACTION ROADMAP

**PHASE 1: Software Engineering Core (Months 1-2)**
* Master clean, object-oriented programming in <span class="tech-term">Python</span> or <span class="tech-term">C++</span>.
* Learn to build robust APIs using <span class="tech-term">FastAPI</span> or <span class="tech-term">Flask</span>.
* *Action Item:* Read "Designing Data-Intensive Applications".

**PHASE 2: Deep Learning & Frameworks (Months 3-4)**
* Master deep learning architectures, focusing on <span class="tech-term">Transformers</span> and advanced <span class="tech-term">Neural Networks</span>.
* Implement custom training loops in <span class="tech-term">PyTorch</span>.
* Optimize model latency with tools like <span class="tech-term">ONNX</span> or <span class="tech-term">TensorRT</span>.

**PHASE 3: MLOps & Production (Months 5-6)**
* Learn to package models using <span class="tech-term">Docker</span> containers.
* Study <span class="tech-term">Cloud Platforms</span> architecture (<span class="tech-term">AWS SageMaker</span>, <span class="tech-term">GCP Vertex AI</span>, or <span class="tech-term">Azure ML</span>).
* Implement automated model retraining pipelines using <span class="tech-term">Airflow</span> or <span class="tech-term">Kubeflow</span>.

\`\`\`mermaid
graph TD
    A[Current Profile] --> B(Phase 1: Advanced Software Engineering)
    A --> C(Phase 1: API Development)
    B --> D[Phase 2: Deep Learning Mechanics & PyTorch]
    C --> D
    D --> E(Phase 3: Docker & Kubernetes)
    E --> F[Phase 3: Cloud MLOps Architecture]
    F --> G((Ready to interview for ML Engineer))

    style A fill:#ff9999,stroke:#333,stroke-width:2px
    style G fill:#99ff99,stroke:#333,stroke-width:4px
\`\`\`
`;
    } else {
        return `
### EXECUTIVE SUMMARY
Your request is too broad. To provide a high-fidelity roadmap, I require a specific target role (e.g., Frontend Developer, Backend Engineer, UX Designer, etc.). However, I have formulated a generalized baseline architecture for a successful technical transition.

### TECHNICAL GAPS IDENTIFIED
* **Clarity:** Need a clearer focus—you must specify a <span class="tech-term">target technical role</span> to optimize your learning path.
* **Fundamentals:** Missing foundational <span class="tech-term">Computer Science Fundamentals</span>, <span class="tech-term">Data Structures</span> and <span class="tech-term">Algorithms</span>.
* **Version Control:** You must master <span class="tech-term">Git</span> and collaborative workflows (e.g., GitHub PRs, Agile).
* **Architecture:** Portfolio lacks a cohesive <span class="tech-term">System Architecture</span> design highlighting end-to-end understanding.

### DETAILED ACTION ROADMAP

**PHASE 1: Discovery & Basics (Weeks 1-4)**
* Identify your specific <span class="tech-term">career path</span> by researching industry demands.
* Master core <span class="tech-term">Programming Fundamentals</span> in a typed language (e.g., <span class="tech-term">Java</span>, <span class="tech-term">TypeScript</span>) or <span class="tech-term">Python</span>.
* Complete basic LeetCode patterns to build algorithmic thinking.

**PHASE 2: Project Building (Weeks 5-10)**
* Design and build a full-stack or <span class="tech-term">specialized portfolio project</span> from scratch.
* Include a database (<span class="tech-term">PostgreSQL</span> or <span class="tech-term">MongoDB</span>) and RESTful APIs.
* Deploy your project live using <span class="tech-term">Vercel</span>, <span class="tech-term">Heroku</span>, or <span class="tech-term">AWS</span>.

**PHASE 3: Optimization to Professional (Weeks 11-14)**
* Refactor your code for performance and readability.
* Add comprehensive <span class="tech-term">Unit and Integration Tests</span>.
* Prepare a polished resume and begin mock technical interviews.

\`\`\`mermaid
graph TD
    A[Current Ambiguity] --> B(Phase 1: Define Tech Stack & Role)
    A --> C(Phase 1: Master CS Basics)
    B --> D[Phase 2: End-to-End Capstone Project]
    C --> D
    D --> E(Phase 3: Testing & Code Optimization)
    E --> F[Phase 3: Live Deployment & CI/CD]
    F --> G((Ready for Entry-Level Role))

    style A fill:#ff9999,stroke:#333,stroke-width:2px
    style G fill:#99ff99,stroke:#333,stroke-width:4px
\`\`\`
`;
    }
}

// API endpoint for analysis
app.post('/api/analyze', (req, res) => {
    const { query } = req.body;
    
    if (!query) {
        return res.status(400).json({ error: 'Query is required.' });
    }

    // Simulate backend processing delay
    setTimeout(() => {
        const responseText = generateAIResponse(query);
        res.json({ response: responseText });
    }, 1500);
});

// Start Server
app.listen(PORT, () => {
    console.log(`CAREER.EXE Backend running on http://localhost:${PORT}`);
    console.log('Serving frontend and API endpoints.');
});
