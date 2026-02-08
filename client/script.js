const homaPage = document.getElementById("home");
const successPage = document.getElementById("success");

successPage.style.display = "none";

async function sendData() {
  const fname = document.getElementById("fname");
  const lname = document.getElementById("lname");
  const country = document.getElementById("country");

  //   console.log(fname.value, lname.value, country.value);

  const res = await fetch("http://localhost:3000", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      firstName: fname.value,
      lastname: lname.value,
      country: country.value,
    }),
  });
  // open("success.html", "_self");
 
  homaPage.style.display = "none";

  successPage.style.display = "block";
}
