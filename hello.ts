//Types
let username:string = "Hari tane";
let isBetaUser:boolean = true;
let UserId:number = 56320402;

//Arrays
let topSellers:(string | number)[]  =["Laptop","Phone"];
topSellers.push(42);
//output : Laptop Phone 42

//functions
function calculateLoan(amount:number, rate:number):number{
    return (amount*rate)/12;
}

//objects
interface Employee{
    id:number;
    name:string;        //this is an interface a template for objects
    position?:string;
}

const EMJ321:Employee = {
    id:101,
    name:"Raghu",
    position:"Developer"
}


/*interface Employee{
    id:number;
    name:string;        //this is an interface a template for objects
    position?:string;   //this is now an optional property it doesn't matter either exist or not
}

const EMJ321:Employee = {
    id:101,
    name:"Raghu",
}*/

//Type aliases

//syntax
type color = String;
//example
let variant:color;
//more syntax examples
// type amount = number
// type label = string
// type check = boolean
// type Username = string
//let userOne:Username = "John Doe"

//restrictive aliases with literal types
type Role = "admin" | "moderator" | "user";

interface User{
    username: string;
    role:Role;
}
const adminuser:User={
    username:"admin",
    role:"admin"
}
const guestuser:User={
    username:"guest",
    role:"guest"//raised an error
}

//Enums
enum Subscription {
    Free = "free",
    Basic = "basic",
    Premium ="premium"
}
let userSubscription: Subscription = Subscription. Premium;
let userTwoSubscription: Subscription = Subscription. Trial;//raises an error

//Generics
//without generics
function echo1(arg : any):any{
    return arg;
}
const res=echo1(4.5)
//but TS won't know if it's string or a number
function echo2<T>(arg : T): T{
    return arg;
}
const res1 = echo2(78);
const res2 = echo2("hades")
