// Public visit counter in the footer. It stays hidden below the minimum or if the number cannot be loaded.
{
  const MINIMUM = 500;
  const line = document.querySelector('.foot .visits');
  const endpoint = document.querySelector('script[data-goatcounter]').dataset.goatcounter;
  fetch(endpoint.replace(/count$/, 'counter/TOTAL.json'))
    .then(response => response.ok ? response.json() : Promise.reject())
    .then(data => {
      const total = Number(String(data.count).replace(/\D/g, ''));
      if (total < MINIMUM) return;
      line.querySelector('b').textContent = total.toLocaleString(document.documentElement.lang);
      line.hidden = false;
    })
    .catch(() => {});
}
