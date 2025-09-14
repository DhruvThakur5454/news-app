import { newsService } from "../services/news-service.js";

async function prepareNews(){
  const allNews=await newsService.readNews();
allNews.forEach(news=>printNews(news));
  console.log('All News are',allNews);
}
function printNews(news){
   const newsId= document.querySelector('#news');
  const colDiv = document.createElement('div');
  colDiv.className = 'col-4';
  const cardDiv = document.createElement('div');
  cardDiv.className='card';
  cardDiv.style.width='18rem';
  colDiv.appendChild(cardDiv);
  const img= document.createElement('img');
  img.src=news.image;
  img.className='card-img-top';
  cardDiv.appendChild(img);
  const carBody = document.createElement('div');
  carBody.className ='card-Body';
  cardDiv.appendChild(carBody);
 const h5 =document.createElement('h5');
 h5.className='card-title';
h5.innerText =news.title;
carBody.appendChild(h5);
const pTag=document.createElement('p');
pTag.innerText=news.desc;
pTag.className = 'card-text';
carBody.appendChild(pTag);
const aTag=document.createElement('a');
aTag.href=news.url;
aTag.className='btn btn-primary';
aTag.innerText ='Read more';
carBody.appendChild(aTag);
newsId.appendChild(colDiv);
}
prepareNews();