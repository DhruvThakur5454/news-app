import {URL} from '../utils/config.js';
export async function getnews (URL){
    try{
const response =await fetch(URL);
const data =await response.json();
console.log('Data is',data);
return data;
}
catch(error){
    throw error;
}
/*const promise = fetch(URL);
console.log('Promise is',promise);
promise.then(function (response){
    const pr=response.json();
    pr.then(function(data){
        console.log('Data Rec', data);

    }).catch(function(error){
        console.log('Invalid JSON',error);
    })

}).catch(function (error){
    console.log('Error During Fetch News',error);

}
)*/
}
//getnews(URL);