document.getElementById("alert").style.display = "None";



function submitData() {
    let emailCheker = document.getElementById("email").value;
    let passwordCheker = document.getElementById("password").value;


    if (emailCheker == "" || passwordCheker == "") {
        return document.getElementById("alert").style.display = "block";

    }

    if (emailCheker == "thohebulquarani@gmail.com" && passwordCheker == "12345678") {
        alert("LogIn SuccessFull")
    }
    else {
        alert("SomeThing Wrong")
    }
}
document.getElementById("text").style.color = "blue";