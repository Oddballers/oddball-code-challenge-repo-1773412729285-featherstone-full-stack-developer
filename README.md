# oddball-code-challenge-repo-1773412729285-featherstone-full-stack-developer

# Coding Challenge

## Problem Description
Danielle, this coding challenge is designed for a **Full Stack Developer** position and is calibrated at a **senior level** while remaining scoped to be completed in **90 minutes**. The scenario reflects a cross-functional data applications environment where responsive user experiences must integrate with secure backend services and support structured, reliable data handling.

You will build a small full-stack feature for a **Secure Patient Search** workflow. The goal is to implement a lightweight backend API and connect it to a simple frontend so users can search and filter patient records. The challenge is tailored to your background in full-stack engineering, automation-minded development, and reliable delivery, while also emphasizing the job's focus on enterprise applications, data-centric workflows, accessibility, performance, and maintainable design.

Your task is to complete and improve the provided starter application so that:
- the backend exposes a searchable patient API,
- the frontend allows users to search and filter records,
- the implementation is clean, typed, maintainable, and production-minded,
- the UI is accessible and easy to understand.

The challenge intentionally focuses on core full-stack development and does **not** require cloud deployment. Although your resume supports AWS and Terraform, those are not required here because the primary emphasis for this exercise is the application layer.

## Requirements
Complete the starter project by implementing the following:

### Backend
1. Add a `GET /api/patients` endpoint that returns patient records.
2. Support the following optional query parameters:
   - `q`: free-text search against patient `name` and `condition`
   - `status`: exact match filter for `active` or `inactive`
3. Return JSON in the shape:
   - `{ "data": Patient[], "total": number }`
4. Keep the filtering logic modular and easy to test.

### Frontend
1. Display a searchable patient list in the browser.
2. Add:
   - a text input for free-text search
   - a status dropdown with `all`, `active`, and `inactive`
3. Fetch data from `/api/patients` whenever filters change.
4. Render the returned patients in a table or structured list.
5. Show the total result count.
6. Include basic loading and error states.

### General Expectations
1. Keep the code readable and organized.
2. Use TypeScript effectively.
3. Favor simple, maintainable solutions over unnecessary complexity.
4. Ensure the UI uses semantic HTML and reasonable accessibility practices.
5. You may refactor the starter code if helpful, as long as the app remains easy to run.

## Technical Specifications
- Stack: **Node.js + Express + TypeScript** for the backend, plain browser-based frontend served from Express for the UI.
- Timebox: **90 minutes**.
- Starter files are provided in:
  - `package.json`
  - `tsconfig.json`
  - `src/app.ts`
  - `src/utils.ts`
  - `src/public/index.html`
- The application should run with:
  - `npm install`
  - `npm run dev`
- Default server port: `3000`
- In-memory data is acceptable and already included.
- No database setup is required.
- No authentication is required.
- No AWS, Terraform, or Azure implementation is required.

## Evaluation Criteria
Your submission will be evaluated on:

1. **Correctness**
   - Does the API behave as requested?
   - Does the UI correctly query and display results?

2. **Full-Stack Design**
   - Is the frontend-backend integration clean and reliable?
   - Is the solution appropriately scoped for a senior engineer?

3. **Code Quality**
   - Readability, naming, modularity, and maintainability
   - Good TypeScript usage

4. **User Experience**
   - Clear UI behavior
   - Accessible, semantic markup
   - Useful loading and error handling

5. **Pragmatism**
   - Sensible tradeoffs within the 90-minute limit
   - Focus on core requirements first

## Submission Instructions
1. Complete the implementation using the provided starter files.
2. If you make assumptions, document them in a short note in your submission.
3. Submit the finished project as a zip file or repository.
4. Include brief run instructions if you changed the startup flow.
5. Optional: include a short summary of what you would improve with more time.
