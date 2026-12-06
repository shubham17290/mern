function savetodb(data) {
  let internetspeed = math.floor(math.random() * 2 + 1);
  if (internetspeed > 2) {
    console.log(" your data was saved :");
  } else {
    console.log(" wake connection data is not saved");
  }
  console.log("your data was saved  : ", savetodb);
}
