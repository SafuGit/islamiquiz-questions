import { renderHome, renderAddCategory, renderAddQuestion, renderList, renderCategories } from './components.js';

function getPath(){
  const hash = location.hash || '#/';
  return hash.replace(/^#/, '').replace(/\/+$/, '') || '/';
}

function route(){
  const path = getPath();
  const app = document.getElementById('app');
  if (!app) return;
  switch(path){
    case '/':
      renderHome(app); break;
    case '/add-category':
      renderAddCategory(app); break;
    case '/add-question':
      renderAddQuestion(app); break;
    case '/categories':
      renderCategories(app); break;
    case '/list':
      renderList(app); break;
    default:
      app.innerHTML = `<h2>Not found</h2><p>Route: ${path}</p>`;
  }
}

window.navigate = function(path){
  if (!path.startsWith('/')) path = '/' + path;
  location.hash = '#' + path;
};

window.initApp = function(){
  route();
  window.addEventListener('hashchange', route);
};
