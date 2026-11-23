// let arr1=[{k:1,p:2},{l:0},{ww:10}];

// console.log(arr1.reduce(f1,{}));

// function f1(acc, currV)
// {
//     for(let key in currV)
//     {
//         acc[key]=currV[key]
//     }
//     //console.log(currV);
//     return acc;
// }



// let arr =[1,2,3,4,5,6];

// let sum=0;

// let totSum = arr.reduce(fn,0);

// function fn(acc,e)
// {
//     acc=acc+e;
//     return acc;
// }
// console.log(totSum);


// let fr=[1,2,3,4,5,71,181,1,2,3,4,38,2,2,9,0,1];

// let mp1= new Map();

// let ans =fr.reduce(mpf,mp1);
// console.log(ans);

// function mpf(acc,e)
// {
    
//     if(acc.has(e))
//     {
//         acc.set(e,acc.get(e)+1);
//     }
//     else
//     {
//           acc.set(e,1);
//     }

//     return acc;

// }




// let sarr=['a','b','c','ayyaya','llkfdsasdfgh','098765'];



function sum(a,b)
{
    console.log("sum");
    return a+b;
}
function diff(a,b)
{
    console.log("diff");
    return a-b;
}
function mul(a,b)
{
    console.log("mul");
    return a*b;
}
function div(a,b)
{
    console.log("div");
    return a/b;
}


function calc(a,b,fn)
{
    return fn(a,b);
}


console.log(calc(1,10,mul));




function retf()
{  
    let p = function  kk(){
      let k=10;
     console.log('Ret func', k);
     return 100;
    };

    return p;
}

let ret = retf();

console.log(ret())
