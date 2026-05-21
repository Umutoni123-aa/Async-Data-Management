// storage.js - Saves data to Local Storage using async/await

async function saveToLocal(data) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("userPosts", JSON.stringify(data));
    }
  } catch (err) {
    console.error(err);
  }
}

export default saveToLocal;