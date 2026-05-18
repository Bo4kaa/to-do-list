const input = document.querySelector('#title'),
      btn = document.querySelector('#create'),
      list = document.querySelector('#list');
let yes , no;
let cards = [
];

function renderItem(object) {
  let element = document.createElement('li')
  element.classList.add('list-group-item','d-flex','justify-content-between', 'align-items-center')
  element.innerHTML =
  ` <span class="${object.done?'text-decoration-line-through': ''}">${object.title} </span>
    <span>
      <span id="yes" class="btn btn-small btn-${object.done ? 'warning': 'success'}" onclick data-done= '${object.id}'>&check;</span>
      <span id="no" class="btn btn-small btn-danger" onclick data-remove= '${object.id}'>&times;</span>
    </span>
  `
list.append(element)

const done = document.querySelector(`[data-done="${object.id}"]`),
      remove = document.querySelector(`[data-remove="${object.id}"]`);

  done.onclick = function () {
    cards.map (item => item.id === object.id ? item.done = !item.done: item)
    reRenderList()
  }
  remove.onclick = function () {
    cards = cards.filter(item => item.id !== object.id)
    reRenderList()
  }

}

function reRenderList(){
  list.innerHTML = ''
  for(i = 0; i < cards.length; i++) {
    renderItem(cards[i])
  }
}

function itemCards() {
  if(input.value == 0) {
    return 
  } 
   
  const item = {
    title: input.value.trim(),
    id: new Date().getTime(),
    done: false,
  }
  cards.push(item)
}

btn.addEventListener('click', () => {
  itemCards()
  reRenderList()
  input.value = ''
  
}) 

window.addEventListener('keydown', (e) => {
  if(e.code === 'Enter') {
    itemCards()
    reRenderList()
    input.value = ''
  }
}) 