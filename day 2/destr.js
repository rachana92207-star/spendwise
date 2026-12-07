// const tasks
const tasks={id:2,title:"task 2",done:false}

const {id, title,done}=tasks;
console.log(`${title},${done}`);
// arr
const marks =[50,55,60]
console.log(marks.length)
const [marks1, marks2, marks3]= marks;
console.log(`${marks1},${marks2},${marks3}`)
const [m1, ,m3]=marks;
console.log(`${m1}, ,${m3}`);

// function declaration
function getTotal(scores) {
    return scores.reduce((total, score) => total + score, 0);
}

// function expression
const getAverage = function (scores) {
    return getTotal(scores) / scores.length;
};

console.log(`total: ${getTotal(marks)}`);
console.log(`average: ${getAverage(marks)}`);
console.log(`has a mark below 50: ${marks.some((mark) => mark < 50)}`);
console.log(`all marks are passing: ${marks.every((mark) => mark >= 50)}`);
console.log(`includes 55: ${marks.includes(55)}`);

// fun para destructuring
const display=({email,present}) =>{
    console.log(`email is ${email} and present is ${present}`)
};
display({email: "john@example.com", present: true});
