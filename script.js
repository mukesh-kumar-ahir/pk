alert("शासकीय औधोगिक  प्रशिक्षण संस्था बंगोली में आपका  हार्दिक स्वागत है :")

function toggleMode(){

    document.body.classList.toggle("dark-mode");

    let btn = document.getElementById("btn");

    if(document.body.classList.contains("dark-mode")){
        btn.innerHTML = "☀️ Light Mode";
    }else{
        btn.innerHTML = "🌙 Dark Mode";
    }

}
function openImageLink() {
    let userConfirm = confirm("इस इमेज पर क्लिक करने पर sidh portal open होगी ");
    if (userConfirm) {
        window.open("https://www.skillindiadigital.gov.in/home", "_blank"); // Naye tab mein open
    }
}

function dgt() {
    let userConfirm = confirm("इस इमेज पर क्लिक करने पर dgt portal open होगी ");
    if (userConfirm) {
        window.open("https://dgt.gov.in/en", "_blank"); // Naye tab mein open
    }
}

