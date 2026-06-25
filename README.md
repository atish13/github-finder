# GitHub Finder

A simple and responsive React application that allows users to search GitHub repositories by programming language using the GitHub Search API.

---

## Features

* Search repositories by programming language
* Fetch live data from the GitHub REST API
* Display repository information
* Responsive user interface
* Loading indicator while fetching data
* Error handling for failed API requests

---

## Technologies Used

* React.js
* GitHub REST API
* Fetch API

---

## Project Structure

```
github-finder/
│
├── public/
├── src/
│   ├── App.js
│   ├── App.css
│   ├── main.jsx
│   └── components/
│
├── package.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/github-finder.git
```

Navigate to the project:

```bash
cd github-finder
```

Install dependencies:

```bash
npm install
```

---

## Run the Project

Start the development server:

```bash
npm run dev
```

or

```bash
npm start
```

Open your browser and visit:

```
http://localhost:5173
```

(Vite default)

---

## How It Works

1. Enter a programming language.
2. Click the search button.
3. The application sends a request to the GitHub Search API.
4. Matching repositories are displayed on the screen.

---

## GitHub API Endpoint

```
https://api.github.com/search/repositories?q=language:{language}
```

Example:

```
https://api.github.com/search/repositories?q=language:javascript
```

---

## Example Search

* JavaScript
* Python
* Java
* PHP

---



## Author

**Atish Sonawane**

Junior Software Developer

* React.js
* React Native
* CodeIgniter/Laravel 
* JavaScript
* REST APIs

---

## License

This project is open-source and available for learning and educational purposes.
