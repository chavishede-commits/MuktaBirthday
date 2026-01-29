function techJoke(){
  show("You pretending you don’t get it… then solving it in 2 minutes.");
}

function madridJoke(){
  show("You supporting Madrid like it’s a personal responsibility 🤍");
}

function f1Joke(){
  show("Race day = don’t disturb unless it’s important 🏎️");
}

function youJoke(){
  show("Calm. Petite. Low-key powerful.");
}

function reveal(){
  document.getElementById("secret").innerText =
    "This part is only for you. You matter more than you realise.";
}

function show(text){
  document.getElementById("joke").innerText = text;
}
