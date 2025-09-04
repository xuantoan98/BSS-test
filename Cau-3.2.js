// Dựa trên html đã phát triển ở câu 1.1
// Cần thêm icon close bằng cấp với icon hamburger để handle việc ẩn hiện

function toggleButtonMenu() {
  const btnHamburger = document.querySelector('.icon-hamburger');
  const menuMobile = document.querySelector('.menu-mobile');

  if (!btnHamburger || !menuMobile) return;

  btnHamburger.addEventListener('click', () => {
    if(btnHamburger?.classList.contains('open-menu-mobile')) {
      btnHamburger?.classList.remove('open-menu-mobile');
      menuMobile?.classList.remove('open');
    } else {
      btnHamburger?.classList.add('open-menu-mobile');
      menuMobile?.classList.add('open');
    }
  });
}

// Giả định html của cart count có Id là minicart-count
async function updateCartCountHeader() {
  let loading = true;
  try {
    await fetch(window.Shopify.routes.root + 'cart')
    .then(response => response.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const cartCount = parseInt(doc.querySelector('#minicart-count').innerHTML);

      if (cartCount === 0) {
        document.querySelector('#minicart-count').classList.add('hidden')
      } else {
        document.querySelector('#minicart-count').classList.remove('hidden');
        document.querySelector('#minicart-count').innerHTML = cartCount;
      }
    });

    loading = false;
  } catch (error) {
    console.error(`Xảy ra lỗi: `, error);
  } finally {
    loading = false;
  }
}

toggleButtonMenu();