actor {
  var highScore = 0;

  public shared ({ caller }) func updateHighScore(newScore : Nat) : async () {
    if (newScore > highScore) {
      highScore := newScore;
    };
  };

  public query ({ caller }) func getHighScore() : async Nat {
    highScore;
  };
};
