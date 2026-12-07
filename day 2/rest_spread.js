
// Rest operator
const price = [300, 400, 500, 600, 700];

const [p1, p2, p3] = price;
console.log(p1, p2, p3);

// Rest operator
const [x, y, ...pn] = price;

console.log(`${x} - ${typeof x}, ${y}`);
console.log(`${pn} - ${typeof pn}`);
console.log(typeof price);
console.log(typeof null);

// Spread operator
const [a, b, ...c] = price;

console.log(`${a} - ${typeof a}, ${b}`);
console.log(`${c} - ${typeof c}`);

const names = ["rachana", "punya"];

const new_names = [...names];

console.log(new_names);
console.log(names);
// adding, upadte, delete

const tasks = [

  { id: 1, title: "Task1", done: false },

  { id: 2, title: "Task2", done: true },

  { id: 3, title: "Task3", done: false },

  { id: 4, title: "Task4", done: true },

];

//adding

const new_tasks = [

  ...tasks,

  {

    id: 5,

    title: "Task5",

    done: false,

  },

];

console.log(new_tasks);


//delete

const filter_tasks = tasks.filter((t) => t.id !== 2);

console.log(filter_tasks);


//upadte

const updted = tasks.map((t) =>

    (

        t.id == 3 ? { ...t, done: true } : t

    ));

console.log(updted);




