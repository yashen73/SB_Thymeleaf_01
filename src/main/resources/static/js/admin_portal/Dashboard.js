
function toggleEditMode() {
    let editModeContainer = document.getElementById("edit-mode-container");
    editModeContainer.classList.toggle("active");
    if(editModeContainer.classList.contains("active")) {
        document.getElementById("edit-mode").textContent = "Enabled";
    } else{
        document.getElementById("edit-mode").textContent = "Disabled";
    }
}