
# CareerTrack – Job Application Tracker

CareerTrack is a responsive, browser-based job application tracking application built with HTML, CSS and JavaScript. It helps users organise their job search by keeping track of applications, monitoring their progress and managing important application details in one place.

The project was developed to demonstrate practical front-end development skills, including DOM manipulation, JavaScript functionality, form validation, CRUD operations and browser-based data persistence using LocalStorage.

## Live Demo

**[View CareerTrack](https://charlie35348.github.io/careertrack/)**

## Project Screenshots

<!-- Add your screenshots to the screenshots/ folder in the repository. -->

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### Application Management
![Application Management](screenshots/applicationtable.png)

### Add Application Form
![Add Application Form](screenshots/add-application.png)

### Mobile Responsive View
![CareerTrack Mobile View-1](screenshots/mobile-view1.jpeg)


![CareerTrack Mobile View-2](screenshots/mobile-view2.jpeg)

## Features

- **Dashboard Overview:** View key job application statistics and monitor application progress.
- **Add Applications:** Record new job applications with company name, job role, salary, location, vacancy URL, application date and status.
- **Edit Applications:** Update the details of existing job applications.
- **Delete Applications:** Remove applications that are no longer needed.
- **Search Applications:** Quickly find applications using the search functionality.
- **Filter by Status:** Organise applications according to their current status, including Applied, Interview, Offer and Rejected.
- **Sort Applications:** Sort applications by salary or company name.
- **Form Validation:** Validate user input to help prevent incomplete or invalid application data.
- **Local Data Persistence:** Save application records in the browser using LocalStorage, allowing data to remain available after refreshing the page.
- **Responsive Design:** Adapt the interface for desktop and mobile screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure and content |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic and interactivity |
| DOM Manipulation | Dynamic updates to the user interface |
| LocalStorage | Browser-based data persistence |
| Git & GitHub | Version control and project hosting |
| GitHub Pages | Live project deployment |

## Project Structure

```text
careertrack/
│
├── index.html       # Main application structure
├── main.js          # Application functionality and logic
├── dashboard.js     # Dashboard functionality
├── style.css        # Styling and responsive design
├── screenshots/     # Project screenshots
└── README.md        # Project documentation
```

## Getting Started

You can run CareerTrack locally by following these steps.

### 1. Clone the repository

```bash
git clone https://github.com/charlie35348/careertrack.git
```

### 2. Open the project folder

```bash
cd careertrack
```

### 3. Run the application

Open `index.html` in your browser.

No additional dependencies, package installation or backend setup are required.

## How It Works

CareerTrack uses JavaScript to manage job application records and dynamically update the interface.

When a user submits the application form, the entered information is validated and stored as a JavaScript object. Application records are maintained in an array and saved to the browser's LocalStorage using JSON serialization.

When the application is reopened or refreshed, the saved records are retrieved from LocalStorage and displayed again.

The application also uses DOM manipulation to update the dashboard and application list when records are added, edited, deleted, searched, filtered or sorted.

## Key Learning Outcomes

Developing CareerTrack provided practical experience in:

- Structuring web applications using HTML5.
- Building responsive layouts with CSS3.
- Writing JavaScript functions and handling user interactions.
- Working with arrays, objects and JSON.
- Performing CRUD (Create, Read, Update and Delete) operations.
- Manipulating the DOM to render dynamic content.
- Implementing form validation and handling user input.
- Using LocalStorage for client-side data persistence.
- Managing project files and version control with Git and GitHub.
- Deploying a web application using GitHub Pages.

## Future Improvements

Potential improvements for future versions include:

- Integrating a backend API for centralised data storage.
- Implementing user authentication and individual user accounts.
- Adding database integration for persistent cloud-based storage.
- Introducing application deadlines and reminders.
- Providing more detailed job search analytics.

## Author

**Charlie**

Computing Science Student | Aspiring Data & Software Engineer

[GitHub Profile](https://github.com/charlie35348)

---

*CareerTrack is a personal portfolio project developed to strengthen practical front-end development skills and demonstrate the fundamentals of building an interactive web application.*
