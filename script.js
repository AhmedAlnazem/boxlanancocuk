const checklist = document.querySelector('#checklist');

if (checklist) {
  checklist.addEventListener('change', (event) => {
    const item = event.target.closest('label');

    if (!item) {
      return;
    }

    item.classList.toggle('done', event.target.checked);
  });
}
