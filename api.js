// api.js - Fetches posts from the API using Promises (.then/.catch)

export function fetchPosts() {
  return fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .catch((error) => {
      console.error(error);
      return [];
    });
}