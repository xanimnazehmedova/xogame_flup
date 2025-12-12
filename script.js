// $(document).ready(function() {
//   const $cells = $(".cell");
//   const $desc = $("#desc");
//   const $resetBtn = $("#reset");
//   let turn = "X";
//   let board = Array(9).fill(null);

//   function checkWinner() {
//     const win = [
//       [0,1,2],[3,4,5],[6,7,8],
//       [0,3,6],[1,4,7],[2,5,8],
//       [0,4,8],[2,4,6]
//     ];
//     return win.some(pattern => {
//       const [a,b,c] = pattern;
//       return board[a] && board[a] === board[b] && board[a] === board[c];
//     });
//   }

//   $cells.on("click", function() {
//     const index = $(this).data("index");
//     if (!board[index]) {
//       board[index] = turn;
//       $(this).text(turn);

//       if (checkWinner()) {
//         $desc.text(`${turn} qalib oldu! `);
//         $cells.css("pointer-events", "none");
//       } else if (board.every(Boolean)) {
//         $desc.text("berabere");
//       } else {
//         turn = turn === "X" ? "O" : "X";
//         $desc.text(`sira ${turn}-dadir`);
//       }
//     }
//   });

//   $resetBtn.on("click", function() {
//     board.fill(null);
//     $cells.text("").css("pointer-events", "auto");
//     turn = "X";
//     $desc.text("basla!");
//   });

// });

$(function () {
  const $cells = $(".cell");
  const $desc = $("#desc");
  const $resetBtn = $("#reset");

  let board = Array(9).fill(null);

  $cells.on("click", function () {
    const index = $(this).data("index");

    if (!board[index]) {
      board[index] = "X";
      $(this).text("X");

      if (checkWinner("X")) {
        return finish("User qalib");
      }
      if (board.every(Boolean)) {
        return finish("berabere");
      }

      const move = bestMove(board);
      board[move] = "O";
      $cells.eq(move).text("O");

      if (checkWinner("O")) {
        return finish("Komp qalib ");
      }
      if (board.every(Boolean)) {
        return finish("berabere");
      }
    }
  });

  $resetBtn.on("click", function () {
    board.fill(null);
    $cells.text("").css("pointer-events", "auto");
    $desc.text("Başla!");
  });

  function checkWinner(player) {
    const wins = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    return wins.some(
      ([a, b, c]) =>
        board[a] === player && board[b] === player && board[c] === player
    );
  }

  function finish(msg) {
    $desc.text(msg);
    $cells.css("pointer-events", "none");
  }

  function bestMove(b) {
    for (let i = 0; i < b.length; i++) {
      if (!b[i]) {
        b[i] = "O";
        if (checkWinner("O")) {
          b[i] = null;
          return i;
        }
        b[i] = null;
      }
    }

    for (let i = 0; i < b.length; i++) {
      if (!b[i]) {
        b[i] = "X";
        if (checkWinner("X")) {
          b[i] = null;
          return i;
        }
        b[i] = null;
      }
    }
    for (let i = 0; i < b.length; i++) {
      if (!b[i]) {
        return i; 
      }
    }
  }
});
