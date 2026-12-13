
"use strict";

// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const searchForm = document.getElementById("search-form");
const usernameInput = document.getElementById("username-input");
const searchButton = document.getElementById("search-button");

const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const errorTitle = document.getElementById("error-title");
const errorMessage = document.getElementById("error-message");

const profileSection = document.getElementById("profile-section");

const avatar = document.getElementById("avatar");
const nameElement = document.getElementById("name");
const usernameElement = document.getElementById("username");
const bioElement = document.getElementById("bio");

const githubLink = document.getElementById("github-link");

const locationElement = document.getElementById("location");
const companyElement = document.getElementById("company");
const blogElement = document.getElementById("blog");
const joinedDateElement = document.getElementById("joined-date");

const locationWrapper = document.getElementById("location-wrapper");
const companyWrapper = document.getElementById("company-wrapper");
const blogWrapper = document.getElementById("blog-wrapper");

const repositoriesElement = document.getElementById("repositories");
const followersElement = document.getElementById("followers");
const followingElement = document.getElementById("following");

const repositoryGrid = document.getElementById("repository-grid");
const repositoryCount = document.getElementById("repository-count");
const repositoryEmpty = document.getElementById("repository-empty");

// ==========================================
// 2. API CONFIGURATION
// ==========================================

const API_BASE_URL = "https://api.github.com";

// Used to identify the latest search request
let currentRequestId = 0;

// ==========================================
// 3. UI STATE FUNCTIONS
// ==========================================

function showLoading() {
  loadingState.hidden = false;
  errorState.hidden = true;
  profileSection.hidden = true;

  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
}

function hideLoading() {
  loadingState.hidden = true;

  searchButton.disabled = false;
  searchButton.textContent = "Search Profile";
}

function showError(title, message) {
  errorTitle.textContent = title;
  errorMessage.textContent = message;

  errorState.hidden = false;
  profileSection.hidden = true;
}

function hideError() {
  errorState.hidden = true;
}

// ==========================================
// 4. API ERROR HANDLING
// ==========================================

async function handleApiResponse(response) {
  if (response.ok) {
    return response.json();
  }

  if (response.status === 404) {
    throw new Error("USER_NOT_FOUND");
  }

  if (response.status === 403) {
    throw new Error("RATE_LIMIT");
  }

  if (response.status >= 500) {
    throw new Error("SERVER_ERROR");
  }

  throw new Error("API_ERROR");
}

// ==========================================
// 5. FETCH GITHUB PROFILE
// ==========================================

async function fetchUserProfile(username) {
  const response = await fetch(
    `${API_BASE_URL}/users/${encodeURIComponent(username)}`,
    {
      headers: {
        Accept: "application/vnd.github+json"
      }
    }
  );

  return handleApiResponse(response);
}

// ==========================================
// 6. FETCH USER REPOSITORIES
// ==========================================

async function fetchUserRepositories(username) {
  const response = await fetch(
    `${API_BASE_URL}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
    {
      headers: {
        Accept: "application/vnd.github+json"
      }
    }
  );

  return handleApiResponse(response);
}

// ==========================================
// 7. FORMAT NUMBERS
// ==========================================

function formatNumber(number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(number);
}

// ==========================================
// 8. FORMAT JOINED DATE
// ==========================================

function formatDate(dateString) {
  const date = new Date(dateString);

  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });
}

// ==========================================
// 9. UPDATE OPTIONAL PROFILE DETAILS
// ==========================================

function updateOptionalDetails(element, wrapper, value) {
  if (value) {
    element.textContent = value;
    wrapper.hidden = false;
  } else {
    wrapper.hidden = true;
  }
}

// ==========================================
// 10. RENDER PROFILE
// ==========================================

function renderProfile(user) {
  avatar.src = user.avatar_url;
  avatar.alt = `${user.login}'s GitHub avatar`;

  nameElement.textContent = user.name || user.login;

  usernameElement.textContent = `@${user.login}`;
  usernameElement.href = user.html_url;

  bioElement.textContent =
    user.bio || "This user has not added a bio yet.";

  githubLink.href = user.html_url;

  updateOptionalDetails(
    locationElement,
    locationWrapper,
    user.location
  );

  updateOptionalDetails(
    companyElement,
    companyWrapper,
    user.company
  );

  updateOptionalDetails(
    blogElement,
    blogWrapper,
    user.blog
  );

  joinedDateElement.textContent = formatDate(user.created_at);

  repositoriesElement.textContent = formatNumber(user.public_repos);
  followersElement.textContent = formatNumber(user.followers);
  followingElement.textContent = formatNumber(user.following);

  profileSection.hidden = false;
}

// ==========================================
// 11. RENDER REPOSITORIES
// ==========================================

function renderRepositories(repositories) {
  repositoryGrid.innerHTML = "";

  repositoryCount.textContent =
    `${repositories.length} recently updated`;

  repositoryEmpty.hidden = repositories.length > 0;

  if (repositories.length === 0) {
    repositoryEmpty.textContent =
      "No public repositories found.";

    return;
  }

  repositories.forEach(function (repo) {
    const card = document.createElement("article");
    card.className = "repository-card";

    const link = document.createElement("a");
    link.className = "repository-name";
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;

    const description = document.createElement("p");
    description.className = "repository-description";
    description.textContent =
      repo.description || "No description available.";

    const meta = document.createElement("div");
    meta.className = "repository-meta";

    const language = document.createElement("span");
    language.textContent = repo.language || "Not specified";

    const stars = document.createElement("span");
    stars.textContent = `★ ${formatNumber(repo.stargazers_count)}`;

    const forks = document.createElement("span");
    forks.textContent = `⑂ ${formatNumber(repo.forks_count)}`;

    meta.append(language, stars, forks);

    card.append(link, description, meta);

    repositoryGrid.appendChild(card);
  });
}

// ==========================================
// 12. HANDLE API ERRORS
// ==========================================

function displayApiError(error) {
  if (error.message === "USER_NOT_FOUND") {
    showError(
      "User Not Found",
      "We couldn't find that GitHub username. Please check and try again."
    );

    return;
  }

  if (error.message === "RATE_LIMIT") {
    showError(
      "API Rate Limit Reached",
      "GitHub has temporarily limited requests. Please try again later."
    );

    return;
  }

  if (error.message === "SERVER_ERROR") {
    showError(
      "GitHub Server Error",
      "GitHub is currently experiencing problems. Please try again later."
    );

    return;
  }

  if (error instanceof TypeError) {
    showError(
      "Network Error",
      "Please check your internet connection and try again."
    );

    return;
  }

  showError(
    "Something Went Wrong",
    "Unable to fetch GitHub data. Please try again."
  );
}

// ==========================================
// 13. SEARCH GITHUB USER
// ==========================================

async function searchGitHubUser(username) {
  const requestId = ++currentRequestId;

  showLoading();

  try {
    // Fetch profile first
    const user = await fetchUserProfile(username);

    // Ignore outdated search responses
    if (requestId !== currentRequestId) {
      return;
    }

    renderProfile(user);
    hideError();

    // Fetch repositories separately
    try {
      const repositories = await fetchUserRepositories(username);

      if (requestId !== currentRequestId) {
        return;
      }

      renderRepositories(repositories);

    } catch (repoError) {
      if (requestId !== currentRequestId) {
        return;
      }

      repositoryGrid.innerHTML = "";
      repositoryCount.textContent = "Unavailable";
      repositoryEmpty.textContent =
        "Unable to load repositories. Please try again.";
      repositoryEmpty.hidden = false;

      console.error("Repository request failed:", repoError);
    }

  } catch (error) {
    if (requestId !== currentRequestId) {
      return;
    }

    console.error("Profile request failed:", error);
    displayApiError(error);

  } finally {
    if (requestId === currentRequestId) {
      hideLoading();
    }
  }
}

// ==========================================
// 14. SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();

  if (!username) {
    usernameInput.focus();
    return;
  }

  searchGitHubUser(username);
});

// ==========================================
// 15. QUICK SEARCH SUGGESTIONS
// ==========================================

const searchSuggestions = document.querySelectorAll(
  ".search-hint span"
);

searchSuggestions.forEach(function (suggestion) {
  suggestion.addEventListener("click", function () {
    usernameInput.value = suggestion.textContent.trim();

    searchGitHubUser(usernameInput.value);
  });
});
