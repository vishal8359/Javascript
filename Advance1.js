//Callback functions

function getData(dataId, getNextData){

    setTimeout(() => {

        console.log("data", dataId);
        if(getNextData){
            getNextData();
        }
    }, 2000);        //2000ms
}

//both print simultaniously after two seconds
// getData(1);
// getData(2);

//call backs - one by one printing of data id's
//call back hell -- but these are very unappropriate to write 
// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4);
//         });
//     });
// });

//Promises -- Always put in a function as it behaves like a variable

// let promise = new Promise((resolve, reject) => {

//     console.log("There is a promise.");
//     resolve("Everything i s");
// });

// //if promise is fullfilled - .then
// promise.then(() => {
//     console.log("promise fullfilled.");
// });

// //if there is an error - .catch
// promise.catch(() => {
//     console.log("rejected");
// });

function getData2(dataId, getNextData){

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
            if(getNextData){
                getNextData();
            }
        }, 2000);
    });
}

// //Promise Chaining
// getData2(1)
//     .then((res) => {
//         return getData2(2);
//     })
//     .then((res) => {
//         return getData2(3);
//     })
//     .then((res) => {
//         return getData2(4);
//     })


//Asyn await - always inside a function
(async function getAllData() {
    await getData2(1);
    await getData2(2);
    await getData2(3);
})();