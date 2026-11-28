// ITCS333 A3 starter — implement the to-do app per README.
// You may wrap everything in a DOMContentLoaded handler or an IIFE.
// Requirements: add / toggle-complete / delete / filter / counter,
// using event delegation on #todo-list.

// TODO: your code here
document.addEventListener('DOMContentLoaded', function() {
  let form = document.getElementById('todo-form');
  let input = document.getElementById('todo-input');
  let errorMsg = document.getElementById('error-msg');
  let list = document.getElementById('todo-list');
  let counter = document.getElementById('counter');

  function updateCounter() {
    let done = list.querySelectorAll('.completed').length;
    let left = list.children.length - done;
    counter.textContent = left + ' items left';
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let text = input.value.trim();

    if (text === '') {
      errorMsg.classList.remove('hidden');
      return;
    }
    errorMsg.classList.add('hidden');

    let li = document.createElement('li');
    let span = document.createElement('span');
    span.className = 'item-text';
    span.textContent = text;

    let btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.textContent = 'Delete';

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
    input.value = '';
    updateCounter();
  });

  list.addEventListener('click', function(e) {
    if (e.target.className === 'delete-btn') {
      list.removeChild(e.target.parentNode);
    } else if (e.target.className === 'item-text') {
      e.target.parentNode.classList.toggle('completed');   
    }
    updateCounter();
  });

});

