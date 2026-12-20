// Animazione della scena in home: telefono e scatola con parallasse leggera.
(function () {
  'use strict';

  var riduci = window.matchMedia('(prefers-reduced-motion: reduce)');

  function perId(id) {
    return document.getElementById(id);
  }

  function iniziaScena() {
    var scena = perId('scena');
    if (!scena) return;

    function sveglia() {
      if (scena.getAttribute('data-state') !== 'live') scena.setAttribute('data-state', 'live');
    }

    if (riduci.matches) {
      sveglia();
      return;
    }

    var immagini = scena.querySelectorAll('img');
    var attese = 0;
    var pronta = false;

    function avviaOsservazione() {
      if (pronta) return;
      pronta = true;
      if (typeof window.IntersectionObserver !== 'function') {
        sveglia();
        return;
      }
      new window.IntersectionObserver(function (voci) {
        if (voci[0] && voci[0].isIntersecting) sveglia();
      }, { threshold: 0.05 }).observe(scena);
    }

    function conta() {
      attese -= 1;
      if (attese <= 0) avviaOsservazione();
    }

    Array.prototype.forEach.call(immagini, function (img) {
      attese += 1;
      img.addEventListener('load', conta, { once: true });
      img.addEventListener('error', conta, { once: true });
    });

    if (!attese) {
      avviaOsservazione();
      return;
    }

    // Se le immagini sono già in cache gli eventi load/error potrebbero non arrivare.
    window.setTimeout(function () {
      if (attese <= 0) return;
      attese = 1;
      conta();
    }, 600);
  }

  function iniziaParallasse() {
    var scena = perId('scena');
    if (!scena) return;

    var tilt = scena.querySelector('.scene-tilt');
    var telefono = scena.querySelector('.scene-phone');
    var scatola = scena.querySelector('.scene-box');
    if (!tilt || !telefono) return;

    var fotogramma = 0;
    var tx = 0;
    var ty = 0;
    var px = 0;
    var py = 0;
    var attuale = { tx: 0, ty: 0, px: 0, py: 0 };

    function applica() {
      fotogramma = 0;
      attuale.tx += (tx - attuale.tx) * 0.08;
      attuale.ty += (ty - attuale.ty) * 0.08;
      attuale.px += (px - attuale.px) * 0.08;
      attuale.py += (py - attuale.py) * 0.08;
      tilt.style.setProperty('--tilt-x', attuale.tx.toFixed(2) + 'deg');
      tilt.style.setProperty('--tilt-y', attuale.ty.toFixed(2) + 'deg');
      telefono.style.setProperty('--px', attuale.px.toFixed(1) + 'px');
      telefono.style.setProperty('--py', attuale.py.toFixed(1) + 'px');
      if (scatola) {
        // la scatola è più avanti: si muove un po' di più, per dare profondità
        scatola.style.setProperty('--bx', (attuale.px * 1.6).toFixed(1) + 'px');
        scatola.style.setProperty('--by', (attuale.py * 1.6).toFixed(1) + 'px');
      }
      if (Math.abs(tx - attuale.tx) > 0.01 || Math.abs(ty - attuale.ty) > 0.01 ||
          Math.abs(px - attuale.px) > 0.1 || Math.abs(py - attuale.py) > 0.1) {
        fotogramma = window.requestAnimationFrame(applica);
      }
    }

    function spingi() {
      if (!fotogramma) fotogramma = window.requestAnimationFrame(applica);
    }

    window.addEventListener('pointermove', function (evento) {
      if (evento.pointerType === 'touch' || riduci.matches) return;
      var nx = Math.max(-1, Math.min(1, (evento.clientX / window.innerWidth) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, (evento.clientY / window.innerHeight) * 2 - 1));
      tx = -ny * 3.5;
      ty = nx * 5;
      px = nx * 9;
      py = ny * 7;
      spingi();
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      px = 0;
      py = 0;
      spingi();
    });
  }

  try { iniziaScena(); } catch (e) { /* animazione non essenziale */ }
  try { iniziaParallasse(); } catch (e) { /* animazione non essenziale */ }
}());
