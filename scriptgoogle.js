const API_KEY = "YOUR_GEMINI_API_KEY";
async function checkAI() {
  let symptom = document.getElementById("symptom").value;

  if (!symptom) {
    alert("Enter symptoms first");
    return;
  }

  let resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "⏳ Analyzing...";

  try {
    let response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `User symptoms: ${symptom}. 
Give:
1. Possible condition
2. Risk level (Low/Medium/High)
3. Basic advice (simple language)`
            }]
          }]
        })
      }
    );

    let data = await response.json();

    let text = data.candidates[0].content.parts[0].text;

    resultDiv.innerHTML = "🤖 AI Result:<br>" + text;

  } catch (error) {
    resultDiv.innerHTML = "❌ Error fetching AI response";
  }
}
function startVoice() {
  let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-IN";

  recognition.onresult = function(event) {
    document.getElementById("symptom").value = event.results[0][0].transcript;
  };

  recognition.start();
}
function findHospitals() {
  let location = "nearby hospitals";
  let url = "https://www.google.com/maps/search/" + encodeURIComponent(location);
  window.open(url, "_blank");
}
recognition.lang = "hi-IN";
