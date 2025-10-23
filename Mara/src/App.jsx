import React, { useState, useEffect } from 'react';

function GlobalStyles() {
  return (
    <style>{`
      /* Reset dasar & Font */
      body {
        font-family: sans-serif;
        background-color: #f7fafc; /* bg-gray-100 */
        margin: 0;
      }
      
      .app-container {
        min-height: 100vh;
      }

      /* Styling Navigasi */
      .app-nav {
        background-color: #3182ce; /* bg-blue-600 */
        padding: 1rem; /* p-4 */
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); /* shadow-lg */
      }
      
      .nav-content {
        max-width: 56rem; /* max-w-4xl */
        margin-left: auto;
        margin-right: auto;
        display: flex;
        justify-content: center;
        column-gap: 1rem; /* space-x-4 */
      }
      
      .nav-button {
        padding: 0.75rem; /* p-3 */
        border-radius: 0.5rem; /* rounded-lg */
        font-weight: 600; /* font-semibold */
        transition: all 0.2s ease-in-out; /* transition duration-200 */
        border: none;
        cursor: pointer;
      }
      
      .nav-button.active {
        background-color: #2b6cb0; /* bg-blue-700 */
        color: white; /* text-white */
        box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06); /* shadow-inner */
      }
      
      .nav-button.inactive {
        background-color: white; /* bg-white */
        color: #3182ce; /* text-blue-700 */
        box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); /* shadow */
      }
      
      .nav-button.inactive:hover {
        background-color: #f0f9ff; /* hover:bg-blue-50 */
      }
      
      /* Konten Halaman Utama */
      .app-main {
        max-width: 56rem; /* max-w-4xl */
        margin-left: auto;
        margin-right: auto;
        padding: 1.5rem; /* p-6 */
      }
      
      .page-card {
        padding: 1.5rem; /* p-6 */
        background-color: white; /* bg-white */
        border-radius: 0.5rem; /* rounded-lg */
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* shadow-md */
      }
      
      /* Judul dan Teks */
      .page-title-blue {
        font-size: 1.875rem; /* text-3xl */
        font-weight: 700; /* font-bold */
        margin-bottom: 1rem; /* mb-4 */
        color: #2b6cb0; /* text-blue-700 */
      }
      
      .page-title-green {
        font-size: 1.875rem; /* text-3xl */
        font-weight: 700; /* font-bold */
        margin-bottom: 1rem; /* mb-4 */
        color: #2f855a; /* text-green-700 */
      }
      
      .page-description {
        margin-bottom: 0.75rem; /* mb-3 */
        color: #4a5568; /* text-gray-700 */
      }
      
      /* Elemen Form */
      .text-input {
        border: 2px solid #e2e8f0; /* border-2 border-gray-300 */
        padding: 0.5rem; /* p-2 */
        border-radius: 0.25rem; /* rounded */
        width: 100%; /* w-full */
        box-sizing: border-box; /* Untuk padding agar tidak overflow */
      }
      
      .text-input:focus {
        border-color: #3182ce; /* focus:border-blue-500 */
        outline: none; /* focus:outline-none */
      }
      
      /* Komponen DisplayInput */
      .display-box {
        margin-top: 1rem; /* mt-4 */
        padding: 1rem; /* p-4 */
        background-color: #f7fafc; /* bg-gray-100 */
        border-radius: 0.5rem; /* rounded-lg */
      }
      
      .display-box-title {
        font-weight: 600; /* font-semibold */
        font-size: 1.125rem; /* text-lg */
        color: #2d3748; /* text-gray-800 */
      }
      
      .display-box-content {
        color: #718096; /* text-gray-600 */
      }
      
      .display-box-data {
        margin-left: 0.5rem; /* ml-2 */
        color: #3182ce; /* text-blue-600 */
        font-size: 1.25rem; /* text-xl */
        font-weight: 700; /* strong adalah bold by default */
      }
      
      /* Halaman Lifecycle */
      .counter-box {
        padding: 1.5rem; /* p-6 */
        background-color: #f0fff4; /* bg-green-50 */
        border-radius: 0.5rem; /* rounded-lg */
        text-align: center; /* text-center */
      }
      
      .counter-display {
        font-size: 4rem; /* text-6xl */
        font-weight: 700; /* font-bold */
        color: #38a169; /* text-green-600 */
      }
      
      .counter-button {
        width: 100%; /* w-full */
        margin-top: 1rem; /* mt-4 */
        background-color: #48bb78; /* bg-green-500 */
        color: white; /* text-white */
        padding: 0.75rem; /* p-3 */
        border-radius: 0.5rem; /* rounded-lg */
        font-size: 1.125rem; /* text-lg */
        font-weight: 600; /* font-semibold */
        border: none;
        cursor: pointer;
        transition: background-color 0.2s ease-in-out; /* transition duration-200 */
        box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); /* shadow */
      }
      
      .counter-button:hover {
        background-color: #38a169; /* hover:bg-green-600 */
      }
      
      .info-box {
        margin-top: 1.5rem; /* mt-6 */
        font-size: 0.875rem; /* text-sm */
        color: #718096; /* text-gray-600 */
      }

      .info-box p {
         margin-bottom: 0.5rem; /* space-y-2 */
      }
      
    `}</style>
  );
}


function HomePage() {
  const [text, setText] = useState('');

  return (
    <div className="page-card">
      <h2 className="page-title-blue">Halaman Utama</h2>
      <p className="page-description">
        Gunakan input di bawah ini untuk mendemonstrasikan <strong>State</strong> (mengelola input) 
        dan <strong>Props</strong> (mengirim data ke komponen anak).
      </p>
      
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="text-input"
        placeholder="Ketik sesuatu di sini..."
      />
      
      <DisplayInput data={text} />
    </div>
  );
}

function DisplayInput({ data }) {
  return (
    <div className="display-box">
      <h3 className="display-box-title">Komponen Anak (DisplayInput)</h3>
      <p className="display-box-content">
        Data yang diterima dari props: 
        <strong className="display-box-data">{data || '(kosong)'}</strong>
      </p>
    </div>
  );
}

function LifecycleDemoPage() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log('EFEK MOUNT: Komponen LifecycleDemoPage telah di-mount.');
    document.title = `Demo Lifecycle`;
    return () => {
      console.log('EFEK UNMOUNT: Komponen LifecycleDemoPage akan di-unmount.');
      document.title = `Aplikasi React`;
    };
  }, []);

  useEffect(() => {
    if (counter > 0) {
      console.log(`EFEK UPDATE: Nilai counter berubah menjadi ${counter}.`);
      document.title = `Counter: ${counter}`;
    }
  }, [counter]);

  return (
    <div className="page-card">
      <h2 className="page-title-green">Demo Lifecycle & Hooks</h2>
      <p className="page-description">
        Buka konsol (Tekan F12) untuk melihat log dari <code>useEffect</code> 
        yang mensimulasikan lifecycle.
      </p>
      
      <div className="counter-box">
        <h3 className="counter-display">{counter}</h3>
        <button
          onClick={() => setCounter(c => c + 1)}
          className="counter-button"
        >
          Tambah Counter
        </button>
      </div>
      
      <div className="info-box">
        <p><strong>Penjelasan (Lihat Konsol):</strong></p>
        <p><strong>- `EFEK MOUNT`</strong>: Muncul sekali saat halaman ini pertama kali dimuat.</p>
        <p><strong>- `EFEK UPDATE`</strong>: Muncul setiap kali Anda mengklik tombol "Tambah Counter".</p>
        <p><strong>- `EFEK UNMOUNT`</strong>: Muncul saat Anda pindah kembali ke "Halaman Utama".</p>
      </div>
    </div>
  );
}

function App() {
  const [page, setPage] = useState('home'); 
  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'lifecycle':
        return <LifecycleDemoPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app-container">
      <GlobalStyles />

      <nav className="app-nav">
        <div className="nav-content">
          <button
            onClick={() => setPage('home')}
            className={`nav-button ${page === 'home' ? 'active' : 'inactive'}`}
          >

          </button>
          <button
            onClick={() => setPage('lifecycle')}
            className={`nav-button ${page === 'lifecycle' ? 'active' : 'inactive'}`}
          >

          </button>
        </div>
      </nav>


      <main className="app-main">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

