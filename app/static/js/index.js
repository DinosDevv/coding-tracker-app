function toggle(item){
  var item_to_toggle = document.getElementById(item);
  var hidden;

  if(item_to_toggle.style.display == "none") hidden=false
  else hidden=true

  if (!hidden) item_to_toggle.style.display="block"
  else item_to_toggle.style.display="none"

}