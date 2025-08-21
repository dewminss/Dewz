let darkMode = false;
let textChanged = false;

function toggleTheme() {
  if (!darkMode) {
    document.documentElement.style.setProperty('--primary-color', '#e67e22'); // orange
    document.body.style.backgroundColor = '#1e1e1e';
  } else {
    document.documentElement.style.setProperty('--primary-color', '#3498db'); // blue
    document.body.style.backgroundColor = '#f0f0f0';
  }
  darkMode = !darkMode;
}

function changeTextStyle() {
  const name = document.getElementById("name");
  const bio = document.getElementById("bio");

  if (!textChanged) {
    name.textContent = "Im 18 years old";
    bio.textContent = "Creative developer and designer.";
    name.style.color = "#c0392b";
    bio.style.backgroundColor = "#ecf0f1";
  } else {
    name.textContent = "Dewmin Senarath";
    bio.textContent = "Aspiring web developer with a passion for building clean and user-friendly websites..";
    name.style.color = "";
    bio.style.backgroundColor = "";
  }     

  textChanged = !textChanged;
}

