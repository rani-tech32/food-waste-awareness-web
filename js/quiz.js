// add grade by pointss
function gradeQuiz() {
  var score = 0;
  var box = document.getElementById("resultBox");
  // each question: rayt answer = 2 points, medyo rayt answer = 1 point
  if (document.getElementById("q1c").checked) { score = score + 2; } else if (document.getElementById("q1b").checked) { score = score + 1; }
  if (document.getElementById("q2b").checked) { score = score + 2; } else if (document.getElementById("q2c").checked) { score = score + 1; }
  if (document.getElementById("q3a").checked) { score = score + 2; } else if (document.getElementById("q3c").checked) { score = score + 1; }
  if (document.getElementById("q4b").checked) { score = score + 2; } else if (document.getElementById("q4c").checked) { score = score + 1; }
  if (document.getElementById("q5c").checked) { score = score + 2; } else if (document.getElementById("q5b").checked) { score = score + 1; }
  // pakita mo ang galing fr
  box.style.display = "block";
  if (score >= 8) {
    box.innerHTML = "<strong>Score: " + score + " / 10 - Zero-Waste Champion!</strong> You plan, store, and cook smart. Share your tips with friends.";
  } else if (score >= 5) {
    box.innerHTML = "<strong>Score: " + score + " / 10 - Smart Saver.</strong> You are doing a lot right. Check the Storage and Recipes pages for more ideas.";
  } else {
    box.innerHTML = "<strong>Score: " + score + " / 10 - Kitchen Rookie.</strong> Everyone starts somewhere. Try the tips on the Storage page first.";
  }
}