const scriptURL = 'https://script.google.com/macros/s/AKfycbwLlzjMRl8UplKoPdZwCsMZ0kfYYHpOgLLa2A7rLvAJSF1Q1CbkHo6EDoqDgpVlwqsU/exec';
    const form = document.forms['submit-to-google-sheet'];
    const status = document.getElementById('status');

    form.addEventListener('submit', e => {
      e.preventDefault();

      const Nama = document.getElementById('Nama').value.trim();
      const Pesan = document.getElementById('Pesan').value.trim();

      if (!Nama || !Pesan) {
        alert('Jangan Kosong!');
        return;
      }

      // Tampilkan status loading
      status.textContent = '⏳ Mengirim data...';

      fetch(scriptURL, { method: 'POST', body: new FormData(form) })
        .then(response => {
          if (response.ok) {
            status.textContent = '✅ Pesan berhasil dikirim!';
            form.reset(); // Kosongkan input
          } else {
            status.textContent = '❌ Gagal mengirim data.';
          }
        })
        .catch(error => {
          console.error('Error!', error.message);
          status.textContent = '⚠️ Terjadi kesalahan.';
        });
    });
