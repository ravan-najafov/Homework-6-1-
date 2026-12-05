// Домашнее задание 6. Книжная полка
const books = [
  { title: 'Хоббит', author: 'Толкин' },
  { title: 'Маленький принц', author: 'Сент-Экзюпери' },
  { title: 'Алиса в Стране чудес', author: 'Кэрролл' }
];
console.log('Старт! Файл подключён');
// DOM-код пишите здесь. Условия — в слайдах ДЗ.

const libraryTitle= document.querySelector('#library-title');
libraryTitle.textContent='Моя библиотека';
libraryTitle.classList.add('ready');

const libraryDescription= document.querySelector('#library-description');
libraryDescription.textContent='Книги для следующего приключения';

const libraryLink = document.querySelector('#library-link');
libraryLink.textContent='Посмотреть книги';
libraryLink.href= '#books';

const booksSection=document.querySelector('#books');
const bookCount=document.querySelector('#book-count');

function renderBooks(list){
  booksSection.replaceChildren();

  for(const book of list){
    const card=document.createElement('article');
    card.classList.add('hero-card');

    const title=document.createElement('h3');
    title.textContent=book.title;

    const author=document.createElement('p');
    author.textContent=book.author;

    card.append(title, author);
    booksSection.append(card);
  }
  bookCount.textContent=booksSection.querySelectorAll('.hero-card').length;
}

document.querySelector('#book-placeholder').remove();

renderBooks(books);
console.log(document.querySelectorAll('.hero-card').length, bookCount.textContent); 

renderBooks(books);
console.log(document.querySelectorAll('.hero-card').length, bookCount.textContent); 

renderBooks([]);
console.log(document.querySelectorAll('.hero-card').length, bookCount.textContent); 

renderBooks([{ title: 'Мастер и Маргарита', author: 'Булгаков' }]);
console.log(document.querySelector('.hero-card h3').textContent); 

console.log(books.length); 