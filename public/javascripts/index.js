const form = document.getElementById('searchForm');
const getPage = document.getElementById('getPage');
const pageButtons = document.querySelectorAll('.page-btn');

pageButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    getPage.value = e.target.dataset.page;
    form.submit();
  });
}); 