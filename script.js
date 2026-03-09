alert("welcome")

const output = document.getElementById("output");
const recognition = window.speechRecognition || window.webkitSpeechRecognition;
const r = new recognition();

r.continous = true;
r.interimResults = true;
r.lang = "en-US" // en

r.onresult = (e) => {
    let transcript = "";
    for(let i=e.resultIndex; i<e.results.length; i++) {
        transcript +=e.results[i][0].transcript;
    }
    output.textContent = transcript;
}