

let objarr=[{name:'rajat',age:23},{name:'sat',age:63},{name:'raja',age:23},{name:'Mohan',age:89}];

// age greater than 60

//['sat','Mohan'] 

let mapped = objarr.filter((e)=>{return e.age>60}).map((e)=>e.name);



console.log(mapped);