
# GitHub Profile Finder

A responsive web application that allows users to search for GitHub profiles and explore their public repositories using the GitHub REST API.

## Features

- Search GitHub users by username.
- Display profile avatar, name, bio, and account details.
- Show public repositories, followers, and following.
- Display recently updated repositories.
- Show repository descriptions, programming languages, stars, and forks.
- Loading indicators and error handling.
- Responsive design for mobile, tablet, and desktop.
- Quick search suggestions.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- GitHub REST API
- Fetch API

## API Endpoints

**User Profile**
```text
https://api.github.com/users/{username}
```

**User Repositories**
```text
https://api.github.com/users/{username}/repos?sort=updated&per_page=6
```

## Getting Started

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder.

3. Open `index.html` in your browser.

No API key or additional dependencies are required for public GitHub profile searches.

## Project Structure

```text
github-profile-finder/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Error Handling

The application handles:

- Invalid GitHub usernames.
- Network errors.
- GitHub API rate limits.
- Server errors.
- Empty repository lists.

## Author

**Md. Arif Shahriar Deep**

GitHub: [@arifdeep75](https://github.com/arifdeep75)

---

Built as part of the Synent Technologies Web Development Internship.
