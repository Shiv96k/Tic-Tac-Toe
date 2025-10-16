// Log a welcome message to the console when the page loads
console.log("Welcome to Tic Tac Toe");

// Audio files for background music, turn sound, and game over sound
let music = new Audio("music.mp3");       // Background music (optional)
let audioTurn = new Audio("ting.mp3");    // Sound played on each turn
let gameOverSound = new Audio("gameover.mp3"); // Sound played when someone wins

// Variables to keep track of the game
let turn = "X";          // Current turn: starts with "X"
let gameOver = false;    // Flag to check if the game has ended

// Function to change the turn from X to 0 or 0 to X
const changeTurn = () => {
  return turn === "X" ? "0" : "X";
};

// Function to check if someone has won the game
const checkWin = () => {
  // Get all the box text elements
  let boxtext = document.getElementsByClassName("boxtext");

  // All possible winning combinations (indices of boxes)
  let wins = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Left-to-right diagonal
    [2, 4, 6], // Right-to-left diagonal
  ];

  // Loop through all winning combinations
  wins.forEach((e) => {
    // Check if all three boxes in the combination have the same text and are not empty
    if (
      boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[0]].innerText !== ""
    ) {
      // Display the winner in the info panel
      document.querySelector(".info").innerText =
        boxtext[e[0]].innerText + " Won!";

      // Play the game over sound
      gameOverSound.play();
      music.play();

      // Set gameOver flag to true
      gameOver = true;

      // Display the winning GIF by expanding its width
      document.querySelector('.imgBox img').style.width = "200px";
    }
  });
};

// Main game logic: handle clicks on boxes
let boxes = document.getElementsByClassName("box"); // Get all boxes

Array.from(boxes).forEach((element) => {
  // Get the span inside the box to hold X or 0
  let boxtext = element.querySelector(".boxtext");

  // Add click event listener to each box
  element.addEventListener("click", () => {
    // Only allow input if the box is empty and game is not over
    if (boxtext.innerText === "" && !gameOver) {
      // Set the box text to the current turn (X or 0)
      boxtext.innerText = turn;

      // Change turn to the other player
      turn = changeTurn();

      // Play turn sound
      audioTurn.play();

      // Check if this move caused a win
      checkWin();

      // If game is not over, update the info panel for the next turn
      if (!gameOver) {
        document.getElementsByClassName("info")[0].innerText =
          "Turn for " + turn;
      }
    }
  });
});

// Reset button functionality
let reset = document.getElementById("reset"); // Get reset button

reset.addEventListener('click', () => {
    // Get all box texts and clear them
    let boxtext = document.querySelectorAll(".boxtext");
    Array.from(boxtext).forEach(box => {
        box.innerText = "";
    });

    // Reset turn to X
    turn = "X";

    // Reset game over flag
    gameOver = false;

    // Update info panel
    document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;

    // Hide the winning GIF
    document.querySelector('.imgBox img').style.width = "0";
});
