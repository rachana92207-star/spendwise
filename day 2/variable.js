//variable to store student name
let name = "rachana";
let marks = 98;
let age = 19;
console.log(name, marks, age);

// let name ="rachana";
// string literals
console.log(
  `my name is ${name} and my marks are ${marks} and my age is ${age}`,
);
// change name
name = "punya";
console.log(name);
/*
const : we can not change the value of const variable
we can not declare const variable without initialization
*/
const PI = 3.14;
console.log(`the value of PI is ${PI}`);
// add two numbers
const add = (a, b) => {
  console.log(`${a + b}`);
};
add(22, 9);
add(7, 37);
// if we have only one parameter then no need to use ()
const printname= name=>`my name is: ${name}`
console.log(printname("rashmi"))
// to use array methods
const numbers = [1, 2, 3, 4, 5];
console.log(numbers.map((num) => num * 2));
// to store some data using array methods
const std_marks =[98, 87, 76, 65, 54];
console.log(std_marks);
const std_name=["rachana","punya"];
console.log(std_name[0]);
// to create an object

// const tasks
const tasks=[
{id:1,title:"task 1",done:true},
{id:2,title:"task 2",done:false}
]
// map
const new_tasks=tasks.map((t)=>{
  return t.title
})
console.log(new_tasks)
// filter
const completed_tasks=tasks.filter((t)=>{
  return t.done===true
})
console.log(completed_tasks)
// find
const task=tasks.find((t)=>{
  return t.id===1
})
console.log(task)
