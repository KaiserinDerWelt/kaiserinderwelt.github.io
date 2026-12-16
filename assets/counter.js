// Public visit counter in the footer. It stays hidden if the number cannot be loaded.
{
  const line = document.querySelector('.foot .visits');
  const endpoint = document.querySelector('script[data-goatcounter]').dataset.goatcounter;
  fetch(endpoint.replace(/count$/, 'counter/TOTAL.json'))
    .then(response => response.ok ? response.json() : Promise.reject())
    .then(data => {
      const total = Number(String(data.count).replace(/\D/g, ''));
      if (!total) return;
      line.querySelector('b').textContent = total.toLocaleString(document.documentElement.lang);
      line.hidden = false;
    })
    .catch(() => {});
}
