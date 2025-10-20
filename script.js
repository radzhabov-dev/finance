// Minimal interactivity (buttons currently visual-only)
document.querySelectorAll('.primary, .ghost, .add').forEach(btn=>{
  btn.addEventListener('click', ()=>{ alert('Эта демо-страница — для отображения макета.'); })
});
