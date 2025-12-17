let progress = {
  listening: false,
  speaking: false,
  reading: false,
  writing: false
};

const finalMessage = document.getElementById("finalMessage");


const buttons = document.querySelectorAll(".choices button");
const feedback = document.getElementById("feedback");

const correctAnswer = "apple";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const userAnswer = button.dataset.answer;

    if (userAnswer === correctAnswer) {
      feedback.textContent = "✔️ أحسنت! إجابة صحيحة";
      feedback.style.color = "green";
      progress.listening = true;
  document.getElementById("p-listening").textContent = "🎧 الاستماع ✔️";
  checkCompletion();
    } else {
      feedback.textContent = "❌ حاول مرة أخرى";
      feedback.style.color = "red";
    }
  });
});
let mediaRecorder;
let audioChunks = [];

const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");
const playback = document.getElementById("playback");

recordBtn.addEventListener("click", async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);

  mediaRecorder.start();
  audioChunks = [];

  mediaRecorder.addEventListener("dataavailable", event => {
    audioChunks.push(event.data);
  });

  recordBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener("click", () => {
  mediaRecorder.stop();
  progress.speaking = true;
document.getElementById("p-speaking").textContent = "🗣️ التحدث ✔️";
checkCompletion();


  mediaRecorder.addEventListener("stop", () => {
    const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
    const audioUrl = URL.createObjectURL(audioBlob);
    playback.src = audioUrl;
  });

  recordBtn.disabled = false;
  stopBtn.disabled = true;
});
const readingButtons = document.querySelectorAll(".reading-choices button");
const readingFeedback = document.getElementById("readingFeedback");

readingButtons.forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.dataset.read;

    if (answer === "correct") {
      readingFeedback.textContent = "✔️ إجابة صحيحة";
      readingFeedback.style.color = "green";
      progress.reading = true;
document.getElementById("p-reading").textContent = "📖 القراءة ✔️";
checkCompletion();

    } else {
      readingFeedback.textContent = "❌ اقرأ النص مرة أخرى";
      readingFeedback.style.color = "red";
    }
  });
});
const wordButtons = document.querySelectorAll(".word-bank button");
const sentenceBox = document.getElementById("sentenceBox");
const checkBtn = document.getElementById("checkSentence");
const writingFeedback = document.getElementById("writingFeedback");

// Add word to sentence
wordButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sentenceBox.value += btn.textContent + " ";
  });
});

checkBtn.addEventListener("click", () => {
  const sentence = sentenceBox.value.trim();

  if (sentence.startsWith("أريد أن أشتري")) {
    writingFeedback.textContent = "✔️ جملة صحيحة البداية";
    writingFeedback.style.color = "green";

    progress.writing = true;
    document.getElementById("p-writing").textContent = "✍️ الكتابة ✔️";
    checkCompletion();

  } else {
    writingFeedback.textContent = "❌ يجب أن تبدأ الجملة بـ: أريد أن أشتري";
    writingFeedback.style.color = "red";
  }
});


function checkCompletion() {
  if (
    progress.listening &&
    progress.speaking &&
    progress.reading &&
    progress.writing
  ) {
    finalMessage.textContent = "🎉 أحسنت! أكملتَ جميع مهارات الدرس";
    finalMessage.style.color = "green";
    finalMessage.style.fontSize = "20px";
  }
}

const listeningQuestions = document.querySelectorAll(".listen-question");

listeningQuestions.forEach((question, index) => {
  const buttons = question.querySelectorAll("button");
  const feedback = question.querySelector(".listen-feedback");
  const correctAnswer = question.dataset.correct;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const userChoice = button.dataset.choice;

      if (userChoice === correctAnswer) {
        feedback.textContent = "✔️ إجابة صحيحة";
        feedback.style.color = "green";

        // Lock current question
        buttons.forEach(btn => btn.disabled = true);

        // Move to next question
        const nextQuestion = listeningQuestions[index + 1];
        if (nextQuestion) {
          setTimeout(() => {
            question.classList.remove("active");
            nextQuestion.classList.add("active");
          }, 800);
        } else {
          feedback.textContent = "🎉 أحسنت! أنهيت أسئلة الاستماع";
          progress.listening = true;
          document.getElementById("p-listening").textContent = "🎧 الاستماع ✔️";
          checkCompletion();
        }

      } else {
        feedback.textContent = "❌ استمع مرة أخرى وحاول";
        feedback.style.color = "red";
      }
    });
  });
});

