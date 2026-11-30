const student = {
  name: "shubham",
  age: 22,
  eng: 99,
  math: 99,
  phy: 97,
  getAvg() {
    console.log(this);
    let avg = (this.eng + this.math + this.phy) / 3;
    console.log(avg);
    console.log(`${this.name} got the avg marks = ${avg}`);
  }
};
function getAvg() {
  console.log(this);
}
