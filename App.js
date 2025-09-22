import React, { useState, useEffect } from "react";

const clickSound = new Audio("https://www.soundjay.com/button/beep-07.wav");

function App() {
  const [screen, setScreen] = useState("menu");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [playerName, setPlayerName] = useState("");
  const [level, setLevel] = useState(1);
  const [points, setPoints] = useState([]);
  const [lives, setLives] = useState(3);

  const createPoint = () => {
    const id = Date.now();
    const x = Math.random() * 760;
    const y = Math.random() * 560;
    const colors = ["yellow", "orange", "red", "green", "blue"];
    const values = [1, 2, 3, 5, 1];
    const index = Math.floor(Math.random() * colors.length);
    setPoints((prev) => [...prev, { id, x, y, color: colors[index], value: values[index] }]);
    setTimeout(() => {
      setPoints((prev) => prev.filter((p) => p.id !== id));
    }, Math.max(500, 2000 - level * 200));
  };

  useEffect(() => {
    if (screen !== "game") return;

    setScore(0);
    setTime(30);
    setLevel(1);
    setLives(3);
    setPoints([]);

    const timerId = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          setLevel((lvl) => lvl + 1);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [screen]);

  useEffect(() => {
    if (screen !== "game") return;

    const interval = setInterval(() => {
      createPoint();
    }, Math.max(200, 1000 - level * 100));

    return () => clearInterval(interval);
  }, [screen, level]);

  const handlePointClick = (id, value, color) => {
    if (color === "red") {
      setLives((prev) => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          setPoints((prevPoints) => prevPoints.filter((p) => p.color !== "red"));
          setScreen("end");
        }
        return newLives;
      });
    } else {
      setScore((prev) => prev + value);
    }

    setPoints((prev) => prev.filter((p) => p.id !== id));
    clickSound.currentTime = 0;
    clickSound.play();
  };

  const containerStyle = {
    width: "800px",
    height: "600px",
    border: "3px solid #fff",
    background: "#222",
    position: "relative",
    overflow: "hidden",
    margin: "50px auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
    flexDirection: "column",
    textAlign: "center",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    fontSize: "18px",
    cursor: "pointer",
    border: "none",
    borderRadius: "5px",
    background: "#ffcc00",
    color: "#000",
  };

  const inputStyle = {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    marginTop: "10px",
  };

  const scoreTimerStyle = {
    position: "absolute",
    fontSize: "24px",
  };

  const gameAreaStyle = {
    width: "100%",
    height: "100%",
    position: "relative",
  };

  const pointStyle = (color) => ({
    position: "absolute",
    width: "40px",
    height: "40px",
    background: color,
    borderRadius: "50%",
    cursor: "pointer",
    transition: "transform 0.1s",
  });

  return (
    <div style={containerStyle}>
      {screen === "menu" && (
        <>
          <h1>🎮 Jogo Arcade ExpoDev</h1>
          <button style={buttonStyle} onClick={() => setScreen("name")}>Jogar</button>
          <button style={buttonStyle} onClick={() => setScreen("howto")}>Como Jogar</button>
        </>
      )}

      {screen === "howto" && (
        <>
          <h2>Como Jogar</h2>
          <p>Clique nos pontos coloridos que aparecem na tela para ganhar pontos!</p>
          <p>Evite clicar nos pontos vermelhos — eles tiram vidas!</p>
          <p>Você tem 3 vidas. Ao perder todas, o jogo termina.</p>
          <button style={buttonStyle} onClick={() => setScreen("menu")}>Voltar</button>
        </>
      )}

      {screen === "name" && (
        <>
          <h2>Digite seu nome:</h2>
          <input
            style={inputStyle}
            type="text"
            placeholder="Seu nome aqui"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
          />
          <button style={buttonStyle} onClick={() => setScreen("game")}>Começar</button>
        </>
      )}

      {screen === "game" && (
        <>
          <div style={{ ...scoreTimerStyle, top: "10px", left: "10px" }}>
            Pontuação: {score} | Nível: {level}
          </div>
          <div style={{ ...scoreTimerStyle, top: "10px", right: "10px" }}>
            Tempo: {time}
          </div>
          <div style={{ ...scoreTimerStyle, bottom: "10px", left: "10px" }}>
            Vidas: {lives}
          </div>
          <div style={gameAreaStyle}>
            {points.map((p) => (
              <div
                key={p.id}
                style={{ ...pointStyle(p.color), left: p.x, top: p.y }}
                onClick={() => handlePointClick(p.id, p.value, p.color)}
              />
            ))}
          </div>
        </>
      )}

      {screen === "end" && (
        <>
          <h2>Fim de Jogo!</h2>
          <p>{playerName || "Jogador"}, sua pontuação final foi: {score}</p>
          <button style={buttonStyle} onClick={() => setScreen("menu")}>Reiniciar</button>
        </>
      )}
    </div>
  );
}

export default App;