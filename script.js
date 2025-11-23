
 const form = document.getElementById("signupForm");
 const tableBody = document.querySelector("#usersTable tbody");
 let userCount = 1;

 form.addEventListener("submit", function (e) {
   e.preventDefault();


   const firstName = document.getElementById("firstName").value.trim();
   const lastName = document.getElementById("lastName").value.trim();
   const email = document.getElementById("email").value.trim();


   const row = document.createElement("tr");

   row.innerHTML = `
        <td>${firstName}</td>
        <td>${lastName}</td>
        <td>${email}</td>
      `;


   tableBody.appendChild(row);

   userCount++;


   form.reset();

   

 });