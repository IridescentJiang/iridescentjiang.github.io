async function refreshGitHubStars(count) {
  const repo = new URL(count.closest('a').href).pathname;
  try {
    const response = await fetch('https://api.github.com/repos' + repo);
    if (!response.ok) return;

    const { stargazers_count: stars } = await response.json();
    if (Number.isInteger(stars) && stars >= 0) {
      count.textContent = stars.toLocaleString('en-US');
    }
  } catch {
    // Keep the verified count in the HTML when GitHub is unavailable.
  }
}

document.querySelectorAll('.github-star-count').forEach(refreshGitHubStars);
