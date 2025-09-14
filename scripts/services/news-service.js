import News from "../models/news.js";
import { URL } from "../utils/config.js";
import { getnews } from "./api-client.js";


export const newsService ={
   async readNews(){
       // async this.readNews(){

        
const news= await getnews(URL);
console.log('News are',news.articles);
const allNews=[];
// for(let i=0;i<news.articles.length;i++){
//     const currentNews=news.articles[i];
//     const newsObject = new News(
//         currentNews['title'],
//         currentNews['description'],
//         currentNews['url'],
//         currentNews['urlToImage']
//     );
    
//     allNews.push(newsObject);}

// return news.articles.map(function(currentNews =>new News(currentNews['title'],
//     currentNews['description'],currentNews['url'],
//     currentNews['urlToImage']) );
return news.articles.map(currentNews => 
    new News(
        currentNews['title'],
        currentNews['description'],
        currentNews['url'],
        currentNews['urlToImage']
    )
);

//return allNews;
    },
    markRead(){

    },
    markReadLater(){

    }
}