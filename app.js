// 1. Show an alert box on click on a link.

function link(){
    alert("Onclick Event Perform.")
}

// 2. Display some Mobile images in browser. On click on an image Show the message in alert to user.

function mobile(){
    alert("Thanks for purchasing a phone from us");
}


// 3. Display 10 student records in table and each row should contain a delete button. If you click on a button to delete a record, entire row should be deleted. 

let students = [];

function studentdata(){
    let studentName = document.getElementById("studentName").value;
    let fatherName = document.getElementById("fatherName").value;
    let Class = document.getElementById("Class").value;
    let rollNo = document.getElementById("rollNo").value;

    let dataObj = {
        name: studentName,
        fatherName: fatherName,
        Class:Class,
        rollNo:rollNo
    }
    
    students.push(dataObj);
    printTable()
}

function printTable(){
    let rows = "";
    for(let i=1; i<students.length; i++){
        rows += `
        <tr>
            <td>${i}</td>
            <td>${students[i].name}</td>
            <td>${students[i].fatherName}</td>
            <td>${students[i].Class}</td>
            <td>${students[i].rollNo}</td>
            <td><button onClick="deleterow(${i})">Delete</button></td>
        </tr>`
    }
    document.getElementById("tbody").innerHTML = rows;
}

function deleterow(index){
    students.splice(index, 1)
    printTable()
}

// 4. Display an image in browser. Change the picture on mouseover and set the first picture on mouseout.
function changeImage(){
    let firstImage = document.getElementById("AI-Generation");
    firstImage.src = "images/steve-gribble.jpg"
}

function resetImage(){
    let firstImage = document.getElementById("AI-Generation");
    firstImage.src = "images/mousehover.jpg";
}

// 5. Show a counter in browser. Counter should increase on click on increase button and decrease on click on decrease button. And show updated counter value in browser.
let num = 0;
function increseNumber(){
    num++;
    document.getElementById("number").innerText = num;
}

function decreaseNumber(){
    num--;
    document.getElementById("number").innerText = num;
}