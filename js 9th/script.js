// Show Output
const showOut = (html) => {
  document.getElementById("out").innerHTML = html;
};

// Where We At
const whereWeAt = () => {
  let location = window.location.href;
  location = "<h1>" + location + "</h1>";
  showOut(location);
};

// Go to Google
const goToGoogle = () => {
  window.location.href = "https://www.google.com/";
};

// Replace URL
const replace = () => {
  window.location.replace("https://ahsandev.surge.sh/");
};

// Popup
let Popupdata;

const popup = () => {
  Popupdata = window.open("", "Popup", "width=600,height=700");
};

// Fill content
const fillContent = () => {
  Popupdata.document.write("<h1>Success</h1>");
};

// Assign URL to Popup
const assignURL = () => {
  Popupdata.location.href = "https://ahsandev.surge.sh/";
};

// Close
const closeP = () => {
  Popupdata.close();
};
