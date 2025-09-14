/*import {URL} from '../utils/config.js';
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
//getnews(URL);*/
import { URL } from '../utils/config.js';

export async function getnews(url) {
  try {
    // ✅ Use a proxy so GitHub Pages can fetch NewsAPI data
    const proxy = "https://api.allorigins.win/raw?url=";
    const response = await fetch(proxy + encodeURIComponent(url));

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data is", data);

    return data;
  } catch (error) {
    console.error("Error fetching news:", error);
    // Return safe fallback so app doesn’t crash
    return { articles: [] };
  }
}
