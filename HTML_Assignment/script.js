document.addEventListener("DOMContentLoaded", () => {   // when whole html page get loaded then this function run
    const form = document.getElementById("resultForm");

    form.addEventListener("submit", function (e) {
      e.preventDefault();    // Prevents the browser from reloading the page or doing a default form submission.

      if (!form.checkValidity()) {   // check the required field of form, if empty return false
        form.classList.add("was-validated");  // Adds Bootstrap class was-validated so invalid inputs show red borders and messages.
        return;
      }

      const roll = document.getElementById("rollNo").value.trim();
      const name = document.getElementById("studentName").value.trim();
      const dob = document.getElementById("dob").value;
      const score = document.getElementById("score").value.trim();

      let students = JSON.parse(localStorage.getItem("students") || "[]");   // Fetches existing student data from localStorage.
      // JSON.parse()- convert the string into object
      students.push({ roll, name, dob, score });
      localStorage.setItem("students", JSON.stringify(students)); // Converts the array back to a string using JSON.stringify and saves it in localStorage.
      // JSON.stringify() - convert the object into string

      alert("Student added successfully!");
      form.reset();    // Clears all input fields in the form.
      form.classList.remove("was-validated");   // Removes the validation class so the form looks fresh for next entry.
    });
  });



  // Load student data and render in table
function loadStudents() {    // take the data from the localstorage
  const students = JSON.parse(localStorage.getItem("students") || "[]");  // Reads and parses the student list from localStorage.
  const tableBody = document.getElementById("resultsBody");

  if (!tableBody || students.length === 0) return;

  tableBody.innerHTML = "";    // Clears any old table data before adding new rows
 
  students.forEach((student, index) => {
    const row = document.createElement("tr");   // Creates a new row for each student

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${student.roll}</td>
      <td>${student.name}</td>
      <td>${student.dob}</td>
      <td>${student.score}</td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">   
          Delete
        </button>
      </td>  
    `;  // pass the index in delete button so that delete the correct index student

    tableBody.appendChild(row);   // Adds the completed row to the table body.
  });
}

// Delete a student entry by index
function deleteStudent(index) {
  let students = JSON.parse(localStorage.getItem("students") || "[]");   // Gets the current list from storage.
  if (index >= 0 && index < students.length) {
    if (confirm("Are you sure you want to delete this student?")) {   // avoid accidental delete
      students.splice(index, 1);    // pass the index in delete button so that delete the correct index student
      localStorage.setItem("students", JSON.stringify(students));
      loadStudents(); // Refresh table
    }
  }
}


function goBack() {
  window.history.back();  // Actually go to previous page
}

