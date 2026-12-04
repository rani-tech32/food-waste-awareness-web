// tip and pag search ng food
function findFood() {
  var word = document.getElementById("foodSearch").value;
  var box = document.getElementById("tipBox");
  box.style.display = "block";
  // ccheck ng typings
  if (word == "") {
    box.innerHTML = "Please type a food first.";
  } else if (word == "rice" || word == "Rice") {
    box.innerHTML = "Cooked rice: cool it fast, keep it in a closed container, and eat within 1 to 2 days.";
  } else if (word == "egg" || word == "eggs") {
    box.innerHTML = "Eggs: keep them in the carton inside the fridge, not in the door.";
  } else if (word == "chicken" || word == "Chicken") {
    box.innerHTML = "Raw chicken: put it on the bottom shelf in a sealed container. Freeze it if you won't cook it in 1 to 2 days.";
  } else if (word == "bread" || word == "Bread") {
    box.innerHTML = "Bread: it molds fast in humid weather. Freeze extra slices in a sealed bag.";
  } else if (word == "banana" || word == "bananas") {
    box.innerHTML = "Bananas: keep them at room temperature. Peel and freeze the overripe ones.";
  } else if (word == "kangkong" || word == "pechay") {
    box.innerHTML = "Leafy greens: dry them well, wrap in a paper towel, and keep in the fridge.";
  } else {
    box.innerHTML = "No tip yet for that food. Try rice, egg, chicken, bread, banana, or kangkong.";
  }
}