# Transit Admin Portal

Transit Admin Portal project built using Angular.

Technologies

- Git,
- GitHub,
- VS Code

## VS Code Extenstions

- Angular Language Service
- Prettier
- ESLint
- Stylelint

## How to Run

1. Clone the repository
2. Open the project folder in VS code
3. Run 'npm install'
4. Run 'ng serve'.
5. Open 'http://localhost:4200' in your browser.

## package.json

The "package.json" file is an important configuration file in a Node.js and Angular project. It stores project information, dependencies, development tools, and npm scripts.

1. name

- Specifies the name of the project.
- Helps identify the project within the npm ecosystem.

2. version

- Defines the current version of the project.
- Helps track project updates and releases.

3. scripts

- Contains predefined commands used to perform common tasks.
- For example:
  - "npm start" – Starts the Angular development server.
  - "npm run build" – Builds the application.
  - "npm test" – Runs the test scripts.

4. private

- When set to "true", prevents accidental publishing of the project to the npm registry.

5. dependencies

- Contains packages required by the application.
- These packages provide the functionality needed by the application.
- Example: "@angular/core", "@angular/common", "@angular/router".

6. devDependencies

- Contains packages required during development, testing, and building.
- These packages help developers work on and maintain the project.
- Example: "@angular/cli", "typescript", "prettier", "vitest".

7. packageManager

- Specifies the package manager and its version used by the project.
- Helps maintain consistency when managing packages across development environments.

## Why package-lock.json is committed?

- It stores the exact versions of installed dependencies.
- It ensures every developer gets the same dependency versions.
- It helps maintain consistent builds across different environments.
- It makes installation more reliable and avoids unexpected version changes.

## Why node_modules is NOT committed?

- It contains all installed packages and can be very large.
- It can be recreated anytime using npm install.
- It increases repository size unnecessarily.
- It may differ across operating systems and environments.

Therefore, package-lock.json is committed to Git, but node_modules is added to .gitignore.

## Angular Folder Structure

```
src/
└── app/
├── core/
├── shared/
├── layout/
├── models/
└── features/
 └── vehicles/
```

## Angular CLI Commands

Generated Angular files using Angular CLI:

- Created Header component using ng g c layout/header --skip-tests.
- Created Theme service using ng g s core/theme.
- Created Duration pipe using ng g p shared/pipes/duration.
- Created Highlight directive using ng g d shared/directives/highlight.
- Created Auth guard using ng g guard core/guards/auth with CanActivate.
- Created Vehicle interface using ng g interface models/vehicle.
- Practiced --dry-run to preview file generation.
- Verified Angular versions using ng version.
- Successfully built the application using ng build.

### Build Output

Build output location:

dist/transit-admin-app

## Lighthouse Report

Tested the Transit Admin Portal in Mobile view using Microsoft Edge Lighthouse.

| Category       | Score |
| -------------- | ----: |
| Performance    |    78 |
| Accessibility  |    95 |
| Best Practices |   100 |
| SEO            |    90 |

## Performance Metrics

- First Contentful Paint: 0.8 s
- Largest Contentful Paint: 0.8 s
- Total Blocking Time: 1050 ms
- Cumulative Layout Shift: 0
- Speed Index: 1.4 s

## Author

Rashmi Langde.
