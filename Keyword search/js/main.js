function search() {
  var input, filter, ul, li;

  input = document.getElementById("myInput");
  filter = input.value.toUpperCase();
  ul = document.getElementById("myList");
  li = ul.getElementsByTagName("li");
  for(var i = 0; i < li.length; i++) {
    var a = li[i]
    var txtValue = a.textContent;
    if(txtValue.toUpperCase().indexOf(filter) != -1) {
      li[i].style.display = "block";
    } else {
      li[i].style.display = "none";
    }
  }
}