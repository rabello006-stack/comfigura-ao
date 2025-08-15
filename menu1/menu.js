var menuItem = document.querySelectorAll('.item-menu');

  function selectiLink() {
    menuItem.forEach(function(item) {
      item.classList.remove('ativo');
      this.classList.add('ativo');
    });
  }
  menuItem.forEachfunction(item)
    item .addEventListener('click', selectiLink)
  

  var btnExp = document.getElementById('btn-expandir');
  var menuSide = document.querySelector('.menu-lateral');

  btnexpandir.addEventListener ('click', function() {
    menuLateral.classList.toggle('expandir');
  })