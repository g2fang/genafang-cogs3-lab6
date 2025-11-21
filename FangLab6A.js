alert("WEDDING PLANNER");
let guests = parseInt(prompt("enter number of guest:"));
let tables = parseInt(prompt("enter number of tables:"));

let even = Math.floor(guests / tables);
let remain = guests % tables;

let base = tables - remain;

let message = "Your " + guests + " guests will we seated as follows: ";

if(remain > 0){
    message += remain + " tables of "  + (even + 1);
}

if (base > 0){
    if(remain > 0)
        message += " and ";
    message += base + " tables of " + even;
}