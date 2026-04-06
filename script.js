const readMore = document.querySelector(".read-more");
const hiddenBlogs = document.querySelectorAll(".hidden");
readMore.addEventListener("click", () => {
  hiddenBlogs.forEach((blog) => {
    blog.classList.remove("hidden");
  });
});