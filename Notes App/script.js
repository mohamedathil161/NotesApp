const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

function showNotes() {
  notesContainer.innerHTML = localStorage.getItem("notes") || "";
}
showNotes();

function updateStorage() {
  localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", () => {
  let inputBox = document.createElement("p");
  let img = document.createElement("img");

  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");

  img.src = "delete.png"; // set your delete icon
  img.className = "delete-icon";

  notesContainer.appendChild(inputBox).appendChild(img);
  updateStorage();
});

notesContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    updateStorage();
  }
  else if (e.target.tagName === "P") {
    e.target.onkeyup = updateStorage;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && document.activeElement.classList.contains("input-box")) {
    e.preventDefault();
    document.execCommand("insertHTML", false, "<br><br>");
  }
});
