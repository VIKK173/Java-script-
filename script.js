//Async/Await (API Example)//

 //async function getVivek(){

    //try {
      //  let res = await fetch("https://jsonplaceholder.typicode.com/users/1");
       // let data = await res.json ();
        //console.log("User:" , data);

   // }  catch (error) {
        //console.log ("Error:" , err);
    
   // }
//}

//getVivek();



// Closure //
//function counter() {
  //let count = 0;

  //return function () {
   // count++;
   // console.log(count);
  //};
//}

//let c = counter();
//c(); // 1
//c(); // 2




//Debounce Interview //


//function debounce(fn, delay) {
 // let timer;

 // return function (...args) {
   // clearTimeout(timer);
   // timer = setTimeout(() => {
    //  fn.apply(this, args);
    //}, delay);
 // };
//}

// Usage
//function search() {
  //console.log("Searching...");
//}

//let debouncedSearch = debounce(search, 1000);
//debouncedSearch();
//debouncedSearch();
//debouncedSearch();


//Promise.all (Parallel Execution)//

//function fetchA() {
  //return new Promise(res => setTimeout(() => res("A done"), 1000));
//}

//function fetchB() {
 // return new Promise(res => setTimeout(() => res("B done"), 2000));
//}

//async function test() {
 // let [a, b] = await Promise.all([fetchA(), fetchB()]);
 // console.log(a, b);
//}

//test();