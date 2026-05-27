async function getUser() {
  const username = document.getElementById(username).value;

  if (username === "") {
    alert("Please Enter the username");
    return;
  }
  const profileURL = `https://api.github.com/users/${username}`;
  const repoURL = `https://api.github.com/users/${username}/repos?sort=updated`;

  try {
    //Fetch Profile
    const profileRes = await fetch(profileURL);
    const profileData = await profileRes.json();

    if (profileData.message === "Not Found") {
      document.getElementById("profile").innerHTML = "User Not Found!";
      return;
    }
    // Show profile
    document.getElementById("profile").innerHTML = `
        <img src="${profileData.avatar_url}" width="120">
      <h2>${profileData.name || profileData.login}</h2>
      <p>${profileData.bio || "No bio available"}</p>
      <p>Followers: ${profileData.followers}</p>
      <p>Following: ${profileData.following}</p>
      <p>Public Repos: ${profileData.public_repos}</p>`;

    //fetch Repos
    const reposRes = await fetch(repoURL);
    const repoData = await reposRes.json();

    let reposHTML = "<h3>Latest Repositories</h3>";

    repoData.slice(0, 5).forEach((repo) => {
      reposHTML += `
        <div>
        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
          ⭐ ${repo.stargazers_count}</div>`;
    });
    document.getElementById("repos").innerHTML = reposHTML;
  } catch (error) {
    console.log(error);
    document.getElementById("profile").innerHTML = "Error fetching data";
  }
}
