/*import News from "../models/news.js";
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
}*/
import News from "../models/news.js";
import { URL } from "../utils/config.js";
import { getnews } from "./api-client.js";

export const newsService = {
  async readNews() {
    try {
      const news = await getnews(URL);
      console.log("Full API response:", news);

      if (!news || !news.articles) {
        console.error("No articles found. API returned:", news);
        return []; // prevent crash
      }

      return news.articles.map(currentNews =>
        new News(
          currentNews?.title || "No Title",
          currentNews?.description || "No description available",
          currentNews?.url || "#",
          currentNews?.urlToImage || "https://via.placeholder.com/300x200?text=No+Image"
        )
      );
    } catch (error) {
      console.error("Error while reading news:", error);
      return [];
    }
  },

  markRead(newsItem) {
    newsItem.isRead = true;
  },

  markReadLater(newsItem) {
    newsItem.isReadLater = true;
  }
};
