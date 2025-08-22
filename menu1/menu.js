var menuItem = document.querySelectorAll('.item-menu');

  function selectiLink() {
    menuItem.forEach(function(item) {
      item.classList.remove('ativo');
    });
    this.classList.add('ativo');
  }
  menuItem.forEach(function(item)=>item.addEventListener
('click', selectiLink))


  
  var btnExp = document.getElementById('btn-expandir');
  var menuSide = document.querySelector('.menu-lateral');

  btnExp.addEventListener('click', function() {
    menuSide.classList.toggle('expandir');
  });