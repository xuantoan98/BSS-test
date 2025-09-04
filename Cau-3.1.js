async function addToCart(variantId) {
  let loading = true;
  try {
    const data = {
      items: [
        {
          id: variantId,
          quantity: 1,
        }
      ]
    };

    await fetch(window.Shopify.routes.root + 'cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data),
    }).then(() => {
      console.log('Thêm sản phẩm thành công')
    }).catch((error) => {
      console.error('Xảy ra lỗi: ', error);
    });
    loading = false;
  } catch (error) {
    console.error(`Có lỗi xảy ra trong quá trình thêm sản phẩm: `, error);
  } finally {
    loading = false;
  }
}
