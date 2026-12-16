const modal = document.querySelector('.modal');
const openButton = document.querySelector('.save-button');
const closeButton = document.querySelector('.modal__button');

openButton.addEventListener('click', () => modal.showModal());
closeButton.addEventListener('click', () => modal.close());
