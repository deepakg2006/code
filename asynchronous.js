// function name(){
//     console.log("Hi my name is Jhon");
// }
// console.log("Hi");
// setTimeout(name,10000);
// console.log("end");

// let i = 1;
// const id = setInterval(() => {
//     if(i==6){
//         clearInterval(id);
//     }
//     else {
//         console.log(i);
//         i++;
//     }
// },2000)






// function startTime(){

//     let i=1;
// function add(){
//     document.getElementById("timer").innerHTML=i
   
//     i++;
// }
// const id=setInterval(add,1000);


// }


// //callback fuction which is passed as aruguments to another function:

// function order() {
//     console.log("ordering food");
// }

// function prepare(a)  {
//     setTimeout(()=>{
//         console.log("food is preparing");
//         a();
//     },5000)
// }

// function eating() {
//     console.log("eated");
// }

// order();
// (prepare(eating))



// const data = new Promise((resolve, reject) => {
//     reject("rejected");
// });

// data.then((result) => {
//         console.log(result);
//     })
//     .catch((err) => {
//         console.log(err);
//     });


//     fetch("https://dummyjson.com/products")
// .then((item)=>{
//     item.json().then((i)=>{
//         i.products.forEach((j)=>{
//             j.reviews.forEach((k)=>{
//                 console.log(k.comment);
//             });
//         });       
//         console.log(i);
//     });

// }).catch(()=>{

// })


// async await:

// async function fetchdata(){
//     try {
//         const datas = await fetch("https://dummyjson.com/products")
//     const response = await datas.json();
//     console.log(response);
        
//     } catch (error) {
//         console.log(error);
        
//     }
   

// }
// fetchdata()


//hoisting :

// javascript moves all its variables to top  of execution before executing (compile)

// ------> memory allocation phase
// ------> execution

let abc = 5;
console.log(abc);    // this is error because Cannot access 'abc' before initialization


// let const ----> TDZ (Temporal Dead Zone)
