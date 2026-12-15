// Approval step on the routing slip. All text lives in the HTML, so both languages share this file.
{
  const slip = document.querySelector('.slip');
  const part = name => slip.querySelector(`[data-part="${name}"]`);
  const show = state => {
    for (const el of slip.querySelectorAll('[data-when]')) {
      el.hidden = !el.dataset.when.split(' ').includes(state);
    }
  };
  part('yes').addEventListener('click', () => { show('approved'); part('again').focus({ preventScroll: true }); });
  part('no').addEventListener('click', () => { show('rejected'); part('again').focus({ preventScroll: true }); });
  part('again').addEventListener('click', () => { show('waiting'); part('yes').focus({ preventScroll: true }); });
  show('waiting');
}
