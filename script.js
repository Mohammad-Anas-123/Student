function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    console.log(name);
    console.log(roll);
    
    
    
    if(name === "" || roll === "") {
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;

    let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "Delete";
        deleteBtn.onclick = function () {
            row.remove();
        };

        row.insertCell(2).appendChild(deleteBtn);

        document.getElementById("name").value = "";

        document.getElementById("roll").value = "";

}