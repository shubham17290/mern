function MsgBox({ userName = "Guest", textColor = "black" }) {
  return <h1 style={{ color: textColor }}>Hello, {userName}</h1>;
}

export default MsgBox;
