const APIURL = "https://api.github.com/users/";

const search = document.getElementById("search");
const infoGit = document.querySelector(".info-github");

search.addEventListener("keyup", async (e) => {
  const texto = search.value;

  if (e.key === "Enter") {
    const objet = await getUser(texto);
    createCard(objet);
    search.value = '';
  }
});

async function getUser(user) {
  try {
    const response = await fetch(`${APIURL}${user}`);

    if (!response.ok) {
      console.error("Error en la respuesta del servidor:", response.status);
      throw new Error("No se pudo obtener el usuario");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

async function getRepos(urlRepo) {
  try {
    const response = await fetch(`${urlRepo}`);

    if (!response.ok) {
      console.error("Error en la respuesta del servidor:", response.status);
      throw new Error("No se pudo obtener el usuario");
    }
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}

async function createCard(user) {
  const userDetail = document.createElement("div");
  const userImg = document.createElement("div");
  const img = document.createElement("img");
  const userInfo = document.createElement("div");
  const userName = document.createElement("h4");
  const userNull = document.createElement("span");
  const userFollow = document.createElement("div");
  const followers = document.createElement("span");
  const following = document.createElement("span");
  const repositories = document.createElement("span");
  const userRepo = document.createElement("div");

  userDetail.classList.add("user-detail");

  userImg.classList.add("user-img");
  img.src = `${user.avatar_url}`;
  userImg.append(img);

  userInfo.classList.add("user-info");
  userName.classList.add("user-name");
  userName.textContent = `${user.name}`;
  userNull.classList.add("user-null");
  userNull.textContent = `${user.company}`;
  userInfo.append(userName, userNull);

  userFollow.classList.add("user-follow");
  followers.textContent = `${user.followers} Followers`;
  following.textContent = `${user.following} Following`;
  repositories.textContent = `${user.public_repos} Repost`;
  userFollow.append(followers, following, repositories);
  userInfo.append(userFollow);

  userRepo.classList.add("user-repositores");
  const repos = await getRepos(user.repos_url);

  repos.forEach((repo, index) => {
    if (index < 5) {
      const userRepoApp = document.createElement("span");
      userRepoApp.classList.add("user-repositores-app");
      userRepoApp.textContent = repo.name;
      userRepo.append(userRepoApp);
    }
  });

  userInfo.append(userRepo);

  userDetail.append(userImg, userInfo);
  infoGit.append(userDetail);
}

//getUser()
