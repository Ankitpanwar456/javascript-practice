// this call apply bind
// this:class object method
// strict mode vs non strict mode
// "use strict"
// global object:In window it is called window, in node js it is called global
// globalThis points to global object of the environment
// this keyword in global scope:Node.js me empty object {} , in browser it  will be point to global object


// normal function: non strict mode,this will point to global object
// normal function: strict mode,this will point to undefined
// "use strict"
// function greet()
// {
//     console.log(this)
// }
// greet() // output:undefined

// console.log(this)


// function

// const user1={
//     name:"Ankit",
//     age:30,
//     greet:function()
//     {
//         console.log(`hi ${this.name}`);
//     }
// }

// const user2={
//     name:"Rohit",
//     age:30,
//     greet:user1.greet()
// }

// user1.greet();
// user2.greet();









// hamare pass 100 object he toh 100 baar greet() function likhna padega lekin toh ek problem he
// hame code ko copy nahi krna he jitna hum clean code likhnege utna achha hoga
 console.log("ye toh strict mode me bhi chal raha he")
"use strict"

function greet()
{
    console.log(`hi ${this.name}`);
}

const user={
    name:"Rohit",
    age:30,
    // yanha greet function likhna he lekin yeh toh problem he

}

const user1={
    name:"Mohit",
    age:30,
    // yanha greet function likhna he lekin yeh toh problem he

}

const user2={
    name:"sohit",
    age:100,
    // yanha greet function likhna he lekin yeh toh problem he
}

const user3={
    name:"Rohit-patel",
    age:30,
    // yanha greet function likhna he lekin yeh toh problem he
}

// user3.greet(); 
//hame greet function ko is prakar se call nahi kar skte he 
// iske liye hum call method ka use karenge
// greet.call(user1);    //1. user1.greet function select hua.
                      // 2. .call(user2) execute hua.
                      //   3. JavaScript ne function ke andar this ko user2 set kar diya.
                      //   4. this.name ne user2.name access kiya.
                      //   5. Output Hello Rahul aaya.
                    //    call he hum greet.call(user1) ye user wan this ki jagah le leta 
                    
                    // greet.call("first parameter hmra this rageha " ,"yanha hum argument pass kar skte he")
// console.log("abhi hum increament tak pahuch chukke he")
//                     function increament(value)
//                     {    
//                         this.age+=value
//                         console.log(this.age);
//                     }


//                     increament.call(user2,100)  Nahi bhai! call() original object ko change nahi karta. Ye sirf function ke execution ke liye this ko us object se set karta hai.


                     // Apply method 
                      function increament(value,name)
                    {    
                        this.age+=value;
                        this.name=name;
                        console.log(this.age);
                    }


                    increament.apply(user2,[100,"dekh ankit"])   // apply method argument ko array ke form me bhejti he - call() → arguments individually pass karta hai.
// - apply() → arguments array ke andar pass karta hai.