function student() {

    let roll = document.getElementById("roll").value;
    let studentName = document.getElementById("studentName").value;
    let fatherName = document.getElementById("fatherName").value;
    let mobile = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let course = document.getElementById("course").value;
    let city = document.getElementById("city").value;
    let address = document.getElementById("address").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if (gender) {
        gender = gender.value;
    } else {
        gender = "Not Selected";
    }

    let department = [];

    let dept = document.querySelectorAll('input[type="checkbox"]:checked');

    dept.forEach(function(item) {
        department.push(item.value);
    });

    document.getElementById("result").innerHTML = `
        <h3>Registration Successful</h3>

        <p><b>Roll Number:</b> ${roll}</p>
        <p><b>Student Name:</b> ${studentName}</p>
        <p><b>Father Name:</b> ${fatherName}</p>
        <p><b>Mobile:</b> ${mobile}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Gender:</b> ${gender}</p>
        <p><b>Department:</b> ${department.join(", ")}</p>
        <p><b>Course:</b> ${course}</p>
        <p><b>City:</b> ${city}</p>
        <p><b>Address:</b> ${address}</p>
    `;
}


function student1() {

    document.getElementById("roll").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("fatherName").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    document.getElementById("city").value = "";
    document.getElementById("address").value = "";

    document.getElementById("result").innerHTML = "";

    let gender = document.querySelectorAll('input[name="gender"]');

    gender.forEach(function(item) {
        item.checked = false;
    });

    let department = document.querySelectorAll('input[type="checkbox"]');

    department.forEach(function(item) {
        item.checked = false;
    });
}