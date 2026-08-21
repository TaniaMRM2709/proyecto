<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
  <title>Registro de Deméritos - Control de Acceso</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; font-family: system-ui, 'Segoe UI', Roboto, sans-serif; }
    body { background: linear-gradient(135deg, #e0e7f0 0%, #f0f4f8 100%); min-height: 100vh; padding: 20px; display: flex; justify-content: center; align-items: center; }
    .container { max-width: 1400px; width: 100%; margin: 0 auto; }

    /* LOGIN */
    #loginScreen {
      background: white; border-radius: 24px; padding: 48px 36px 40px; max-width: 400px; margin: 0 auto;
      box-shadow: 0 20px 60px rgba(0,0,0,0.10); text-align: center;
    }
    #loginScreen .logo { font-size: 2.8rem; margin-bottom: 8px; }
    #loginScreen h1 { color: #1e293b; font-size: 1.7rem; font-weight: 700; margin-bottom: 6px; }
    #loginScreen .subtitle { color: #64748b; font-size: 0.9rem; margin-bottom: 28px; }
    #loginScreen .form-group { margin-bottom: 20px; text-align: left; position: relative; }
    #loginScreen label { display: block; font-weight: 500; font-size: 0.8rem; color: #334155; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px; }
    #loginScreen input { width: 100%; padding: 12px 16px; border: 1.5px solid #e2e8f0; border-radius: 12px; font-size: 0.95rem; transition: 0.2s; background: #fafcff; color: #0f172a; }
    #loginScreen input:focus { outline: none; border-color: #2a5298; box-shadow: 0 0 0 3px rgba(42,82,152,0.15); background: white; }
    .password-wrapper { position: relative; }
    .password-wrapper input { padding-right: 48px; }
    .toggle-password { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); background: transparent; border: none; font-size: 1.3rem; cursor: pointer; padding: 4px; color: #94a3b8; line-height: 1; }
    .toggle-password:hover { color: #2a5298; }
    #loginScreen .login-btn { width: 100%; padding: 14px; background: linear-gradient(135deg, #1e3c72, #2a5298); color: white; border: none; border-radius: 12px; font-weight: 600; font-size: 1rem; cursor: pointer; transition: 0.2s; letter-spacing: 0.5px; box-shadow: 0 4px 12px rgba(42,82,152,0.25); }
    #loginScreen .login-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(42,82,152,0.35); }
    #loginError { color: #b91c1c; font-size: 0.85rem; margin-top: 16px; display: none; }
    #loginScreen .footer-notes { margin-top: 24px; padding-top: 16px; border-top: 1px solid #eef2f6; font-size: 0.75rem; color: #94a3b8; }
    #loginScreen .footer-notes code { background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; color: #1e293b; }

    /* APP */
    #appScreen { display: none; }
    .app-header {
      display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px 20px; border-radius: 40px; margin-bottom: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); flex-wrap: wrap; gap: 10px;
    }
    .app-header .user-info { display: flex; align-items: center; gap: 12px; font-size: 0.9rem; }
    .app-header .user-info .role-badge { background: #2a5298; color: white; padding: 4px 14px; border-radius: 30px; font-weight: 600; font-size: 0.75rem; text-transform: uppercase; }
    .app-header .logout-btn { background: #e2e8f0; color: #1e293b; border: none; padding: 8px 18px; border-radius: 40px; font-weight: 600; cursor: pointer; font-size: 0.85rem; transition: 0.2s; }
    .app-header .logout-btn:hover { background: #cbd5e1; transform: scale(0.97); }

    .header {
      background: linear-gradient(135deg, #1e3c72, #2a5298); color: white; padding: 1.2rem 1.5rem; border-radius: 28px; margin-bottom: 20px; box-shadow: 0 8px 20px rgba(0,0,0,0.1);
    }
    .header h1 { font-size:1.8rem; font-weight:600; display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
    .header p { opacity:0.9; margin-top:6px; font-size:0.9rem; }
    .badge-consecuencias { background: #e8edf4; color: #1e3c72; padding: 6px 14px; border-radius: 40px; font-size: 0.8rem; font-weight: bold; display: inline-block; border: 1px solid rgba(255,255,255,0.2); }

    .top-forms { display:flex; flex-wrap:wrap; gap:20px; background:white; padding:16px 20px; border-radius:28px; margin-bottom:20px; box-shadow:0 4px 12px rgba(0,0,0,0.05); align-items:flex-end; }
    .register-group { flex:3; display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
    .register-group .form-group { margin-bottom:0; flex:1; min-width:110px; }
    .register-group .form-group label { font-size:0.7rem; margin-bottom:2px; display:block; color:#2c3e50; }
    .register-group .form-group input, .register-group .form-group select { padding:8px 12px; font-size:0.85rem; border-radius:14px; border:1px solid #cbd5e1; width:100%; background:#fefefe; }
    .register-group .form-group input:focus, .register-group .form-group select:focus { outline:none; border-color:#2a5298; box-shadow:0 0 0 3px rgba(42,82,152,0.2); }
    .register-group button { padding:8px 16px; font-size:0.85rem; white-space:nowrap; margin-top:6px; }
    .register-group input:disabled { background: #f1f5f9; color: #475569; cursor: not-allowed; opacity: 0.8; }
    .search-group { flex:1.5; display:flex; gap:8px; align-items:center; min-width:200px; }
    .search-group .form-group { flex:1; margin-bottom:0; }
    .search-group .form-group label { font-size:0.7rem; margin-bottom:2px; display:block; color:#2c3e50; }
    .search-group .form-group input { padding:8px 12px; font-size:0.85rem; border-radius:14px; border:1px solid #cbd5e1; width:100%; }
    .search-group button { padding:8px 16px; font-size:0.85rem; white-space:nowrap; margin-top:6px; }

    .example-nies { background:#f1f5f9; padding:8px 14px; border-radius:30px; font-size:0.8rem; margin-bottom:16px; display:inline-block; }
    .example-nies strong { color:#1e3c72; }

    .dashboard { display: flex; flex-wrap: wrap; gap: 24px; }
    .panel { background: white; border-radius: 28px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); padding: 1.4rem 1.6rem; }
    .panel-left { flex: 0 0 calc(45% - 12px); min-width: 280px; }
    .panel-right { flex: 0 0 calc(55% - 12px); min-width: 380px; }
    .panel-full { flex: 1 1 100%; margin-top: 8px; }

    h2 { font-size:1.45rem; font-weight:600; border-left:5px solid #2a5298; padding-left:14px; margin-bottom:1.2rem; color:#1e2a3e; }
    h3 { font-size:1.2rem; font-weight:600; margin:1rem 0 0.8rem 0; color:#1f3a5f; }
    .form-group { margin-bottom:1rem; }
    label { font-weight:500; display:block; margin-bottom:6px; color:#2c3e50; font-size:0.85rem; }
    input, select, textarea { width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:18px; font-size:0.9rem; transition:0.2s; background:#fefefe; }
    input:focus, select:focus { outline:none; border-color:#2a5298; box-shadow:0 0 0 3px rgba(42,82,152,0.2); }

    button { background:#2a5298; color:white; border:none; padding:10px 18px; border-radius:40px; font-weight:600; cursor:pointer; transition:0.2s; font-size:0.85rem; display:inline-flex; align-items:center; gap:8px; }
    button:hover { background:#1e3a6b; transform:scale(0.97); }
    button.secondary { background:#e2e8f0; color:#1e293b; }
    button.secondary:hover { background:#cbd5e1; }
    button.danger { background:#b91c1c; }
    button.danger:hover { background:#991b1b; }
    button.success { background:#2b6e3c; }
    button.success:hover { background:#1f5430; }
    button:disabled { opacity:0.5; cursor:not-allowed; transform:none; }

    .code-list { max-height: 500px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 24px; background: #fafcff; }
    .code-item { border-bottom: 1px solid #eef2f6; }
    .code-item:last-child { border-bottom: none; }
    .code-header { padding: 12px 16px; background: #f8fafc; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: 0.2s; font-weight: 600; color: #1e293b; font-size: 0.95rem; }
    .code-header:hover { background: #e9edf2; }
    .code-header .badge-count { background: #2a5298; color: white; padding: 2px 12px; border-radius: 30px; font-size: 0.7rem; font-weight: 600; }
    .code-header .arrow { transition: 0.3s; font-size: 0.8rem; color: #94a3b8; }
    .code-header .arrow.open { transform: rotate(180deg); }
    .code-students { display: none; background: white; padding: 4px 0; }
    .code-students.open { display: block; }
    .code-students .student-card { padding: 8px 16px 8px 28px; border-bottom: 1px solid #f1f5f9; cursor: pointer; transition: 0.1s; display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; }
    .code-students .student-card:last-child { border-bottom: none; }
    .code-students .student-card.selected { background: #e6f0ff; border-left: 4px solid #2a5298; }
    .code-students .student-card:hover { background: #f1f5f9; }
    .code-students .student-card .info { display: flex; flex-direction: column; gap: 2px; }
    .code-students .student-card .info .name { font-weight: 600; font-size: 0.85rem; }
    .code-students .student-card .info .detail { font-size: 0.7rem; color: #475569; }
    .code-students .student-card .pts { background: #f97316; color: white; border-radius: 30px; padding: 2px 10px; font-weight: bold; font-size: 0.75rem; }

    .transaction-table { width:100%; border-collapse:collapse; font-size:0.8rem; }
    .transaction-table th, .transaction-table td { padding:10px 6px; text-align:left; border-bottom:1px solid #e2e8f0; }
    .transaction-table th { background:#f1f5f9; font-weight:600; }
    .badge-demerit { background:#fee2e2; color:#b91c1c; padding:2px 8px; border-radius:30px; font-weight:bold; }
    .badge-redemption { background:#dcfce7; color:#15803d; padding:2px 8px; border-radius:30px; }
    .delete-trx { background:none; border:none; font-size:1.2rem; cursor:pointer; color:#9ca3af; }
    .delete-trx:hover { color:#b91c1c; }
    .alert { background:#fef9e3; border-left:5px solid #fbbf24; padding:8px 12px; border-radius:16px; margin:12px 0; }

    .toast-notification {
      position: fixed; bottom: 30px; right: 30px; background: #f8fafc; color: #1e293b; padding: 18px 24px; border-radius: 16px; font-weight: 500; font-size: 0.95rem; box-shadow: 0 8px 32px rgba(0,0,0,0.15); z-index: 1000; border-left: 6px solid #2a5298; max-width: 420px; animation: slideIn 0.4s ease-out forwards; pointer-events: none;
    }
    .toast-notification .toast-title { font-weight: 700; color: #1e3c72; font-size: 1rem; margin-bottom: 4px; }
    .toast-notification .toast-detail { color: #334155; font-size: 0.9rem; line-height: 1.4; }
    .toast-notification .toast-consequence { background: #e6f0ff; padding: 4px 12px; border-radius: 30px; display: inline-block; margin-top: 6px; font-size: 0.8rem; font-weight: 600; color: #1e3c72; }
    @keyframes slideIn { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }

    footer { margin-top:32px; text-align:center; font-size:0.75rem; color:#5b6e8c; }
    hr { margin:16px 0; }
    .flex-btns { display:flex; gap:12px; flex-wrap:wrap; }
    .code-badge { background:#2a5298; color:white; padding:0 12px; border-radius:30px; font-weight:bold; font-size:0.8rem; display:inline-block; }
    .search-result-box { background:#e6f0ff; border-radius:20px; padding:12px 16px; margin-top:8px; display:none; border:1px solid #2a5298; }
    .search-result-box.show { display:block; }
    .search-result-box .info-line { display:flex; flex-wrap:wrap; gap:12px; font-size:0.9rem; }
    .search-result-box .info-line strong { min-width:100px; }

    .hidden-for-teacher { display: none; }
    .filter-buttons { display: flex; gap: 10px; margin-bottom: 12px; flex-wrap: wrap; align-items:center; }
    .filter-buttons button { padding: 6px 16px; border-radius: 30px; font-size: 0.8rem; font-weight: 600; border: 1px solid #cbd5e1; background: #f8fafc; color: #1e293b; cursor: pointer; transition: 0.2s; }
    .filter-buttons button:hover { background: #e9edf2; }
    .filter-buttons button.active { background: #2a5298; color: white; border-color: #2a5298; box-shadow: 0 2px 8px rgba(42,82,152,0.3); }
    .filter-buttons button.active:hover { background: #1e3a6b; }
    .filter-buttons .filter-indicator { font-size:0.8rem; color:#475569; margin-left:8px; }

    .modal-overlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 2000; justify-content: center; align-items: center; }
    .modal-overlay.active { display: flex; }
    .modal { background: white; border-radius: 28px; padding: 30px; max-width: 900px; width: 95%; max-height: 90vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
    .modal h2 { border-left: none; padding-left: 0; margin-bottom: 20px; text-align: center; }
    .modal .close-modal { float: right; background: none; border: none; font-size: 1.8rem; cursor: pointer; color: #94a3b8; padding: 0 8px; }
    .modal .close-modal:hover { color: #1e293b; }
    .modal .filter-row { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; align-items: flex-end; }
    .modal .filter-row .form-group { flex: 1; min-width: 130px; margin-bottom: 0; }
    .modal .filter-row .form-group label { font-size: 0.75rem; text-transform: uppercase; color: #475569; display: block; margin-bottom: 2px; }
    .modal .filter-row .form-group select, .modal .filter-row .form-group input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 12px; width: 100%; font-size: 0.85rem; }
    .modal .filter-row button { padding: 8px 18px; background: #2a5298; color: white; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; font-size: 0.85rem; transition: 0.2s; align-self: flex-end; }
    .modal .filter-row button:hover { background: #1e3a6b; transform: scale(0.97); }
    .modal .report-content { margin-top: 16px; border-top: 1px solid #e2e8f0; padding-top: 16px; }
    .modal .report-content .report-header { margin-bottom: 12px; }
    .modal .report-content .report-header h3 { margin: 4px 0; font-size: 1rem; color: #1e293b; }
    .modal .report-content .report-header p { font-size: 0.85rem; color: #475569; }
    .modal .report-content table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    .modal .report-content table th, .modal .report-content table td { padding: 6px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
    .modal .report-content table th { background: #f1f5f9; font-weight: 600; }
    .modal .print-btn { margin-top: 16px; width: 100%; justify-content: center; }
    @media print { .modal-overlay { position: static; background: white; } .modal { box-shadow: none; padding: 20px; max-height: none; } .modal .close-modal, .modal .filter-row, .modal .print-btn { display: none; } .modal .report-content { border-top: none; padding-top: 0; } body * { visibility: hidden; } .modal-overlay, .modal, .modal * { visibility: visible; } .modal { position: absolute; top: 0; left: 0; width: 100%; } }

    /* Estilos para modal de códigos */
    .code-grid { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; max-height: 400px; overflow-y: auto; }
    .code-grid button { padding: 10px 18px; background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1; border-radius: 40px; font-weight: 600; cursor: pointer; transition: 0.2s; }
    .code-grid button:hover { background: #2a5298; color: white; border-color: #2a5298; }
    .code-grid button.active-code { background: #2a5298; color: white; border-color: #2a5298; }

    .consequence-tag { display: inline-block; padding: 2px 12px; border-radius: 30px; font-weight: 600; font-size: 0.75rem; }
    .consequence-tag.none { background: #e2e8f0; color: #475569; }
    .consequence-tag.warning { background: #fef9e3; color: #92400e; }
    .consequence-tag.family { background: #fde68a; color: #78350f; }
    .consequence-tag.suspension { background: #fca5a5; color: #7f1d1d; }
    .consequence-tag.director { background: #f87171; color: #7f1d1d; }
    .consequence-tag.fail { background: #dc2626; color: white; }

    @media (max-width: 768px) {
      .panel-left, .panel-right { flex: 1 1 100%; min-width: 0; }
      .top-forms { flex-direction: column; align-items: stretch; }
      .register-group, .search-group { flex-direction: column; align-items: stretch; }
      .register-group .form-group { min-width: 0; }
    }
  </style>
</head>
<body>
<div class="container">

  <!-- ===== LOGIN ===== -->
  <div id="loginScreen">
   <div class="logo">
  <img src="data:image/jpeg;base64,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" alt="Logo INTI" style="max-width:120px; height:auto; border-radius:12px;">
</div>
    <h1>Bienvenido</h1>
    <p class="subtitle">Ingresa tus credenciales para acceder al sistema</p>
    <div class="form-group">
      <label for="loginUser">Usuario (nombre y apellido)</label>
      <input type="text" id="loginUser" placeholder="Ej: Jorge Alberto" autocomplete="off">
    </div>
    <div class="form-group">
      <label for="loginPassword">Contraseña</label>
      <div class="password-wrapper">
        <input type="password" id="loginPassword" placeholder="••••••••">
        <button type="button" class="toggle-password" id="togglePassword">👁️</button>
      </div>
    </div>
    <button class="login-btn" id="loginBtn">LOGIN</button>
    <div id="loginError">❌ Usuario o contraseña incorrectos</div>
    <div class="footer-notes">
      <p><strong>Maestros:</strong> <code>maestros2026inti</code> · <strong>Directivos:</strong> <code>directivos2026inti</code></p>
    </div>
  </div>

  <!-- ===== APP ===== -->
  <div id="appScreen">

    <div class="app-header">
      <div class="user-info">
        <span>👤 <strong id="displayName">Usuario</strong></span>
        <span class="role-badge" id="displayRole">Maestro</span>
      </div>
      <button class="logout-btn" id="logoutBtn">🚪 Cerrar sesión</button>
    </div>

    <div class="header">
  <div style="display:flex; align-items:center; gap:15px; flex-wrap:wrap;">
    <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSExMVFhUXGSAbGRcYGCEfIRshIRsgGx8hHh8eHyggGx0mHyIaIjEiJykrLi8uGh8zODMtNygtLisBCgoKDg0OGhAQFy0mHSYtLS0rKzcrMDEtKzItMCstLS0tLSsrLisvLS8tLS0vKystLS0tLy0tLS0tLSstLS0tLf/AABEIAOEA4AMBIgACEQEDEQH/xAAcAAACAwADAQAAAAAAAAAAAAAGBwAEBQECAwj/xABOEAACAQIEAwUFBAYFCAkFAAABAgMEEQAFEiEGMUEHEyJRYRQyQnGBI2KRoTNScoKSsRU0U8HCJENjc6KjstElNUV0k7PS4fAIF0RUw//EABsBAQADAQEBAQAAAAAAAAAAAAABAwQFAgYH/8QAMBEAAgIBAgUBBwQCAwAAAAAAAAECAxEEIQUSMUFRE2FxgZGxwfAUIjKhI9E0QlL/2gAMAwEAAhEDEQA/AHjiYmJgCYmJiYAmJiYmAJiY6TSqilmYKoFySbADzJPIYW3EHaqDJ7NlcJq5mOkP8F7fDyMlufMLbfVgBlSyBQWYgAbkk2A+Z6YCM97WMspwQspnblpgGr/bJCf7WMKHs9zDMLSZvXOEvf2WGwA3uASPBt8mP3sG2QcF0FHYwU0auP8AOMNT/wAbXb8DgAIbjjOqz+oZb3cf9pPzPqNRRfw14g4T4hqAfaMzWEH4Yuf+7VLfxHDXwLv2hZaJxT+1p3hbRazWDcrM1tK77bnngATh7H3befNatz10kj/jd8WB2J0HxT1ZPU603/3eCrjPig0EXfeyzToASzR6dKAEDxkm4Bv0B5HF7hnMpKmnSeWEQmQalQOH8J3U6gBuRY2ttgSA57E6DpPVg9DrTb/d4rzdj7rvBmtWh6aiT/wOmCzjzieWiWAQU/tE08vdrFq038LMSDY+Q9N8C8Ha24mammyupE6e/HCwlYbA3sAu1iDf1GAPA8J8Q04Hs+aLMB8MvP8A3iyX/iGIvG+dUf8AX8t72P8AtIOY9TpLr+OjB7wlxLFmEHtEKyKoYoRIACCLX2BI6259DjYEguVuNQ3IvuL8tsCAHyPtZyyo2aU07cis402/fBKf7WDeKRWAZSGUi4INwR6Ec8Yef8GUNZcz00bMf84Bpf8AjWzfngDzHgasytJKjLMwZYUBdoJ7abC5bc+Dl91T97ADbxMKnhDtkil0x1ydwzDaZb923Q3vum+3UC25GGnDMrqGRgykXDKbgjzBGxGAO+JiYmAJiYmJgCYmJiYAmJiYmAJiYmJgCYHuMeMKbLotczXcjwRL77n0HRfNjsPnYYx+0btBjy9e6i0yVbDwx8wl+TPbp5LzPoN8IqpmkllaeeQyzObl23t6DoAOlth0ti2qmVjxE8TmoLLNribiqpzEg1T6IL3WliNgfIu3U8tzc+Sre+MilqWikSWKyNGwZdPIEG49T63Jvjyx3giZ2WNFLuxsqqLknyAHPG+VFVdb5u/czKyc5LB9O5BmqVVPFUJ7sig28jyYH1BuPphbcb8Z5nDUxQPGlDTzSmNagWmYqHC6xyVNiG0sL2PocevZLWS0s0uWVKlHsJY1Jva4BYAi4NxZtuofBD2t5B7XlsoUXki+1T92+ofVCw+ZGOWbQxjUgAE3IHPz9cKntxyNJTl5AVO8qPZ2fTyEtrE8rgFSbep88bnAnGsb5QKqZiWp0ZJbbsxjW9wOpZNLfU+WMHjXiA5pl0DUVJUvI03eJ9mCI2hex1sGsLg7WO+/KxwIMEcRVNHBUZNmgOl4XSCfdrXUhN+bx3tY815EW91o9mNX3uVUbdRCEPzTwf4cdcwyVM1o9FbTNA9zpBZS8Z6MrLcC/l1Gxxk5RwhXU+US0EVSiT63MUy6gNJk177XRmGoEi+nVsTbAkPHhUkEqCV3Ukbj5eWFF2f/AG3EWZTc9AkX/eIg/JDhi0tLWx0KRiWKSsVAO9kB0MwIuWC+Ii219ieeA3s74QzChrJ5pxTOlSSZHjka6m7v4VZBcFmta+w6nAgYOV5XFTq6xLpDyNIwuTdnbUx35XPTlhSdp6e0Z1R0tMTFUFQJJ4yVcKxva6kHwIrNb7wwZU3GFRHPW+20jQ0kDARzKrMXBbSDZQdYI8ZKjwjY74DOyiQV2bVuZOQQtwm/IMdKm3MaY0AP7RwJG5lFG0MSxvNJMy3+0ktqO5IvpAGwsL23thc9sebvK0GT05+1qGBl+6l7gH0NmY+kfrhh5tm8VPTyVTsO6RC9wb3HQDzJNgPUjCKyahzaVnz2CNJHldwYyLsU2HhBsSotoFiG8HW5xXbz8j9P+WNvGewWM7jLbhalaljo3iV4o1AW/MG27BhurHckg9TgOOXZjkpaWhc1NHfU9O+5UcyQB/xL57qbXxvcKce09XaJvsKi+kwybXYcwpNr9fCbNtywWY/PauIa7htzjZnd5cX0ftT+6NrhCa2OvBnGVNmMWuFrOB44mPiT/mvkw2PzuMEWFRxTwQTIK3L29nrEOrw+FZPO/QMfwb4h1BB2e8fLW3p6gCGtjuHiO2q3MoD+a8x6jfH2+g4jTra+at7913X55Mk4OD3DfExMTG88ExMTEwBMTExMATAN2m8eLl8fdRWarkHgXmEB21t6c7DqR5A43OM+J4svpmqJN25Rpfd36AenUnoATj5uqayWolepnbVLKbk+XkAOgAsAPIDFtNTslhHic1BZZ5DUzNJIxeRzd3Y3JJ57474mC7gDgh69+8fUlMpszDm5/VT+9unLny6dlkNPDC+BkjGVsssyuFuFqivk0QrZAfHKw8K/X4m+6N+V7DfDw4d4Zo8rhZ7qCB9pUSEAkfPkq/dH5nfFbiXimkymFIUQFwto4EIFh5sfhW/U3JN+e+ErxJxLU1z653uoPhjXZE+Q8/U3P02xzcWXy8v6Gv8AbWgj4640hmroKqjVtdOf0jbCQA3AA5hd3FzY2c7YcXfe2UYenmMXfRgpIFVit7H3WBBPMEH1x8yWw1ex7iqOOGamqJVjWL7VGdgoCk+MXPkxB/fPlj1fp3Uk89SK7VPIVcK9mtBQsskcbSSqCBLK2oi4KmwFlFwSNhyOC2ngSNQiKqKOSqAAPkBsMAGYdqkbMYsupZ66QG140YID6tpJ+treuK4ouI6vd56egQ/DGod9+hvqFx5hhjOWDLx5SVCKbM6g+RIGF2eylpf65mldPfmA+lf4Trx0k7HMoiUyS94EQXZnlCgAcyxAFh+GAGTHMre6wPyN8d8fPdRkWSuxFFSZrVBectMl0FidgXXc7eXyONzhjIhUa1y7OK+nlj9+mqhdk+aXUW9RcYAdGMTNuFKSdZdUKI8sbRNLGoV9Lc/FbfpzvgMeo4iot2WDMYhzKjTIR8gF/JXOPY9r9KsUnewz09SiEiCVCCxtsAbbAnqwXrtgAC7SZY6SGHJKZ5HigvLOxI1FmJcLsLCwJa1rC6eRw2ez/iqhqoEipT3ZiQL3DWDqALDb4l+8L+tjthFZSHkZ6mUlpZmLFj6m5Ppc9PIDHaqy27CWJjFKpurqSN/PbcH1H54q9RJ4OfLiVcbXXLou47eOOzqlzAFyO6qLWEyjnblrXk4/MdCMBGW8TVeWTrRZsCUO0dSLkEcrlvjXzJ8S9QQb4tcC9qjKwpczOluSVJsAf9ZbYftjbztzLNz7JIK2BoJ0Do34qejKejDocU6vR06uvktWV28r2o6MLMbxZQRwQCCCCLgg3BHmD1GBDjvhA1Wmppj3dZFujg6dduQJ6EfC3Tkdjgepp6jIKkU1UzS0El+6lAJ0fIdCPiQftL1BZ0EyuqujBlYAqwNwQRcEHqCMfBanTanhGpU4Pbs+zXh/dG6Mo2RMrs3449tU09QO7rYdpIyLarG2oDp01DoT5EYOMKnj7IJNSZlReGrp/EbC/eKBuCPiIF9uqkjysb8E8URZjSrUR2DcpEvujdR8uoPUEY+54dr69bSrIde68P8AOhjnBweDfxMTExvPBMcOwAJJAA3JPTHOFn25cRGGlWjja0lSSGA5iMe98tRsvqC2AFrx5xF/SNY8oJNPFeOAdCL7v+9a/wAtA6YxcdIo9IAHTHtT07yOscalnchVUdSdhjr1xWnqy+vcwybtnhG/wJws2YVAQ6hCm8rjoOig/rN+QuemGtxxxXFllOtPTqomKWijA2jXlqYeXOw+Ij5nFqnjgyXLfFYlBcnrLK3QfM7DyUemENmeYy1ErzzNqkc3J8vIDyAGwGOfGMr7DU3GuJ5VVQ8rtJI7O7G7MxuSf/n4Y88Q40soyKoqp1pqZQZecjH3YF83P63W3Mcud9PTbhp4fm5kSlbIzY45JJFhhjaSVuSKLn/2Hqdh1tg/y7gKmp9DZxOut90pIQzM1vPuwZHt10gW/WIwc0GRwZLRO0K97UPZQ7e9NK7aY1v8K6yNuguTc3JyY+LqHKpZYJ1nlrDpaonWMNrZlDbEtdUAICpyUCwxzLb52vfp4NcK4wWxvZZxRllMiwxq1LEOWullhT1JZ41W/qTgsp51dQ6MrKdwykEH5EbHC9btjy87GKq/8If+vAzVcbZajmagFVSTHdgsAMMn+sh1hST+uulvXFPK/BZlDpllCqWYhVUEkk2AA3JJ6DC6pqd89k72XUmVxv8AZRbg1TKf0j9e6B5L1+mMSTjI521PlgR6dZmJqW1e8iLr0RnmQxG9wLAdcN2jpUijSKNQqIoVVHIACwA+mIBWzHMaeki1zSRwxKLAsQoHkAP7hgFzhqfNlNZlcre20W8coRlDkgnum1gB1YD6ah0Yg50Mkc61+d1id8tO8kdJC4uiLGbBgp21u9rt0t+Bp2dZKaWhjDkGWW80zC3ieTxHlsbbL+7gC7whny1tJHUAaWItInVJBs6m+4s1+fS2PbPeHqWsTRUwpKByJG6/ssPEp+RGFxwdn4TOakRIRRVs0ixt8LTxIDIy+Qfxb9Tp32IDIzTP6Wn/AE9TDF6PIoP4E3wApuJOy2ppdUuXuZ4tyYJD4x6IeT/kdviOBChr1kuLFXXZkbYgjnt6YdTdqGUDb22P+F//AE4zOK+FaPOI/aqKaL2hPdmjYEN5LLbf5HmPUXBrlWmYtToa71npLz/sVdbRrKulh8j1GCrsy48elkTL61rxHaGYn3OgUk/AeQJ902HK2kViaRJHpqhO7qIjZ08/UdCLb3G1jfHGYUayoVP0PkcVxk4PDOZp77NJZ6Vv8fzdH0Rn2Tw1cD0866kcWPmD0ZT0YHcHCh4WrZsprTldY14XN6eU8tztbyVuRHwv6G+Nfse41Z/+jatvtUFoWbm6ge4T1ZRuD1X5Ekp7TOEVzGkZAB38d3hPrbdD91hsfWx6Y86vS16ql1T6P+vaj6KE8NNF7C2rP+hczSrS4oqo6J1HJGNzf6G7j07wDpjZ7NOJDVU/dS3FRT+CRW2YgbBiDvfYhvvKfPG/xDk6VdPJTycnGx/VYbqw9QbHHwWivs4VrXCzpnEvauz+6+RsklZDKC9HBAIIIIuCOuO2Fx2M5vJ3MuXVB+3o20gH+z6W8wDcD7pTzwx8foyaayuhhOCbbnHzBxZnnt9fNVfBfRF+wuwP13b9/Du7XM79lyyZgbNL9iu9j47hiPUIHP0wm8x4KraWNXanbuyobUniC3F/Fbdbdbi3ri+iUI2Jz6HixNxaiYuGr2KcOXL18g80hv8Ag7f4B+/hY5ZSGeWOFWVTIwXUxsBfqfl5deWH3xTXR5XlhWE6SqCKHzLEc/UjxOfkcXau9TeIvZFdFfKsvqLXtb4kNTVezobw05tt8UlrMf3fdHybzwD44UY6TyhVLHpjXpq1VXzP3sptlzywjQyalknnSnpxqqHNkuPDGPikb9kbj8eekH6I4P4Yhy+nWCLc85JCPFI3Vj/cOg2wMdjvCXstN7VKD7RUAE3Fiic1Wx5E7MfoPhww8c2612S5maoQUFgQvFed1FRVSlpZVWKZljRXKhO7YqGAFrvtq1HcX22xkPkeZ18j1SU7ThrIZQ8a6jGNG4LDfYAkC1wcH/FGSQtmkQqo+6jm13mjcospsvdht/BIu6m3v6kN/hDKoKKOGNYokCIgsqjkMZ6eeuxy5vcbtTbTZTCEa8NdX5PmPOcmqqRo1qqcw95fRd0a+m1/dJ5XHPzx1yjKqmqd46WAysgDMAyrYHl7xGDHtwqpzXQRSRqsSIzQuLkvqtr1dAVKjYdCDffbK7Mc6mpayZoqaSpDRAMsdrg3BU3JAA94fUeWOhLVzjQ7JSxv12Ob6UefGOxY4K4QmbMESqiEaxhg+moj7yNil0ICSa0YHSQQOow3MkziSKb2Csa8u5gmtZalB8thMo95OvvDa9gjJOFUrXrKnMaMK885ZFc+JUCKAAyG/p9MUuDZKH+ia72mYqsU7SKms97TaSFh0BjqWTUNj1JseuOPTxGGrusjHdxxl7YefGDT6fJFBTwFToj5llUyg2meQIw2eGYXHzHMH1OK6ZDncFM9DTSUbQAMkMsjSCVYzfSNlK6lBsDvyGMbgDNJszzSKolj7mWjpSk9vC0rsxADLsdFrtYjZvS2CSuzKvra2ppaGojpoKYKkk5i7xjIwLEICdPhFgfI/MY1nkw+IuH4g+U5LBI6PGWkkeI6XRQjanuPcLsWsfM4Mcn7O8tpzqSlRn5l5byMT53cmx+VsWOFOEoqLW+t5qiU3lqJTd38h5Ko6AfnghwBXFFFp092mny0i34WwCcYcI+y3zLK0WGphBZ4kFknQbsrIu2q1yLcz62IYeOGUEEHkcAAHFPD0ec0UFbTHu6kIJIXPruY38xe49D5gkFT0tSWLI6lJYyVkjIsVYGx+l//AJ1w3+xl/wDoxU6RzSou/QSMR/O2Bntn4aMbpmkCnYhakDqvJXP5KT+wehx4nHmRk1mmV9eO66C9zeBhpniJWWIhlYc/Cbg/MHf8cfQPA3EyZhSJUKLN7sifquOY+R2I9GGEdG4YAjcEXGNHsvzr2DMu4Y2gqrKLnZX+A/jdP3l8seKpdjHwvUNp0y6rp90bnH9N/RmbQ5motBUHRPbobWb8VCuB5xt54YYIO43B5HAl2ucV5a1HNSPMJJj7ix+LQ6m6lmvpXfYgm9idjgX4aps9q6aKCIezQIoXv5AUZlHK17ubLYAqFvb3scTjXBpa2cJ1tJrZ58fn1O9Vbyrc0eM69MuzWkzBWXxgx1CAjUU2Gq3PYb3840HXDkVgRcbg4U1Z2NwpR1DGWSesKFlkYkDWBf3QTfVaxLFueCbsgzv2rK4STd4vsW/cA0k+pQofrjr6LTvT0RqcubCxkqnLmeQd7Th7ZmuW5bzTV30q9CLnn+4kg/fw1sKnh0Go4nrZr3Wni0D0NkW3497hrY1HkGeIeBKGruZIQkh/zkfhb622b94HC84k7Mq9ECwTmphQkpEzaWXp4Qx0HbyI+WHTiYA+VKumkicxyo8bj4XUqfwPTGtwFkHt2YRQuLwxjvZfIheS/vMVHy1Y+hM9oaeWJvaYkkjUFjrUG1hckeR9RgB7DaJVpJq5gE9olIS592NCVVbnycuPXbGiWpslDlZXGqKfMhn4mOqOCLggjzGOWNtzyxnLAN7TMvjlSj70Ex+1KjW5gSo8IP0dkO+22AqkjzKWpkoY65o1oSSJlGq7sLIjX95QtyUN9JuN7Lgu4qz0VlPNBQxtUFfF348MMbxkSKe8baQhlG0erluRhbVs8UETVtFmi+2VDo4o4N0ZpGGoOsjudYubk2sQRYdM+qhbKt+i0p9m+nxLYTwuV9PzoePaRW5hLJS+3xwxlO8VO6N+8PhLP6KfAAOezemKfBFeYZaiQzvCmmNWMcIlc3LaQoY6V5G5Kt8hzxsdr9Xeoo4WILpEzuRyu5C7eW6MfwwJZZOA0qG93aK236usm/lzw0dj1XDFO+KfM9129nX4Mz3P05yce0WxhScXiMakr6lj19po00fUxaGQfe8VhfbGx/Q9LV1StVU3dVsFnZQQVlX4XBG00WoCxNmBFiByK9cA3U73BuPMcjg4y7MDNlCVFz7Tlb2Zr7tGttQP6weA/VlHljmajhtdkJOhclmNnHbPseOzM+g4hK9tTRR4szWKmzeKdEfvYYHaTu73lZlIijex924uSemnyGNjsy4kpaei0ye0d80jPUSezSlTK/ia7IjLsCo3I5A9cLY1TT1U9S3+f8aDqEDvEl/LZP7+uD3sprZIGfW16aonMY/0cwRSv0kU2/aRR8WNugqdFEKX1SXzLP1LnqZ142Sz9Bg0nF9BIwRKyDWeSGQK38LEN+WNoHFXMMrgnGmeGKUeUiKw/BgcYp4NiTekmnpD0EMl4/8AwpA0f4KMbi8JcdJpAqljyAJP03wOe2ZhTfpokrI7/pIBokUebRMxV/mjX8lxR4s4wp/6Kq6mGUNpRo7WIZZG8AV0IDKwJFwQDbAHXsbjIyqF2XSZGkk+jSsQfwtjU44zyjpqWRaxvBKrJ3Y3eS4sQq9efPkOpGLnCeXez0VNAeccKKfmFF/zvhR5x2f5mxqJJIFq6hz9nUmqCsgVgylYyqop25XsLkC2AAtJHp2NKIpZJQ3gXQdRVlV0uoBbVY3K22wV5R2W5hWlXq2Wlj6KQGe3ooNlv95rj9XGtXV9XBmdBmNVS+ytK3scyd4rhgbaXuu25Ym3TuvXDlx5UVnJTHT1Rm7FHd9wT4X7O6Cis0cIeQf52WzN+7tpT90DBZiYmPRcTCp7NR7Hm+ZZdyQnvol6AXB2/dkQfuYa2FTxMDT8TUM17LPH3Z9TZ0sfq0WAOOxRe8qc1qeeuew/jkf+TLhr4WHYBGBRVDdTUtf6Rx4Z+AJiY41DzxAcAB/a7mHc5TVN1dRH/GwQ/wCyTgWzPIIz/QmW1KSNTNC4ZYyVDTCNWu5BBt+kbY3uTz3xpdvJJy+OP+1qY0/2Xb+YGNjifM80glVKKgjqIQg8RlCHVcggAsNgNPTqcAYHBmWQUecz0dC8vcrT6p42uUjkLIUsx5sUJPXrubWXbkgbNnbUzplyMV0qbGrYGxJI3EAIIAB8e55WvmzZ5XGgzKSbL/YpFgZldZFYu2hgWuBzUAHcnB5lVKkUMUUYCoiKqgdAAAMAelPSoiCJEVEUaVVRYAcrADYDCY4NznLaOlCVDQLPDJIh+zDSeGVgp2Usdrb+mHbj507U6FIs1kSOHSJERlVE95jcuQAPExJucZdXoYayKqsm4rOcr4kqbhulkr9pNdBPXxzQTJKrRKpKG9ipfY+WxB/HA9SN9uB5sv8AI49RTSf/AK83/gv/AOnHEYIljDI6Etca0K3sDyuBfG2rT00aNUQtT5ennZGW6yb5p8v/AFa+aZezGbRLG5YABWuCfeBZFIHmRfVbyU418vzSaF5oYIjM1bTvDoB+IKSr789Kl7jqPljEzfT30Ae2k6wb+oxocN5gtNW0jVJMQhMiuXUggGE6CRa41Bl6dcc+ycoQcoLMlFtLz12+Zm0Wlfp0Xp9XKL+qZzS8O5irs3sEtiqqo1INKoNKjdvID63wTZWlclDUUb5XK3fOXDieNTG2ldLDc+JWUMDjz4z4zM00CZfWFV0uZCi9Rp031r5auWPbszzyrlrpoZ6h5VSIkBgo31JvsB0JxyXrdfHTvUyhBbZaalnrg6Ma9P8AqGlnna3930Cmj4yzURoHyhmcKAzCpjUM1tyBvYE72ubY7VXG+ZIjSNlACopZiaxNgBc8lPTAklbmDxtUf0i0cZkqUVRDEbNFqaNSSvJ1VxqPIgDfVi7RcdUsmXaJ6pTUPTsrgqQdZQi2y6efltiy/VcTpUZOEJJtL9qk2vaaFGthzS8dUopaapqZFgNRGHWO5Y787aVuQL87AYCeLqeHNMypUy9oTIsZqJZwCytoYdykgGzeMWIPiAO3kQeSneGKnmmJ7uWnh7qS2wCxhSlxyIbUbHnqv54ZvYvlZRKmpMekTMoQkWLKoN289JYm1+dr8iMdpTbm4428ls9NCOnjarE23/Hugz4Yzv2qIsyGKWNzHNETco68xfqp2ZW6qwOBnjKir3qQI82jo4XH2cehTIxVdT2vZjYAnY7Y16UBc3nCn9JSRO6/eWSRA3z07fujyxi9oStBWUte1LJUwxxyRMIhqeNntZwvXYFb9L/LFpjADiNadqCp7jNZq+eJ4ZyZNREdnMd01XA/SbgE8lw8Mhr/AGimgn/tYkk/iUN/fhLw0BqIKl4KOanpabLpog1QAskrH7QXsADp0897bYZ/ZfOXyqjJ6RBfopKD8gMCQoxMTEwIJhUdty6J8rqf7Ootf96N/wDAcNfCx/8AqAjBoIW6ipW31jkwCO3YD/UJ/wDvLf8Alx41O1ilonp4TXTzwoJbKYBdmYo2xGhtrBjy6YwuwdtC19P/AGdR/cU/wYNOOYK16W1A2mfWu91Hhv4rFwQDbra+BInRw9kbbj+lZR5iAn8+6GGv2YNSewKtF3vcq7qBNbUDquwNulzgDq+Fa/SZKqKnlA5vXZhK6D5quiMfK1sH3ZxG60rBhQD7Q6RQfo7aV5/6S97+mnAGD26tajpSeQrIyf4JMVO0PMswFXULS1hgjp6EVJQRq2uzOCASLrcAb7/LGn26U7NlMrLzjeN/9rT/AIsW88zdoxBPTZaayaogt3i6VATwtpeQg2UlrhTsbHAGXwFJVPU1VHXVJqkamikGpAotKG1Cy/he/Tpjf4Trnhb+jam/exL9hIxv7RCuwYH+0UWV153seTYHOz/jCsrMwkikp4FhjiIZoPEEcFdKNKCVc21Cy7fhg8z3JIauPu5lvY3VgbMjdGRhurDzGBBo4XnavGKl6LLo7Cpml1rLvqgRBd3BBBBPLmL2PW2NiKauogFlVq6EG3exgCdF6a4+U1v1kIY/qnArw3xTRSVdfms0yro0wQRt+kES2uVj977SQ7C19rHrgySnlWW1+YNItZUtTJQFkLwmzSTAXEp8kEZBtyOo+Ztm12ZT1OT0s9QQztUDS2nSSo1qCQNgTa+224xcm42p5azXJDNBBVp7NU6mWzKQRHISjEo63Kk/qvz8Ix04/wCCosugjliqqnue+Ve4lk1Rr4WN1FhYi3rzOObboKpKt1JLllnp78pe/I1KnCE4zTy4vb4A/lGcCkrI5mj1roKMb27sPLEveHY8r2/e5jHbjrLjTZozN4o6oa1J3s3Ij6G1vRx5YzI8zhPtC3WUy0kkSIpBJkeWEJb1BGr93Dcp+y6lNIySjvKt4tLVMjM7K+n3kLE6QG5W6Y9x0n+ZXJ4/a0158e7Bh0sOfRKqS8/Ddiip6bTM5+FlBHobm/8Az+uCHso/60qf9V/ijwPLmKL4JWWOVSVkRmAKsp0sPoQcbvZJKrZlUMpBBhO4N/ijxl4pn9Hbn/yUcLVn6l867Y+WEB9PT07FtaXfW17Kx+M2936Ys09LTPsig2F/iHP542shzSWmqJZomsyzy7dGHeG6sOoP/IjcDGWrg1lSVBCE3VSfdViWC/Jb2HoBjQ2nFtSeV2yfd6aLTpjKqDjJdeXfpnf2/UqpTUhJ0pcjnpVz+NsH/Y5WQ0n9JzveOFRAQSpFz9rsoO7MSbADckgYudkmbzJRvDTUjzSmeQl2+ziUGwGqQg6j91Ax+WDvLuGCZhVVsntE67oLERQ/6qMk+L/SNdj5jljXXXy75bONqtX6q5PTjHfqlhnbhOilJmrKldE1QRaPrFEoPdxkj4t2ZvVyOmB7tBnlmrqXLhVvRxSRvK0qHS0jKQFjVrix5m3Xbnthh4B+M8yyWokNDmEkXeR2Nn1Jo1C4tILAEgjbV5XGLjCCs5qKI19A9a9ZAcvmmvIdTxNbSAxuT4r7C4+Q5k17J/8Aqij/AGD/AMbYAM/agoaSvp8vijMbU0feVCyayWmlMape520a22I6bYZ/AdN3eW0SEWIp47jyJQE/mTgSWeJZ6pIC1HEks9xZJDZSL+Le45D1wFSZ5xGP+zKY/KVf75hjf7RspramlEdDN3UokDEiRoyVCsCoZN9yVPlthMZ7ltbBGRVJmyPqH2hqu+h03GonQtwdN7DUd7XxAG/2Z0NZHHVPWxd1LNVPKE1KwAZE5FWawuG2vjG7fv8Aq6L/ALyv/lyY3+zOlo0o9VFLNNFI7N3k19RYWQ81XYabcvPAv29nXHQ04/zlR/h0fzfEg6dnoFPn2a01/wBJ9qP4u8//ALD8Dg547pZ5cvqY6YnvmjOjSbE9SAehIuPrgIz8eycTUk+wSrj7sn71in8+5H1w1cCBHZDw3UVxpaJ6Wpp8vpi0kntBIaV2Oq3urfxE2sNgz7g2wTdmNA9FV1NNUGCKaZFmSlgDaFRCYzIC1wCxt4dRPhJx6VtPxDVSOqyU1DCGIDL4nZQSAR73PY80O+M+HhRcvraWrmzUSTFykvtMli6OpULEvib3iDYm3ytuJGDxZlftVFUU/WSJlU+TW8J/ithZ5VDVZpw/BT00gSWJ+5lUsVBRAQFcgE+4YyQOfLDiwruECcvzqsy8m0VV/lEF+Wo3LAfTUPlEMCDzyHLXoJYIqvOKWBUIIo4Qkatf9ZmIdr35sLk74aowm+AeG6KdayGrp++zNGkM4m1bks2goTsFIsdQF9weVsMPs/p54supY6m4mWIBgTcgfCD6hdIPrgSd+O849koKice+qEIPN28CbdfERgZrOAmOTU9JGqe0wqjqTyMl9Ug1WuAxLi/yxZ7SZDJUZXRgbTVYkb9mAByPrf8ALBrV1SRI0kjKiICWZjYADmSTyxDWRGTi011EhlnAFbUyLHNTmniDBpHkKNsDeyqGYPcgA3sLXxt5FllTNmqUNRMtRT5WFkVtNiXZR3QkuTd1Gog/d3JJwQDtAlna2X5dUVSf2zWhjb1Vn3YfQY9eFKVsuoKirrbCeRpKmosb2O5CA9bKAAB1JtjzCCgsRL9RqbNRPnse/QzOJpZqvNoYaeJJky8CaVGk0KZXBEd20Nuo8QFupwRLm+ZC+rLU9CtWpB/FAfyxldkVmppZnP8AlU8zS1CkEMhfeNbHfT3ekqeW5tg7x7M4MpmOZn/s+nX9qsO3z0wHAzA05zxjULEj+wjwxOzLbvzbdlU359PLBTxFxzQUUgiqagI5GrSFZiB0vpU6b9L88B2V8Q01dnTzUsneIKIITpZdxNcizAHkRv645nGP+Db7iyr+aAtMjn7iarVdUXtEwYruUtKb6h+qfPkOtueM2ajMVZMmpXGiNlZeTKyhlIvuLgjbpg/4G4/y+jhmgqajRIKmcldDtsZDbdVIwF55X08+Y1EtIQYGWPTZSo2UA2VgCBqvtbF06lGpy8pfY6/D9ZZZdVVJ7J/Z4GX2F/8AVz/95k/w4YmEl2WU9XDTtW0w71O+dZqcbMwW3iToXF9ht5b32cmXV8c8ayxtdW5bWI6EEHdWBuCDuCCDjXF7HIsjh7MsMbbnlhP55xUlSGqnyL2mhubVTKusquxcKU1KvOxJAsNyOQY/FufQUcBkqe87pjoYohbTqB3NuSgdflzOFxkGW5t7MaXL62hqaFgUjmckvGpvcEAbMLnY6voNh6KyjxfldAYKGmy9NK5lURyMAWJMai3UnTpL3t0s3kcO1EAAAFgBYDCj7PsmV80Yp4qfLIRTRv8ArS794w9btLf5r54b2AFn2v5lSq1PHLmFRSSjUw7gMTZrC76SDa6m2+9m22xn0FHmgEZpc+p5+8QPGk6gMynkbMHfHm9LNmNfV1mX1UKvGfZ2hqI1ZXVOZB8TCNmub6RvffGLScCTIVp67Ke+EkgHtdPOdSam0i438CC2xUABfTAkdHDsMyU8YqO676xMndCyFiSbjC67RwKjPMppb7oe9YemsP8AmIThpU0AjRUX3VUKPkBYYV+Sj2viepm5pSRd2D96wT+bTD6YEFzt0y1moo6uPaWllVwwG4BOk/Kz921/u4OsizJammhqE92VFcfUXI+h2+mPTNqBKiCWCQXSVGRvkwt+OF12KZi8a1OVT7S0shKg9VZje3oH8XykXAG3xdw9mVVPphzD2Wk0C4RftC1zq3Fja1t9Y5nbADnOXZHl6upkaurmBC6vtvtCLDWotGbG3ha7fPDY4v4dFdTmnM0sQLAlo2sSAd1I5MCLixuL2NjbAhUSZPkICxxB6oiyqo7yZr8tz7gJ6bA9AcCQn7P+IDW0MUz7Si8cy2taRPC1x8N/et0DDGF2vZPI0EeYU21TRN3ikDcp8Y9QNmt5Bh1xW4Vz+eKcvXJSUEVU32NKLCZ5GYeN7C5vexZgN7bDqyGF9jywIAWu4mqqijp6nK6ZJZanwM7sPsLA31+YUhhz5gbG4GO3DHDfsDvX5hXmSodNLu7hIlW97KDYWB67DyAucDaA5FXvE2pcrrW8Lg27iQi3P4QAP4Qp+Br4nHvDAoJYWDHMZapWiiFU3eOkhItIg911sQNLCwOk33OBIe1tQlRnWXPG6vGtLPIjKQQdWlLg/LHHHSe1V9Blr7wPrnnXfxiMeBT5qX5j0H1yclyIZZW5TAWLa4KiNmN7d4SsxA8gTcAennfGvx/elqqPNdJaKDXFUaRcrHILB7X5K3PnzwINHjTi5MvSOOOEzzv+jp0NjoUXZjYHSqqD0/vIHF4ohzqBsvkp56c1ULPC7EFGKEHwspBbS1iRbkpBxYpqmH+nYqlGSWKupCsUgOqzxNdlU/CCm5UdRgSzbKKijrBS0iapYZ/aaFTyMcw7ueIHYAI2k8/d1HABbw339XRU9dFZa+ANDIG2WcRsVaOSwtZralNvAx22uDazftCBRIKSJnzCUlBTOLGFh7zTfqovO97N0NrkUKHMv6PhiyihAqswsTId9EbMdTyTMPdAJ2XmRYdRfSy7gBoR7QlXIcwJLPUtusl7XRo727nYWUWIsLEWwAJVvDsmXVVLUNBVV0rpM1VLDEZC0jaAu2yqo3AG2wONGq48SBe8kyzMYluBqenVRcmwFy4FyemDPLeKF7wU1Uvs1SeSsfBL6wybBx902YdVxi8ev7RXZbl4+Kb2mX9iEagCPJm2+mObq+FafVT57U84x1aLI2SjsgNTtJkYsVy5LBiPHNpbY28Q7o2PmLmxwC5PQvGzlgBflY364bVV2Sx6pJPbpkVnaQjRHZdRLHcjljJ4d7OBVI0y1s6wlyIWMaAyIAPGQV2DNq0+ahT1x5q4dGhSVKST67t9OnVs6ul1ekqcbJKXMvdgyeCuNJ8up2p1pElBkZ9Rn0e9ba3dt5eeGFwFxy1dJURyUywdyquSJdYOrVz8C2tpxiz9k6IrO+YzKqglmKRAADcknTsAMCeaZNDSR09UJqipy2qcCrbRoJRCe6FgFbQzFjfa+lbXuL74KxP92MGTUS0jj/hUubPfGP6CPtDzPNFqO+hlkTLyoAkpo46i36zOjWPMkc7WA67YE1iioozmVNmIqZZg0MUdPAICZWXnJGrW8AbVpK7sU88HZ4xpo5aKHLpoBRRo8lUAD9lEq2XUT7pLHkfGWt5m9LgnKf6SrTmskKxUkTN7JDpA1Nq3lYDbVcXJ6tp/UBNpiDPs84b9goYoD+kPjlN73dt236gbKPRRi1xhnsNJTNJM7pq8Cd2LuWYGwQci3M77bb428KTtVz+N5kpalJ4KcMskFfF4rSgG9gvNQCRYEOCpIFrHAg8Mj7M8uqaKnqaaapp5CPDMx0szAlblCTbltoYXHU88F3BmUZrTTNHV1cdTShDoYj7TVcWBuL2tfmzdMAPEHCKmnWsqZ6vODIQqGmFliWx8YA1i97C2wJO45nDM7NqWpjy2nSrLd8FNwxuwBYlFJO9wmkb8uXTAk2c6zFaanlqH92JGc/QXt8zywBdhWXMKOWsk3lqpWYseZCkj837xv3sefbZmTulPlcG81XILgdFVha/oXsflG+GFk+XJTwRU8fuRIqD5KLX+Z54EFzCn7S4my7MqXOYwdDERVCjqLWv6koDz6xphsYzOJMkjrKaSml92QWuOakbqw9QbH6YAvUtQsiLIjBkdQysORBFwR6EYVuccI5pFX1M9AtM3tRBFTL+kg2syre9h5EK2wA2tj37Is3kgebJqo/bUzExH9ZL3IF+guGH3Xt8OGPmMDvFIkchidlIWQAEqSNjYgg2OAE5m2VUOVKz1M0lbmsq+AjxMjsLKyq2rSQbWZtTG3hHTB12Y53UTU7QVkciVVNpWQupGsMupGvyLFfeF733Nr4wocposhi9sqmaprZSQrnxPI55rEDcjmLsbnfc8hgX4nzXMI9NXU1ksNZIymly6C7AKWAtMo53FxY3JP8KiRz59k0VXA9POupHFj5g9CD0YHcH0ws+H8xbK6iDLs1CPEhLUVWRsuxSxJ9wWa33bgbjSQ1aB3aKNpVCSFFLqDcKxA1AHqAbi+KfEOQ09bCYKiMOh3HmptYMp5qw8xgQZfH+RSVVMrU5Aqad1np2J21rvpO9rMLjfbcY8+HON6WrQxyssFQvhmppjpZWtuLNbWvPcdOduWBGKurOHyIpw9Xlt/BKo8cAv7rdLehsPIj3cGkVPlmaoJ+7p6kDbUUBZeuk3GpD902wAF8RZRktHNFVx1i0skUgcRQsJFc7XHdC5XUvhuukWOO3EseYZuFlpaZqRae8kE8xKzSNpI0ooP2attctsfD6jB7lfCdDTv3kFJBG/RljFx8ja4xtYAD+y8UZolekTQxNpw+8olHviVj4i178+h2AvgwwD8Q5DUUtQ2Y5aqs7/ANapSbCcAbMvRZRvv1ufUNbyrtGy+VfHOtPIuzw1H2boQNwQ1r29L4AJMxoopo2jnRHjI8SuAR9b/wA8LDgXh41M9TmFNUzQQhjBSG4lvEh8W8wciNnBIVStt8aOd8RPmrNl+WMTEfDU1tjoRTzSM/HIw+lj8yD3Ksvjp4Y4IhZI1CqPQC349TgDDk4R74j2yqnqkBv3LaEiNuWpI1XX52YkemNnNMyhpYWmmdYokG7HYDyA8z0AG5xdxQzTJaepMZniSTum1oGFwGsRe3I7HrfoeYGAAXNDNntA0lMe5RZrxI7ArUBPhnUDwAsDZST0JHLA7kvE9SzzJJH/AJaW0VK1ClKWkp0N/d1WIYE23ubmxtbVerUTh+uaWOZBQzqzPSlvGrDl3S9bnYE2UC4YiyketNk9ZnrrPWKaWgBBSBdnntupc7HTzsduZ0gX14EmZRZQM4nMdLAlJlMcnjaNBGall9AAT6X929/esFc1LTpGixxqFRAFVVFgABYADoAMcUdIkSLFGioiCyqosAPIDGbxHxLTUSo1RKsettK3BJJ6mw30jmTyGBBQ4y4wjotEXdTVE0oYiGAXfQo8Tm3ugefMnlyNlZktK/dPLlEgrKVt58sqrF1ud7C9j6Ou5sPfIti1XwGsqUWolSmzL3qOugJ7iqX4QCCbMAbee+972OPOaoV8S9w9NnHeAB4wO6qFPvyOvL3QSxXwsL3AIsBIR9l0TDMmNHBVU9IY2NTDUA6Uk5KIyd2Pum53C6r9Bhw1M6xo0jsFRAWZjyAAuSfQDHphYdr2cSTPDk1KbzVLDvPupe9j6GxY/dQ+eBBW7N4zmWZ1WcOD3aHuqdT0Gm1/QhD+Mr4bGMvhrI46KmjpovdQczzYndmPqTc41MATExMTAC67VuEpJdGY0ZK1lML+Hm6jfbzZd7D4gWU3uMEfAnFMeY0iTrYOPDKgPuuBv9DzB8iMEWFLxdlc+T1bZtQqGppLe1QDYDfdh5AnfV8LE/CxsAXcdcKPVmCop5FiqqZy0TONSG9rhhY+QINiQRilwvwTDQGSvrJhPVEF5KmTYILb6QfdFttXOwsLDbBNw5n0FbAtRA2pG5jqp6qw6MP/AHGxxR404ZFfEkTySCJXDvEhAEwG4RidwL23B/OxAC7ruLKqtrYJYJjS0yEyR6ttUKbTVEwPKM/o0U8yTyIvhncL58lbAKiOORI2ZgneCxdQbBwL30t0vbCjyjLXqTPUZkppKONx7QreHWY/DFToB/mIxbl77Ha5tp8uJs+q8yamjpy1NFNIEo4UbS7BDZp5NJ8CIAdKDqCfhuRI9pIwwKsAQRYgi4I8iOowv847M1RzUZXO9DP+qhPdP6Mu9h8gVH6uPSu7S6WlmNKwnmWAKtRVKmpY2Ph8dupN72HO4FyCAdwyqwDKQQQCCOoO4PyOBAt4uOMwoRozWgkdRt7VTAMp9WXYL+K+i4I8l7Qctqbd3VxhjySQ923yAe1z8r4KMDec8B5dVXM1JEWPNlGhj82SxP1wARI4YXBBHmDfFLMckpp/09PDL/rI1b+YOAh+yClQ3paqspT/AKKbb8xf88ef/wBucwU3jz2qA++rP/OYD8sAMWnp0jUKiqijkqgAD6DbHM9QiDU7Ko82IA/PC5Xs2rmJMueVjX/U1J+XekfgBj2h7HaAnVUyVNU3nLMf8Nj+eANLOu0/LKfY1Ala9tMA7wk+Vx4L/NsYk+f51mA00NJ7DCf/AMipsHt6IVOm/wCy3oRzwZZLwlQ0u9PSxIw+PTdv42u35428ABHDfZpTQSe01DPWVRIYzTG9iP1VuQLdCdRHQjBvjqzgczbrgDpO0iKpnWmhinVJ+8SCrK+BnUG5Uc9IPX5XAwAcpUoWKB1LrzUEXHzHMYTnFkci1bUmbOTBO5ejr1Gk07nkpItZRsCCegbqSo9k+VyxJJNBqTN8vkZqlCWb2mMtctubvsd7cxY8ypw4KWWkzvLgWXVFKN1+KNxzsejKeR6ix5HAkVj5LIHbLaju4qhjqjVrinq7cnhI/q1T6psx2Km9i2+CsuqY6SEVzLLUoCNdgWUG3hLfEwAALC17deZ8uD+GpKanjhqpUqWgdjBIU8Ua20qLkk6tNxfoDbcC+NTiHPYKKBqid9KL+LHoqjqx8v7sCChx1xTHl1I9Q9i/uxoT77nkPkOZPQA4GeynhORNeZ1hLVdSL+Iborb7jozbbfCAqi2+MzhPLJ85q1zWtTTSxk+y053BsfePmL7k/EQPhUXbWAJiYmJgCYmJiYAmOskYYFWAKkWIIuCDzBHUY7YmAFBnWR1ORTvX0A7yicgz0x+AeY+6N7N8N7G68mTwzxHT10Inp31LyZTsyH9Vh0P5HmLjfGqRfY4V/EnAVRRytX5M3dyc5Kb4HHMhQdrc/AfPwlTsQDzPeHqes7r2iPvBE+tVJOm9reJb2YehB/nhX1WSNlC5nmhhSN9XdUiR7qiyFRrA6bkbbWKsBswwV8D9pNPWkQTf5PVg6Wie4DMOegnr9w2Yb7Hng1qqZJEaORVdGFmVhcEHmCDsRgBW8J5Flr0M+WTza5wBUVhVmFmIDg95ycICAdzvckXOMTKOJGj9uz9wdBIpqOG5AYA7XA5hVsT697bfB5n3AUYoKily1YqZ57ayQSHAN9JNyVB3HUAFtt8CPHFFFQy5PTzaly+m1PJIFJDSKLrq0j3mf/zG6DYSbXDnG9YlTLS5kkN46Q1TNCCDGBYlHBJBax6HbbnfYlyfjijnijl1NEJZe5RZV0sZLAhbb7m4wrUjkloauucFJs3qUp4QeYiZ7D8VDDyIRT1xb4Z0zZnBHf7OmlrKph0AEvcR3+WkHADmWrjLmMOhcc01DUNr7jmNrY9sI/gKUy5xBXte9d7Uy36IhCIPoFOCXsxcyZnnMhJsJwgBPLS8o2/AYEDLxh8V5mYoSI6mmglOmzzuAFXUNTWPvELqsNgTbfC/7ZcjiE9HOxkKz1UcUyGRtJTYGy3sp0qdxY73xX7Rcrp6fMsqU0pqIBC8IpwNZYILIo1nxWLqdz8OADjiDtBoaJu6mld5AqlgkZawNgGYgaRe42v1G24xkZr2kBK5KQIFhliRkqtV/wBKLRPoI2TWQpJPM7265MdOqZ6omh0w5lRgGJwNmVFvGwG11WOx6eIYr8Zz0FTDTV1PY0kMhoqgBCgWKRQOTAECNijLtsSMCTNrM6qVSizeRmaajlejrkvsRrsTpFgCQeg3Yp+rjV4UzIZXXyULFTR1IM9FIxso1DVpDHZVPu/MKfjxW4MyqoeqzHLauORkmiCyTBToMiAKkgbkGeMq/O+pcGXD/Ai/0fDR5iIqkxElSAQEF9lDbMQOXS4sLbYAHaCgfOEizekf2GuRmiY++jqrGwOwD+EjxWsdwRsNJvwRwumXU3cKxdmYvI5AGpzYEhRsosAAPIY2aKkjiRYokVEUWVVFgB6AYDeOe0mnorwRfb1ZOlYl3CseWsjry8AuxuNhzwICTiTiGnoYTPUOFXkBzZz0VR1P8uZsN8LXJ8lqc+nWurwY6FCTBTj4x5n0PVvi5Cw3NzhzgOorZVr85Yu/OOl+FBzswGwH3B5DUW5BpKoAsNgMAdYowoCqAqgWAAsAByAA5DHfExMATExMTAExMTEwBMTExMATExMTAApxpwDSZiLyL3cw92dANW3IN0dfQ8uhGAxc5zfJfDVoa6jHKZb6kHqTuPk9x9/DexwRgAd4X44oa4DuJlEhH6FyFkH7t9/mtx64IZEDAggEHmCLg4DOJuzDL6u7iPuJb3EsPh353K+6x9bX9RgejyXiHLx/k9RFXxDkkt9dvTWwI+XeH0GAGNX5LDM0DyJc0764rEgK1tPIGx28xtgMi7M+4irxTVBMtXGUDSjaMMzM9iovvqPTawxnwdrrQN3eZ0E1M36yi6n6NY2/ZLYI6DtPyqXlVqh8pVaP82AB/HAGLlfZoKTMKGppVURxI4qCXYs7mIoGCm4FybkC3yxzwLlOYUNVUiSkV4qqpeQzrOv2YOoi6Wu256frYN6LiCkl3iqoJP2JVb+RxohgeowAE9rXDtRW0kSUyhpY51kALBdgjrzP7Qx34+4Zqat6KelaFJqaQv8AaltNiFJFlBJ3VdttuuDMsB1GM6tz+ki3lqYI/wBuVV/mcAYeZ8HNWw05rJitXAxZZ6XwWueS6g1hYLf1XGhkHCNLSUxpEj1xs2p+9s+ttt2uLE7L0tsMZtf2nZVFzq0c+UStJ+aAgfjgdqO10zt3eWUM9S36zCyj6LqP8RXADRAttge4n43oqEHv5l1gX7pCGkP7t9h6tYeuAuTJ+IcwH+UVEVBEeaRX129dDE/TvB6jBBwz2X5fSWdo/aJb3Mk3i353C+6Dfra/rgAXfO83zrw0cZoaM85395x6MNz8k/jwZ8F8A0mXjUi95OfencAtvzC9EHoNz1JwVAY5wBMTExMATExMTAExMTEwBMTExMATExMTAExMTEwBMTExMATExMTAGPxX/VpPkcfJg/544xMQSipXY18u/Rr8sTEwDJmH6NvljIoeuJiYBFxuWPrLhL+qx/IYmJgGbOJiYmJIJiYmJgCYmJiYAmJiYmAJiYmJgD//2Q==" alt="Logo INTI" style="height:60px; border-radius:8px;">
    <div>
      <h1 style="margin:0;">📋 Expediente de Cortesía y Disciplina</h1>
      <p style="margin:4px 0 0;">Registro de deméritos + redenciones · Escala de consecuencias según acumulación</p>
    </div>
  </div>
  <div style="margin-top:12px;">
    <span class="badge-consecuencias">⚠️ 3 → Advertencia | 6 → Aviso familia | 10 → Suspensión | +10 → Reunión dirección | 15 → No promovido</span>
  </div>
</div>

    <div class="top-forms">
      <div class="register-group">
        <div class="form-group">
          <label>Apellidos (2)</label>
          <input type="text" id="lastNameInput" placeholder="González Pérez">
        </div>
        <div class="form-group">
          <label>Nombres (2)</label>
          <input type="text" id="firstNameInput" placeholder="María José">
        </div>
        <div class="form-group">
          <label>Código de sección</label>
          <select id="sectionCodeSelect"></select>
        </div>
        <div class="form-group" style="min-width:100px;">
          <label>NIE (7 dígitos)</label>
          <input type="text" id="nieInput" placeholder="1234567" maxlength="7">
        </div>
        <button id="addStudentBtn" class="hidden-for-teacher">➕ Registrar</button>
      </div>
      <div class="search-group">
        <div class="form-group">
          <label>Buscar por NIE (7 dígitos)</label>
          <input type="text" id="searchNie" placeholder="Ej: 1000001" maxlength="7">
        </div>
        <button id="searchBtn">🔍 Buscar</button>
      </div>
    </div>

    <div class="example-nies">
      🔍 <strong>NIE de ejemplo para buscar:</strong>
      <span id="exampleNie1">1000001</span>,
      <span id="exampleNie2">1000002</span>,
      <span id="exampleNie3">1000003</span>
    </div>

    <div id="searchResultBox" class="search-result-box">
      <div class="info-line"><strong>👤 Alumno:</strong> <span id="searchName"></span></div>
      <div class="info-line"><strong>📚 Código:</strong> <span id="searchCode" class="code-badge"></span></div>
      <div class="info-line"><strong>🏷️ NIE:</strong> <span id="searchNieDisplay"></span></div>
      <div class="info-line"><strong>⚖️ Deméritos:</strong> <span id="searchPoints"></span> · <span id="searchConsequence"></span></div>
    </div>

    <div class="dashboard">
      <div class="panel panel-left">
        <h2>📂 Secciones</h2>
        <div class="code-list" id="codeListContainer"></div>
        <!-- BOTÓN ELIMINADO -->
      </div>

      <div class="panel panel-right">
        <h2>⚙️ Gestionar alumno</h2>
        <div id="selectedStudentInfo" style="background:#f8fafc; border-radius:20px; padding:12px; margin-bottom:18px;">
          <span style="font-weight:bold;">👤 Ningún alumno seleccionado</span>
        </div>

        <div class="form-group">
          <label>📌 Causa del demérito</label>
          <select id="demeritCause">
            <option value="No saludar al entrar o salir del aula.">🚪 No saludar al entrar o salir del aula.</option>
            <option value="No decir 'por favor' al pedir algo.">🙏 No decir "por favor" al pedir algo.</option>
            <option value="No decir 'gracias' al recibir un favor, material o atención.">✨ No decir "gracias" al recibir un favor.</option>
            <option value="Usar un tono grosero o irrespetuoso hacia compañeros, docentes o personal.">🗣️ Tono grosero o irrespetuoso.</option>
            <option value="Poner apodos o sobrenombres.">🏷️ Poner apodos o sobrenombres.</option>
            <option value="No seguir las indicaciones generales de los maestros.">📢 No seguir indicaciones generales.</option>
          </select>
        </div>
        <div class="form-group">
          <label>📅 Fecha</label>
          <input type="date" id="demeritDate">
        </div>
        <button id="addDemeritBtn" style="width:100%; margin-bottom:16px;">➕ Agregar demérito (+1)</button>
        <hr>
        <h3>🔄 Redimir demérito</h3>
        <div class="form-group">
          <label>Motivo de redención</label>
          <input type="text" id="redemptionReason" placeholder="Ej: reflexión escrita, trabajo comunitario">
        </div>
        <button id="redeemBtn" class="success" style="width:100%;" disabled>✅ Redimir 1 (-1)</button>

        <div class="director-section hidden-for-teacher">
          <hr>
          <div class="flex-btns">
            <button id="deleteSelectedStudentBtn" class="danger" style="flex:1;" disabled>🗑️ Eliminar alumno</button>
          </div>
        </div>
        <hr>
        <button id="reportBtn" class="secondary" style="width:100%;">📄 Reportes avanzados</button>
      </div>
    </div>

    <div class="panel panel-full">
      <h2>📜 Expediente completo</h2>
      <div class="filter-buttons">
        <button id="filterAllBtn" class="active">🌐 Todos</button>
        <button id="filterMaleBtn">👨 Hombres</button>
        <button id="filterFemaleBtn">👩 Mujeres</button>
        <button id="filterCodeBtn">📂 Código</button>
        <span class="filter-indicator" id="filterIndicator">Filtro: Todos</span>
      </div>
      <div id="transactionHistoryPanel">
        <p style="color:gray;">Selecciona un alumno para ver su historial detallado. Usa los filtros para ver solo alumnos con deméritos de un género o código específico.</p>
      </div>
    </div>
    <footer>Sistema de registro | Cada infracción suma 1 demérito. Redención resta 1. Consecuencias automáticas según total.</footer>
  </div>
</div>

<!-- ===== MODAL DE CÓDIGOS ===== -->
<div class="modal-overlay" id="codeModal">
  <div class="modal">
    <button class="close-modal" id="closeCodeModal">&times;</button>
    <h2>📂 Seleccionar código de sección</h2>
    <div class="code-grid" id="codeGrid"></div>
    <div style="text-align:center; margin-top:16px;">
      <button id="clearCodeFilter" class="secondary">❌ Limpiar filtro</button>
    </div>
  </div>
</div>

<!-- ===== MODAL DE REPORTES ===== -->
<div class="modal-overlay" id="reportModal">
  <div class="modal">
    <button class="close-modal" id="closeModal">&times;</button>
    <h2>📄 Reportes avanzados</h2>
    <div class="filter-row">
      <div class="form-group">
        <label>Tipo de reporte</label>
        <select id="reportType">
          <option value="student">Por alumno</option>
          <option value="gender">Por género</option>
          <option value="cause">Por tipo de demérito</option>
        </select>
      </div>
      <div class="form-group" id="reportStudentGroup" style="display:none;">
        <label>Alumno</label>
        <select id="reportStudentSelect"></select>
      </div>
      <div class="form-group" id="reportGenderGroup" style="display:none;">
        <label>Género</label>
        <select id="reportGenderSelect">
          <option value="male">Hombres</option>
          <option value="female">Mujeres</option>
        </select>
      </div>
      <div class="form-group" id="reportCauseGroup" style="display:none;">
        <label>Tipo de demérito</label>
        <select id="reportCauseSelect">
          <option value="No saludar al entrar o salir del aula.">🚪 No saludar</option>
          <option value="No decir 'por favor' al pedir algo.">🙏 No decir por favor</option>
          <option value="No decir 'gracias' al recibir un favor, material o atención.">✨ No decir gracias</option>
          <option value="Usar un tono grosero o irrespetuoso hacia compañeros, docentes o personal.">🗣️ Tono grosero</option>
          <option value="Poner apodos o sobrenombres.">🏷️ Apodos</option>
          <option value="No seguir las indicaciones generales de los maestros.">📢 No seguir indicaciones</option>
        </select>
      </div>
      <div class="form-group">
        <label>Desde</label>
        <input type="date" id="reportDateFrom">
      </div>
      <div class="form-group">
        <label>Hasta</label>
        <input type="date" id="reportDateTo">
      </div>
      <button id="generateReportBtn">Generar</button>
    </div>
    <div class="report-content" id="reportContent">
      <p style="color:gray; text-align:center;">Selecciona el tipo de reporte, completa los datos y haz clic en "Generar".</p>
    </div>
    <button class="print-btn success" id="printReportBtn" style="display:none;">🖨️ Imprimir</button>
  </div>
</div>

<script>
  // ============================================================
  //  LISTA DE NOMBRES COMPLETA (1225 hombres + 350 mujeres)
  // ============================================================
  const NOMBRES_HOMBRES = [
    "Rosales Landaverde, Jorge Alberto",
    "Martínez Quintanilla, Carlos Eduardo",
    "Gómez Meléndez, Diego Alejandro",
    "Flores Henríquez, Mateo Sebastián",
    "Rodríguez Palacios, Juan Pablo",
    "Alvarado Benítez, Luis Fernando",
    "Gutiérrez Mendoza, Ángel Gabriel",
    "Castaneda Orellana, José Miguel",
    "Ramírez Vásquez, David Emmanuel",
    "López Interiano, Santiago André",
    "González Portillo, Samuel Isaías",
    "Pérez Lemus, Rodrigo Alexander",
    "Sánchez Cisneros, Adrián Josué",
    "Fuentes Zelaya, Cristopher Noel",
    "Cruz Guardado, Jonathan Alexis",
    "Meza Valladares, Daniel Omar",
    "Peña Barahona, Héctor René",
    "Aguilar Morán, Kevin Antonio",
    "Rivera Recinos, Christian Omar",
    "Romero Escalante, Bryan Esteven",
    "Torres Menjívar, Óscar Danilo",
    "Díaz Guardado, Walter Enrique",
    "Espinoza Calderón, Nelson Edgardo",
    "Castillo Beltrán, Javier Ernesto",
    "Ortiz Villalobos, César Augusto",
    "Serrano Renderos, Mario Roberto",
    "Ramos Munguía, Gerardo Alfonso",
    "Vásquez Cartagena, Josué David",
    "Henríquez Pleitez, Isaac Antonio",
    "Miranda Solórzano, Mauricio José",
    "Jovel Galdámez, Fabricio Alessandro",
    "Amaya Marroquín, Alexis Vladimir",
    "Menjívar Quijada, Franklin Geovanny",
    "Rivas Huezo, Edgar Alonso",
    "Ventura Zaldívar, Roberto Carlos",
    "Portillo Carpio, Julio César",
    "Orellana Arévalo, Néstor Iván",
    "Guardado Lainez, Henry Alexander",
    "Cabrera Monterrosa, Wilfredo José",
    "Zelaya Coreas, Marvin Antonio",
    "Quintanilla Lovato, Douglas Omar",
    "Quijada Granados, Edwin René",
    "Meléndez Peraza, Ronald Alexis",
    "Beltrán Alfaro, Erick Giovani",
    "Alfaro Castellanos, Rubén Darío",
    "Segovia Molina, Hugo Ernesto",
    "Molina Guevara, Gustavo Adolfo",
    "Guevara Ascencio, Alfredo José",
    "Ascencio Chicas, Jaime Humberto",
    "Chicas Villalta, Rafael Antonio",
    "Villalta Pineda, Víctor Manuel",
    "Pineda Cornejo, Arturo Enrique",
    "Cornejo Berríos, Francisco Javier",
    "Berríos Montoya, Rolando Antonio",
    "Montoya Saravia, Armando José",
    "Saravia Cáceres, René Mauricio",
    "Cáceres Trujillo, Eduardo Luis",
    "Trujillo Menéndez, Leonardo Fabio",
    "Menéndez Sandoval, Saúl Ernesto",
    "Sandoval Bonilla, Ricardo Alberto",
    "Bonilla Merino, Reynaldo Antonio",
    "Merino Cortez, Álvaro José",
    "Cortez Rosales, Manuel de Jesús",
    "Landaverde Gómez, Alan Josué",
    "Palacios Flores, Ian Alejandro",
    "Benítez Rodríguez, Thiago Valentín",
    "Mendoza Alvarado, Bruno Emiliano",
    "Orellana Gutiérrez, Gael Sebastián",
    "Vásquez Castaneda, Lucas Matías",
    "Interiano Ramírez, Enzo Maximiliano",
    "Portillo López, Liam Nicolás",
    "Lemus González, Axel Fernando",
    "Cisneros Pérez, Dylan Mateo",
    "Zelaya Sánchez, Leonel Antonio",
    "Guardado Fuentes, Iker Josué",
    "Valladares Cruz, Aarón David",
    "Barahona Meza, Alan René",
    "Morán Peña, Elías Samuel",
    "Recinos Aguilar, Jeremías Israel",
    "Escalante Rivera, Mathias Alessandro",
    "Menjívar Romero, Oliver Santiago",
    "Guardado Torres, Sergio Andrés",
    "Calderón Díaz, Claudio Alejandro",
    "Beltrán Espinoza, Franco Damián",
    "Villalobos Castillo, Ignacio Javier",
    "Renderos Ortiz, Gonzalo Tomás",
    "Munguía Serrano, Bautista Gabriel",
    "Cartagena Ramos, Santino Rafael",
    "Pleitez Vásquez, Benicio Daniel",
    "Solórzano Henríquez, Lorenzo Miguel",
    "Galdámez Miranda, Vicente Augusto",
    "Marroquín Jovel, Faustino José",
    "Quijada Amaya, Justo Pastor",
    "Huezo Menjívar, Marco Aurelio",
    "Zaldívar Rivas, León Cortés",
    "Carpio Ventura, Abelardo Antonio",
    "Arévalo Portillo, Amílcar Josué",
    "Lainez Orellana, Orlando Enrique",
    "Monterrosa Guardado, Arístides Miguel",
    "Coreas Cabrera, Reinaldo Ernesto",
    "Lovato Quintanilla, Jorge Andrés",
    "Granados Quijada, César Armando",
    "Peraza Meléndez, Carlos Alberto",
    "Alfaro Beltrán, Luis Miguel",
    "Castellanos Alfaro, Diego Fernando",
    "Molina Segovia, Mateo Alejandro",
    "Guevara Molina, Juan Carlos",
    "Ascencio Guevara, Ángel David",
    "Chicas Ascencio, Rodrigo René",
    "Villalta Chicas, Kevin Josué",
    "Pineda Villalta, Samuel Enrique",
    "Cornejo Pineda, Francisco Antonio",
    "Berríos Cornejo, José Roberto",
    "Montoya Berríos, Nelson Omar",
    "Saravia Montoya, Daniel Edgardo",
    "Cáceres Saravia, Héctor Alonso",
    "Trujillo Cáceres, Walter Alexis",
    "Menéndez Trujillo, Bryan Alexander",
    "Sandoval Menéndez, Mario Ernesto",
    "Bonilla Sandoval, Rafael Humberto",
    "Merino Bonilla, Óscar René",
    "Cortez Merino, Julio Alfredo",
    "Rosales Cortez, Cristian Omar",
    "Landaverde Rosales, Edwin Geovanny",
    "Gómez Landaverde, Hugo Alberto",
    "Flores Gómez, Sergio Iván",
    "Rodríguez Flores, Arturo Josué",
    "Alvarado Rodríguez, Alan Mauricio",
    "Gutiérrez Alvarado, Ricardo José",
    "Castaneda Gutiérrez, Wilfredo Antonio",
    "Ramírez Castaneda, Douglas Alexis",
    "López Ramírez, Ronald Enrique",
    "González López, Erick Vladimir",
    "Pérez González, Gustavo Adolfo",
    "Sánchez Pérez, Rubén Alexander",
    "Fuentes Sánchez, Isaac Emmanuel",
    "Cruz Fuentes, Jonathan André",
    "Meza Cruz, Mauricio René",
    "Peña Meza, Roberto Carlos",
    "Aguilar Peña, Gerardo Antonio",
    "Rivera Aguilar, Fabrizio Alessandro",
    "Romero Rivera, Leonardo Miguel",
    "Torres Romero, Néstor Iván",
    "Díaz Torres, Josué David",
    "Espinoza Díaz, Franklin Edgardo",
    "Castillo Espinoza, Orlando José",
    "Ortiz Castillo, Jaime Humberto",
    "Serrano Ortiz, Saúl Ernesto",
    "Ramos Serrano, Reinaldo Antonio",
    "Vásquez Ramos, Víctor Manuel",
    "Henríquez Vásquez, Bruno Alexander",
    "Miranda Henríquez, Ian Sebastián",
    "Jovel Miranda, Thiago Benjamín",
    "Amaya Jovel, Lucas Mateo",
    "Menjívar Amaya, Enzo Valentín",
    "Rivas Menjívar, Axel Fernando",
    "Ventura Rivas, Dylan Gabriel",
    "Portillo Ventura, Liam Nicolás",
    "Orellana Portillo, Gael Emiliano",
    "Guardado Orellana, Oliver Santiago",
    "Cabrera Guardado, Franco Damián",
    "Zelaya Cabrera, Ignacio Javier",
    "Quintanilla Zelaya, Gonzalo Tomás",
    "Quijada Quintanilla, Bautista Rafael",
    "Meléndez Quijada, Santino Daniel",
    "Beltrán Meléndez, Benicio Miguel",
    "Alfaro Beltrán, Lorenzo Augusto",
    "Segovia Alfaro, Vicente Faustino",
    "Molina Segovia, Justo Aurelio",
    "Guevara Molina, Marco Cortés",
    "Ascencio Guevara, Abelardo Josué",
    "Chicas Ascencio, Amílcar Enrique",
    "Villalta Chicas, Arístides Miguel",
    "Pineda Villalta, Douglas Omar",
    "Cornejo Pineda, Edwin René",
    "Berríos Cornejo, Ronald Alexis",
    "Montoya Berríos, Erick Giovani",
    "Saravia Montoya, Rubén Darío",
    "Cáceres Saravia, Hugo Ernesto",
    "Trujillo Cáceres, Gustavo Adolfo",
    "Menéndez Trujillo, Alfredo José",
    "Sandoval Menéndez, Jaime Humberto",
    "Bonilla Sandoval, Rafael Antonio",
    "Merino Bonilla, Víctor Manuel",
    "Cortez Merino, Arturo Enrique",
    "Rosales Cortez, Francisco Javier",
    "Landaverde Rosales, Rolando Antonio",
    "Gómez Landaverde, Armando José",
    "Flores Gómez, René Mauricio",
    "Rodríguez Flores, Eduardo Luis",
    "Alvarado Rodríguez, Leonardo Fabio",
    "Gutiérrez Alvarado, Saúl Ernesto",
    "Castaneda Gutiérrez, Ricardo Alberto",
    "Ramírez Castaneda, Reynaldo Antonio",
    "López Ramírez, Álvaro José",
    "González López, Manuel de Jesús",
    "Pérez González, Alan Josué",
    "Sánchez Pérez, Ian Alejandro",
    "Fuentes Sánchez, Thiago Valentín",
    "Cruz Fuentes, Bruno Emiliano",
    "Acuña Palacios, Aarón David",
    "Aguiñaga Mendoza, Adán Ernesto",
    "Alarcón Benítez, Alberto José",
    "Albarrán Gutiérrez, Aldo Mauricio",
    "Alcantara Castaneda, Alfonso René",
    "Almaraz Ramírez, Alfredo Isaías",
    "Altamirano López, Alonso Vladimir",
    "Anaya González, Álvaro Andrés",
    "Anguiano Pérez, Amado Cecilio",
    "Antúnez Sánchez, Amílcar Daniel",
    "Aranda Fuentes, Andrés Eduardo",
    "Arciniega Cruz, Ángel Fernando",
    "Arellano Meza, Aníbal Geovanny",
    "Armenta Peña, Anselmo Javier",
    "Arredondo Aguilar, Antonio Manuel",
    "Arreola Rivera, Apolinar Omar",
    "Arteaga Romero, Aquiles Roberto",
    "Atilano Torres, Ariel Sebastián",
    "Avalos Díaz, Armando Tadeo",
    "Avilés Espinoza, Artemio Valentín",
    "Bahena Castillo, Arturo Wilfredo",
    "Balderas Ortiz, Augusto Xavier",
    "Barajas Serrano, Aurelio Yoshua",
    "Bárcenas Ramos, Baltazar Zacarías",
    "Barragán Vásquez, Bartolomé Abel",
    "Barrera Henríquez, Benjamín Adolfo",
    "Barrientos Miranda, Benito Adrián",
    "Barros Jovel, Benigno Agustín",
    "Becerra Amaya, Beremundo Alan",
    "Bedolla Menjívar, Bernardo Alberto",
    "Bello Rivas, Blas Alejandro",
    "Benavides Ventura, Bonifacio Alexis",
    "Bermúdez Portillo, Boris Alfonso",
    "Bernal Orellana, Braulio Alfredo",
    "Bravo Guardado, Brandon Alonso",
    "Bustamante Cabrera, Brayan Amílcar",
    "Bustos Zelaya, Bruno Antonio",
    "Caballero Quintanilla, Camilo Aquiles",
    "Cabral Quijada, Candelario Ariel",
    "Cabrera Meléndez, Caralampio Aristeo",
    "Cáceres Beltrán, Carlos Arturo",
    "Cadena Alfaro, Casimiro Atilio",
    "Caldera Segovia, Casto Augusto",
    "Calvillo Molina, Cayetano Aurelio",
    "Camacho Guevara, Cecilio Baldomero",
    "Camargo Ascencio, Celedonio Baltazar",
    "Campos Chicas, Celso Bartolomé",
    "Canales Villalta, Cenobio Basilio",
    "Canseco Pineda, Cesareo Benigno",
    "Cantú Cornejo, Cipriano Benito",
    "Cárdenas Berríos, Ciriaco Benjamín",
    "Carmona Montoya, Cirilo Bernardo",
    "Carranza Saravia, Claudio Blas",
    "Carrasco Cáceres, Clemente Bonifacio",
    "Carrillo Trujillo, Cleofas Boris",
    "Carvajal Menéndez, Clodoveo Braulio",
    "Casillas Sandoval, Conrado Bruno",
    "Castañeda Bonilla, Constantino Camilo",
    "Castellanos Merino, Cornelio Candelario",
    "Castillo Cortez, Cosme Carlos",
    "Castro Rosales, Crisanto Casimiro",
    "Cavazos Landaverde, Crisóforo Casto",
    "Cazares Gómez, Cristiano Cayetano",
    "Ceja Flores, Cristino Cecilio",
    "Centeno Rodríguez, Cristóbal Celedonio",
    "Cervantes Alvarado, Cruz Celso",
    "Chacón Gutiérrez, Cuauhtémoc Cenobio",
    "Chapa Castaneda, Custodio Cesareo",
    "Chávez Ramírez, Dagoberto Cipriano",
    "Chavarria López, Damián Ciriaco",
    "Cisneros González, Dan Cirilo",
    "Clemente Pérez, Daniel Claudio",
    "Colunga Sánchez, Danilo Clemente",
    "Concha Fuentes, Dante Cleofas",
    "Contreras Cruz, Darío Conrado",
    "Cordero Meza, Demetrio Constantino",
    "Córdova Peña, Demóstenes Cornelio",
    "Corona Aguilar, Denis Cosme",
    "Coronado Rivera, Desiderio Crisanto",
    "Corral Romero, Diego Cristino",
    "Corrales Torres, Dimas Cristóbal",
    "Correa Díaz, Dionisio Custodio",
    "Cortéz Espinoza, Donato Dagoberto",
    "Covarrubias Castillo, Doroteo Damián",
    "Crespo Ortiz, Douglas Dan",
    "Cruz Serrano, Duilio Daniel",
    "Cuellar Ramos, Dylan Danilo",
    "Dávila Vásquez, Edelmiro Edgar",
    "Delgado Henríquez, Edgar Edgardo",
    "Delgadillo Miranda, Edilberto Edmundo",
    "Del Río Jovel, Edmundo Edward",
    "De Luna Amaya, Eduardo Efraín",
    "De la Cruz Menjívar, Efraín Eleazar",
    "De la O Rivas, Eleazar Eleuterio",
    "De la Rosa Ventura, Eleuterio Elías",
    "De la Torre Portillo, Elías Eligio",
    "Elías Orellana, Eligio Eliseo",
    "Elizondo Guardado, Eliseo Elmer",
    "Enríquez Cabrera, Elmer Eloy",
    "Escalante Zelaya, Eloy Elpidio",
    "Escamilla Quintanilla, Elpidio Elviro",
    "Escobar Quijada, Elviro Elvis",
    "Escobedo Meléndez, Elvis Emanuel",
    "Esparza Beltrán, Emanuel Emiliano",
    "Espino Alfaro, Emiliano Emilio",
    "Espinosa Segovia, Emilio Efrén",
    "Espinoza Molina, Efrén Enedino",
    "Esquivel Guevara, Enedino Enrique",
    "Estévez Ascencio, Enrique Enzo",
    "Estrada Chicas, Enzo Eulogio",
    "Fajardo Villalta, Eulogio Eusebio",
    "Farías Pineda, Eusebio Eustaquio",
    "Feliciano Cornejo, Eustaquio Eutiquio",
    "Fernández Berríos, Eutiquio Evaristo",
    "Fernando Montoya, Evaristo Evelio",
    "Ferrera Saravia, Evelio Exequiel",
    "Fierro Cáceres, Exequiel Ezequiel",
    "Figueroa Trujillo, Ezequiel Fabián",
    "Flores Menéndez, Fabián Fabricio",
    "Fonseca Sandoval, Fabricio Fausto",
    "Fragoso Bonilla, Fausto Federico",
    "Francisco Merino, Federico Feliciano",
    "Franco Cortez, Feliciano Felipe",
    "Fregoso Rosales, Felipe Félix",
    "Frías Landaverde, Félix Fermín",
    "Fuentes Gómez, Fermín Fernando",
    "Gabriel Flores, Fernando Fidel",
    "Gaona Rodríguez, Fidel Flavio",
    "Garay Alvarado, Flavio Florencio",
    "Garcés Gutiérrez, Florencio Florentino",
    "García Castaneda, Florentino Fortino",
    "Garduño Ramírez, Fortino Francisco",
    "Garibay López, Francisco Franco",
    "Garrido González, Franco Froilán",
    "Garza Pérez, Froilán Gabriel",
    "Gaytán Sánchez, Gabriel Gael",
    "Gil Fuentes, Gael Galo",
    "Girón Cruz, Galo Gaspar",
    "Godínez Meza, Gaspar Gastón",
    "Godoy Peña, Gastón Gaudencio",
    "Goldámez Aguilar, Gaudencio Gelasio",
    "Gómez Rivera, Gelasio Genero",
    "Gonzalo Romero, Genero Genaro",
    "González Torres, Genaro Gerardo",
    "Gracia Díaz, Gerardo Germán",
    "Granados Espinoza, Germán Gerónimo",
    "Guardado Castillo, Gerónimo Gervasio",
    "Gualdo Ortiz, Gervasio Gilberto",
    "Guerra Serrano, Gilberto Giraldo",
    "Guerrero Ramos, Giraldo Gonzalo",
    "Guevara Vásquez, Gonzalo Graciliano",
    "Guillén Henríquez, Graciliano Gregorio",
    "Gaona Miranda, Gregorio Gualberto",
    "Galarza Jovel, Gualberto Guadalupe",
    "Galván Amaya, Guadalupe Gualterio",
    "Gallegos Menjívar, Gualterio Gustavo",
    "Galindo Rivas, Gustavo Gutierre",
    "Gámez Ventura, Gutierre Guzmán",
    "Gaona Portillo, Guzmán Haroldo",
    "Garibay Orellana, Haroldo Heberto",
    "Garzón Guardado, Heberto Héctor",
    "Gasca Cabrera, Héctor Heliodoro",
    "Gatica Zelaya, Heliodoro Heraclio",
    "Gaxiola Quintanilla, Heraclio Heriberto",
    "Gil Quijada, Heriberto Hermenegildo",
    "Giraldo Meléndez, Hermenegildo Herminio",
    "Gobea Beltrán, Herminio Hermógenes",
    "Godoy Alfaro, Hermógenes Hernán",
    "Goitia Segovia, Hernán Hernando",
    "Govea Molina, Hernando Hilario",
    "Gracia Guevara, Hilario Hilarion",
    "Granillo Ascencio, Hilarion Hipólito",
    "Grijalva Chicas, Hipólito Homero",
    "Guajardo Villalta, Homero Honorato",
    "Guardado Pineda, Honorato Honorio",
    "Guerra Cornejo, Honorio Horacio",
    "Guerrero Berríos, Horacio Huberto",
    "Guevara Montoya, Huberto Hudson",
    "Guillén Saravia, Hudson Hugo",
    "Guitérrez Cáceres, Hugo Humberto",
    "Guzmán Trujillo, Humberto Ian",
    "Haro Menéndez, Ian Ignacio",
    "Henríquez Sandoval, Ignacio Iker",
    "Hernández Bonilla, Iker Isaías",
    "Herrera Merino, Isaías Ismael",
    "Huerta Cortez, Ismael Israel",
    "Hurtado Rosales, Israel Isaias",
    "Ibarra Landaverde, Isaias Isidoro",
    "Iglesias Gómez, Isidoro Isidro",
    "Infante Flores, Isidro Ismael",
    "Inzunza Rodríguez, Ismael Israel",
    "Iñiguez Alvarado, Israel Isaias",
    "Iracheta Gutiérrez, Isaias Isidoro",
    "Iriarte Castaneda, Isidoro Isidro",
    "Islas Ramírez, Isidro Ismael",
    "Iturbide López, Ismael Israel",
    "Izaguirre González, Israel Isaias",
    "Jaco Pérez, Isaias Isidoro",
    "Jácome Sánchez, Isidoro Isidro",
    "Jaime Fuentes, Isidro Ismael",
    "Jaramillo Cruz, Ismael Israel",
    "Jardín Meza, Israel Isaias",
    "Jasso Peña, Isaias Isidoro",
    "Jiménez Aguilar, Isidoro Isidro",
    "Jirón Rivera, Isidro Ismael",
    "Joachín Romero, Ismael Israel",
    "Joya Torres, Israel Isaias",
    "Juárez Díaz, Isaias Isidoro",
    "Junco Espinoza, Isidoro Isidro",
    "Júnior Castillo, Isidro Ismael",
    "Jure Ortiz, Ismael Israel",
    "Jurado Serrano, Israel Isaias",
    "Justiniano Ramos, Isaias Isidoro",
    "Larios Vásquez, Isidoro Isidro",
    "Lara Henríquez, Isidro Ismael",
    "Larrinaga Miranda, Ismael Israel",
    "Lasso Jovel, Israel Isaias",
    "Lastra Amaya, Isaias Isidoro",
    "Laureano Menjívar, Isidoro Isidro",
    "Laya Rivas, Isidro Ismael",
    "Lazcano Ventura, Ismael Israel",
    "Leal Portillo, Israel Isaias",
    "Leiva Orellana, Isaias Isidoro",
    "Lemus Guardado, Isidoro Isidro",
    "León Cabrera, Isidro Ismael",
    "Leyva Zelaya, Ismael Israel",
    "Licea Quintanilla, Israel Isaias",
    "Limón Quijada, Isaias Isidoro",
    "Linares Meléndez, Isidoro Isidro",
    "Lira Beltrán, Isidro Ismael",
    "Llamas Alfaro, Ismael Israel",
    "Llano Segovia, Israel Isaias",
    "Llanos Molina, Isaias Isidoro",
    "Loaiza Guevara, Isidoro Isidro",
    "Lobato Ascencio, Isidro Ismael",
    "Lodoza Chicas, Ismael Israel",
    "Lomas Villalta, Israel Isaias",
    "Lomelí Pineda, Isaias Isidoro",
    "Lona Cornejo, Isidoro Isidro",
    "Longoria Berríos, Isidro Ismael",
    "Lora Montoya, Ismael Israel",
    "Loredo Saravia, Israel Isaias",
    "Loria Cáceres, Isaias Isidoro",
    "Lozano Trujillo, Isidoro Isidro",
    "Lucero Menéndez, Isidro Ismael",
    "Lugo Sandoval, Ismael Israel",
    "Luis Bonilla, Israel Isaias",
    "Luján Merino, Isaias Isidoro",
    "Luna Cortez, Isidoro Isidro",
    "Macías Rosales, Isidro Ismael",
    "Madrigal Landaverde, Ismael Israel",
    "Madrid Gómez, Israel Isaias",
    "Magueyal Flores, Isaias Isidoro",
    "Maldonado Rodríguez, Isidoro Isidro",
    "Márquez Alvarado, Isidro Ismael",
    "Marroquín Gutiérrez, Ismael Israel",
    "Martínez Castaneda, Israel Isaias",
    "Mata Ramírez, Isaias Isidoro",
    "Mateo López, Isidoro Isidro",
    "Matías González, Isidro Ismael",
    "Mauricio Pérez, Ismael Israel",
    "Mayorga Sánchez, Israel Isaias",
    "Medina Fuentes, Isaias Isidoro",
    "Mejía Cruz, Isidoro Isidro",
    "Melchor Meza, Isidro Ismael",
    "Mellado Peña, Ismael Israel",
    "Mendoza Aguilar, Israel Isaias",
    "Mercado Rivera, Isaias Isidoro",
    "Merino Romero, Isidoro Isidro",
    "Mesa Torres, Isidro Ismael",
    "Meza Díaz, Ismael Israel",
    "Mier Espinoza, Israel Isaias",
    "Mijangos Castillo, Isaias Isidoro",
    "Milla Ortiz, Isidoro Isidro",
    "Millán Serrano, Isidro Ismael",
    "Mina Ramos, Ismael Israel",
    "Miranda Vásquez, Israel Isaias",
    "Mireles Henríquez, Isaias Isidoro",
    "Misa Miranda, Isidoro Isidro",
    "Moctezuma Jovel, Isidro Ismael",
    "Mójica Amaya, Ismael Israel",
    "Molina Menjívar, Israel Isaias",
    "Moncada Rivas, Isaias Isidoro",
    "Mondragón Ventura, Isidoro Isidro",
    "Monroy Portillo, Isidro Ismael",
    "Monsalve Orellana, Ismael Israel",
    "Montalvo Guardado, Israel Isaias",
    "Montaño Cabrera, Isaias Isidoro",
    "Montecinos Zelaya, Isidoro Isidro",
    "Montes Quintanilla, Isidro Ismael",
    "Montiel Quijada, Ismael Israel",
    "Montoya Meléndez, Israel Isaias",
    "Mora Beltrán, Isaias Isidoro",
    "Morales Alfaro, Isidoro Isidro",
    "Moreno Segovia, Isidro Ismael",
    "Morfín Molina, Ismael Israel",
    "Morín Guevara, Israel Isaias",
    "Morquecho Ascencio, Isaias Isidoro",
    "Mortera Chicas, Isidoro Isidro",
    "Moscoso Villalta, Isidro Ismael",
    "Moya Pineda, Ismael Israel",
    "Munguía Cornejo, Israel Isaias",
    "Muñoz Berríos, Isaias Isidoro",
    "Murcia Montoya, Isidoro Isidro",
    "Murillo Saravia, Isidro Ismael",
    "Muro Cáceres, Ismael Israel",
    "Nájera Trujillo, Israel Isaias",
    "Naranjo Menéndez, Isaias Isidoro",
    "Narváez Sandoval, Isidoro Isidro",
    "Navarro Bonilla, Isidro Ismael",
    "Negrete Merino, Ismael Israel",
    "Neira Cortez, Israel Isaias",
    "Neri Rosales, Isaias Isidoro",
    "Nieto Landaverde, Isidoro Isidro",
    "Nino Gómez, Isidro Ismael",
    "Noguez Flores, Ismael Israel",
    "Noriega Rodríguez, Israel Isaias",
    "Novoa Alvarado, Isaias Isidoro",
    "Núñez Gutiérrez, Isidoro Isidro",
    "Obando Castaneda, Isidro Ismael",
    "Ocampo Ramírez, Ismael Israel",
    "Ochoa López, Israel Isaias",
    "Olaiz González, Isaias Isidoro",
    "Olano Pérez, Isidoro Isidro",
    "Oliva Sánchez, Isidro Ismael",
    "Olivas Fuentes, Ismael Israel",
    "Olivera Cruz, Israel Isaias",
    "Orellana Meza, Isaias Isidoro",
    "Ornelas Peña, Isidoro Isidro",
    "Orozco Aguilar, Isidro Ismael",
    "Orta Rivera, Ismael Israel",
    "Ortíz Romero, Israel Isaias",
    "Osorio Torres, Isaias Isidoro",
    "Otero Díaz, Isidoro Isidro",
    "Othon Espinoza, Isidro Ismael",
    "Oviedo Castillo, Ismael Israel",
    "Pacheco Ortiz, Israel Isaias",
    "Padilla Serrano, Isaias Isidoro",
    "Páez Ramos, Isidoro Isidro",
    "Palacios Vásquez, Isidro Ismael",
    "Palomino Henríquez, Ismael Israel",
    "Paniagua Miranda, Israel Isaias",
    "Pantoja Jovel, Isaias Isidoro",
    "Parada Amaya, Isidoro Isidro",
    "Parra Menjívar, Isidro Ismael",
    "Partida Rivas, Ismael Israel",
    "Pasarán Ventura, Israel Isaias",
    "Patiño Portillo, Isaias Isidoro",
    "Pavón Orellana, Isidoro Isidro",
    "Paz Guardado, Isidro Ismael",
    "Peña Cabrera, Ismael Israel",
    "Peralta Zelaya, Israel Isaias",
    "Perea Quintanilla, Isaias Isidoro",
    "Peres Quijada, Isidoro Isidro",
    "Pérez Meléndez, Isidro Ismael",
    "Pichardo Beltrán, Ismael Israel",
    "Pineda Alfaro, Israel Isaias",
    "Piñón Segovia, Isaias Isidoro",
    "Pizarro Molina, Isidoro Isidro",
    "Plascencia Guevara, Isidro Ismael",
    "Plata Ascencio, Ismael Israel",
    "Polanco Chicas, Israel Isaias",
    "Pompa Villalta, Isaias Isidoro",
    "Ponce Pineda, Isidoro Isidro",
    "Portillo Cornejo, Isidro Ismael",
    "Portugal Berríos, Ismael Israel",
    "Posada Montoya, Israel Isaias",
    "Preciado Saravia, Isaias Isidoro",
    "Prieto Cáceres, Isidoro Isidro",
    "Puente Trujillo, Isidro Ismael",
    "Puerta Menéndez, Ismael Israel",
    "Pulido Sandoval, Israel Isaias",
    "Quezada Bonilla, Isaias Isidoro",
    "Quijada Merino, Isidoro Isidro",
    "Quintero Cortez, Isidro Ismael",
    "Quiroz Rosales, Ismael Israel",
    "Quintana Landaverde, Israel Isaias",
    "Rábago Gómez, Isaias Isidoro",
    "Rangel Flores, Isidoro Isidro",
    "Rascón Rodríguez, Isidro Ismael",
    "Rea Alvarado, Ismael Israel",
    "Rebollar Gutiérrez, Israel Isaias",
    "Redondo Castaneda, Isaias Isidoro",
    "Regalado Ramírez, Isidoro Isidro",
    "Rentería López, Isidro Ismael",
    "Requena González, Ismael Israel",
    "Reséndiz Pérez, Israel Isaias",
    "Retana Sánchez, Isaias Isidoro",
    "Reyes Fuentes, Isidoro Isidro",
    "Reyna Cruz, Isidro Ismael",
    "Reynoso Meza, Ismael Israel",
    "Rincón Peña, Israel Isaias",
    "Ríos Aguilar, Isaias Isidoro",
    "Riva Rivera, Isidoro Isidro",
    "Rivera Romero, Isidro Ismael",
    "Rivero Torres, Ismael Israel",
    "Robledo Díaz, Israel Isaias",
    "Robles Espinoza, Isaias Isidoro",
    "Rocha Castillo, Isidoro Isidro",
    "Rodas Ortiz, Isidro Ismael",
    "Rodela Serrano, Ismael Israel",
    "Rojas Ramos, Israel Isaias",
    "Rojo Vásquez, Isaias Isidoro",
    "Román Henríquez, Isidoro Isidro",
    "Romero Miranda, Isidro Ismael",
    "Romo Jovel, Ismael Israel",
    "Rosales Amaya, Israel Isaias",
    "Rosario Menjívar, Isaias Isidoro",
    "Rosas Rivas, Isidoro Isidro",
    "Rosendo Ventura, Isidro Ismael",
    "Ruano Portillo, Ismael Israel",
    "Rubalcava Orellana, Israel Isaias",
    "Rubio Guardado, Isaias Isidoro",
    "Ruelas Cabrera, Isidoro Isidro",
    "Ruiz Zelaya, Isidro Ismael",
    "Saavedra Quintanilla, Ismael Israel",
    "Sáenz Quijada, Israel Isaias",
    "Salas Meléndez, Isaias Isidoro",
    "Salazar Beltrán, Isidoro Isidro",
    "Salcedo Alfaro, Isidro Ismael",
    "Saldaña Segovia, Ismael Israel",
    "Saldivar Molina, Israel Isaias",
    "Salgado Guevara, Isaias Isidoro",
    "Salinas Ascencio, Isidoro Isidro",
    "Salmerón Chicas, Isidro Ismael",
    "Salomón Villalta, Ismael Israel",
    "Saltillo Pineda, Israel Isaias",
    "Salvatierra Cornejo, Isaias Isidoro",
    "Samayoa Berríos, Isidoro Isidro",
    "Sanabria Montoya, Isidro Ismael",
    "Sánchez Saravia, Ismael Israel",
    "Sandoval Cáceres, Israel Isaias",
    "Sanguinés Trujillo, Isaias Isidoro",
    "Santamaría Menéndez, Isidoro Isidro",
    "Santana Sandoval, Isidro Ismael",
    "Santiago Bonilla, Ismael Israel",
    "Santillán Merino, Israel Isaias",
    "Santos Cortez, Isaias Isidoro",
    "Sarmiento Landaverde, Isidoro Isidro",
    "Sarria Gómez, Isidro Ismael",
    "Sauceda Flores, Ismael Israel",
    "Saucedo Rodríguez, Israel Isaias",
    "Sauri Alvarado, Isaias Isidoro",
    "Sayavedra Gutiérrez, Isidoro Isidro",
    "Segovia Castaneda, Isidro Ismael",
    "Serna Ramírez, Ismael Israel",
    "Serpa López, Israel Isaias",
    "Serrano González, Isaias Isidoro",
    "Sevilla Pérez, Isidoro Isidro",
    "Sierra Sánchez, Isidro Ismael",
    "Sifuentes Fuentes, Ismael Israel",
    "Sigüenza Cruz, Israel Isaias",
    "Silva Meza, Isaias Isidoro",
    "Simental Peña, Isidoro Isidro",
    "Simeón Aguilar, Isidro Ismael",
    "Simon Rivera, Ismael Israel",
    "Siqueiros Romero, Israel Isaias",
    "Solano Torres, Isaias Isidoro",
    "Solares Díaz, Isidoro Isidro",
    "Solís Espinoza, Isidro Ismael",
    "Solórzano Castillo, Ismael Israel",
    "Soria Ortiz, Israel Isaias",
    "Soriano Serrano, Isaias Isidoro",
    "Soto Ramos, Isidoro Isidro",
    "Suárez Vásquez, Isidro Ismael",
    "Subías Henríquez, Ismael Israel",
    "Suero Miranda, Israel Isaias",
    "Suncín Jovel, Isaias Isidoro",
    "Taboada Amaya, Isidoro Isidro",
    "Tafolla Menjívar, Isidro Ismael",
    "Tamayo Rivas, Ismael Israel",
    "Tapia Ventura, Israel Isaias",
    "Taracena Portillo, Isaias Isidoro",
    "Téllez Orellana, Isidoro Isidro",
    "Tenorio Guardado, Isidro Ismael",
    "Terán Cabrera, Ismael Israel",
    "Terrazas Zelaya, Israel Isaias",
    "Tirado Quintanilla, Isaias Isidoro",
    "Tisnado Quijada, Isidoro Isidro",
    "Toloza Meléndez, Isidro Ismael",
    "Tome Beltrán, Ismael Israel",
    "Torres Alfaro, Israel Isaias",
    "Trejo Segovia, Isaias Isidoro",
    "Treviño Molina, Isidoro Isidro",
    "Trujillo Guevara, Isidro Ismael",
    "Tuñas Ascencio, Ismael Israel",
    "Turcios Chicas, Israel Isaias",
    "Ugalde Villalta, Isaias Isidoro",
    "Ugarte Pineda, Isidoro Isidro",
    "Ulate Cornejo, Isidro Ismael",
    "Ulloa Berríos, Ismael Israel",
    "Umaña Montoya, Israel Isaias",
    "Uribe Saravia, Isaias Isidoro",
    "Urías Cáceres, Isidoro Isidro",
    "Urrutia Trujillo, Isidro Ismael",
    "Urzúa Menéndez, Ismael Israel",
    "Uzcanga Sandoval, Israel Isaias",
    "Valadez Bonilla, Isaias Isidoro",
    "Valdés Merino, Isidoro Isidro",
    "Valdez Cortez, Isidro Ismael",
    "Valencia Rosales, Ismael Israel",
    "Valenzuela Landaverde, Israel Isaias",
    "Valladares Gómez, Isaias Isidoro",
    "Valle Flores, Isidoro Isidro",
    "Vallejo Rodríguez, Isidro Ismael",
    "Valles Alvarado, Ismael Israel",
    "Varela Gutiérrez, Israel Isaias",
    "Vargas Castaneda, Isaias Isidoro",
    "Vásquez Ramírez, Isidoro Isidro",
    "Vázquez López, Isidro Ismael",
    "Vega González, Ismael Israel",
    "Velasco Pérez, Israel Isaias",
    "Velásquez Sánchez, Isaias Isidoro",
    "Velázquez Fuentes, Isidoro Isidro",
    "Vélez Cruz, Isidro Ismael",
    "Venegas Meza, Ismael Israel",
    "Vera Peña, Israel Isaias",
    "Verdugo Aguilar, Isaias Isidoro",
    "Vergara Rivera, Isidoro Isidro",
    "Verján Romero, Isidro Ismael",
    "Vianey Torres, Ismael Israel",
    "Vides Díaz, Israel Isaias",
    "Vieyra Espinoza, Isaias Isidoro",
    "Vilches Castillo, Isidoro Isidro",
    "Villegas Ortiz, Isidro Ismael",
    "Villacorta Serrano, Ismael Israel",
    "Villafuerte Ramos, Israel Isaias",
    "Villagómez Vásquez, Isaias Isidoro",
    "Villalba Henríquez, Isidoro Isidro",
    "Villalobos Miranda, Isidro Ismael",
    "Villalón Jovel, Ismael Israel",
    "Villalpando Amaya, Israel Isaias",
    "Villanueva Menjívar, Isaias Isidoro",
    "Villar Rivas, Isidoro Isidro",
    "Villareal Ventura, Isidro Ismael",
    "Villarreal Portillo, Ismael Israel",
    "Villaseñor Orellana, Israel Isaias",
    "Villatoro Guardado, Isaias Isidoro",
    "Villaverde Cabrera, Isidoro Isidro",
    "Villegas Zelaya, Isidro Ismael",
    "Viveros Quintanilla, Ismael Israel",
    "Vizcarra Quijada, Israel Isaias",
    "Vizcaíno Meléndez, Isaias Isidoro",
    "Xicoténcatl Beltrán, Isidoro Isidro",
    "Yáñez Alfaro, Isidro Ismael",
    "Yepez Segovia, Ismael Israel",
    "Yerena Molina, Israel Isaias",
    "Yocupicio Guevara, Isaias Isidoro",
    "Yoguez Ascencio, Isidoro Isidro",
    "Yáñez Chicas, Isidro Ismael",
    "Zacarías Villalta, Ismael Israel",
    "Zaldívar Pineda, Israel Isaias",
    "Zambrano Cornejo, Isaias Isidoro",
    "Zamarripa Berríos, Isidoro Isidro",
    "Zamora Montoya, Isidro Ismael",
    "Zavala Saravia, Ismael Israel",
    "Zayas Cáceres, Israel Isaias",
    "Zepeda Trujillo, Isaias Isidoro",
    "Zermeño Menéndez, Isidoro Isidro",
    "Zetina Sandoval, Isidro Ismael",
    "Ziur Bonilla, Ismael Israel",
    "Zorrilla Merino, Israel Isaias",
    "Zubillaga Cortez, Isaias Isidoro",
    "Zúñiga Rosales, Isidoro Isidro"
  ];

  const NOMBRES_MUJERES = [
    "Rosales Landaverde, María Fernanda",
    "Martínez Quintanilla, Ana Sofía",
    "Gómez Meléndez, Valentina Isabella",
    "Flores Henríquez, Camila Alejandra",
    "Rodríguez Palacios, Lucía Gabriela",
    "Alvarado Benítez, Emma Victoria",
    "Gutiérrez Mendoza, Mía Paulina",
    "Castaneda Orellana, Renata Jimena",
    "Ramírez Vásquez, Zoe Valeria",
    "López Interiano, Sofía Elena",
    "González Portillo, Martina Isabel",
    "Pérez Lemus, Julieta Fernanda",
    "Sánchez Cisneros, Alicia Carmen",
    "Fuentes Zelaya, Clara Inés",
    "Cruz Guardado, Rebeca Andrea",
    "Meza Valladares, Carla Antonella",
    "Peña Barahona, Paola Carolina",
    "Aguilar Morán, Vanessa Lissette",
    "Rivera Recinos, Daniela Michelle",
    "Romero Escalante, Gabriela Beatriz",
    "Torres Menjívar, Laura Cristina",
    "Díaz Guardado, Patricia Elena",
    "Espinoza Calderón, Sandra Maribel",
    "Castillo Beltrán, Jessica Paola",
    "Ortiz Villalobos, Karen Judith",
    "Serrano Renderos, Cynthia Raquel",
    "Ramos Munguía, Glenda Elizabeth",
    "Vásquez Cartagena, Norma Estela",
    "Henríquez Pleitez, Xiomara Alexandra",
    "Miranda Solórzano, Wendy Verónica",
    "Jovel Galdámez, Andrea Leticia",
    "Amaya Marroquín, Brenda Marielos",
    "Menjívar Quijada, Cindy Marisol",
    "Rivas Huezo, Diana Elena",
    "Ventura Zaldívar, Erica Yaneth",
    "Portillo Carpio, Fanny Maribel",
    "Orellana Arévalo, Gretel Abigail",
    "Guardado Lainez, Heidi Paola",
    "Cabrera Monterrosa, Iris Jacqueline",
    "Zelaya Coreas, Jennifer Michell",
    "Quintanilla Lovato, Kiara Aracely",
    "Quijada Granados, Lorena Gabriela",
    "Meléndez Peraza, María José",
    "Beltrán Alfaro, Nelly Carolina",
    "Alfaro Castellanos, Odeth Magdalena",
    "Segovia Molina, Pamela Raquel",
    "Molina Guevara, Rosario Itzel",
    "Guevara Ascencio, Silvia Marcela",
    "Ascencio Chicas, Teresa De Jesús",
    "Chicas Villalta, Ursula Verónica",
    "Villalta Pineda, Vilma Patricia",
    "Pineda Cornejo, Wendy Beatriz",
    "Cornejo Berríos, Yessenia Lissette",
    "Berríos Montoya, Zulema Mariel",
    "Montoya Saravia, Alba Nohemí",
    "Saravia Cáceres, Blanca Alicia",
    "Cáceres Trujillo, Carmen Cecilia",
    "Trujillo Menéndez, Dolores Consuelo",
    "Menéndez Sandoval, Elena María",
    "Sandoval Bonilla, Flor De María",
    "Bonilla Merino, Graciela Esperanza",
    "Merino Cortez, Hortencia Anahí",
    "Cortez Rosales, Inés Marisol",
    "Landaverde Gómez, Julia Elena",
    "Palacios Flores, Karla Patricia",
    "Benítez Rodríguez, Lidia Ester",
    "Mendoza Alvarado, Maritza Idalia",
    "Orellana Gutiérrez, Nancy Francisca",
    "Vásquez Castaneda, Olga Margarita",
    "Interiano Ramírez, Perla Jeannette",
    "Portillo López, Reina Maricela",
    "Lemus González, Rosa Amalia",
    "Cisneros Pérez, Sara Azucena",
    "Zelaya Sánchez, Tania Michelle",
    "Guardado Fuentes, Úrsula Carolina",
    "Valladares Cruz, Verónica Leticia",
    "Barahona Meza, Waleska Beatriz",
    "Morán Peña, Xenia Alejandra",
    "Recinos Aguilar, Yesenia Maribel",
    "Escalante Rivera, Zenaida Beatriz",
    "Menjívar Romero, Agustina Esperanza",
    "Guardado Torres, Amalia Celeste",
    "Calderón Díaz, Bernarda Eugenia",
    "Beltrán Espinoza, Catalina Isabel",
    "Villalobos Castillo, Clemencia Aurora",
    "Renderos Ortiz, Domitila Angélica",
    "Munguía Serrano, Elvira Concepción",
    "Cartagena Ramos, Feliciana Belén",
    "Pleitez Vásquez, Genoveva Soledad",
    "Solórzano Henríquez, Herminia Leticia",
    "Galdámez Miranda, Irma Nelly",
    "Marroquín Jovel, Justina Ivonne",
    "Quijada Amaya, Leonor Griselda",
    "Huezo Menjívar, Magdalena Rosalinda",
    "Zaldívar Rivas, Natividad Celina",
    "Carpio Ventura, Oliva Ofelia",
    "Arévalo Portillo, Petrona Filomena",
    "Lainez Orellana, Rafaela Jacinta",
    "Monterrosa Guardado, Rufina Francisca",
    "Coreas Cabrera, Susana Nicolasa",
    "Lovato Quintanilla, Teodora Tomasa",
    "Granados Quijada, Vicenta Gregoria",
    "Peraza Meléndez, Albina Leonor",
    "Alfaro Beltrán, Benita Rosaura",
    "Castellanos Alfaro, Celia Amelia",
    "Molina Segovia, Dorotea Candelaria",
    "Guevara Molina, Eduviges Blanca",
    "Ascencio Guevara, Filomena Argentina",
    "Chicas Ascencio, Gertrudis Matilde",
    "Villalta Chicas, Hilda Ernestina",
    "Pineda Villalta, Imelda Amparo",
    "Cornejo Pineda, Jovita Alvarada",
    "Berríos Cornejo, Laurita Genoveva",
    "Montoya Berríos, Modesta Bernarda",
    "Saravia Montoya, Norberta Clotilde",
    "Cáceres Saravia, Otilia Luisa",
    "Trujillo Cáceres, Pastora Hortensia",
    "Menéndez Trujillo, Quintina Inocencia",
    "Sandoval Menéndez, Ramona Didáctica",
    "Bonilla Sandoval, Sabina Nereida",
    "Merino Bonilla, Tiburcia Pilar",
    "Cortez Merino, Úrsula Filomena",
    "Rosales Cortez, Victoria Eulalia",
    "Landaverde Rosales, Wilma Matilde",
    "Gómez Landaverde, Yolanda Crisanta",
    "Flores Gómez, Zoraida Eduviges",
    "Rodríguez Flores, Aracelis Lourdes",
    "Alvarado Rodríguez, Belisaria Yolanda",
    "Gutiérrez Alvarado, Concepción Felicita",
    "Castaneda Gutiérrez, Divina Maria",
    "Ramírez Castaneda, Enriqueta Consuelo",
    "López Ramírez, Fernanda Esperanza",
    "González López, Graciela Raquel",
    "Pérez González, Hermelinda Rosa",
    "Sánchez Pérez, Indira Rocío",
    "Fuentes Sánchez, Jacinta Clemencia",
    "Cruz Fuentes, Kilma Cecilia",
    "Meza Cruz, Libertad Adela",
    "Peña Meza, Manuela Rubí",
    "Aguilar Peña, Noemí Esther",
    "Rivera Aguilar, Ofelia Berenice",
    "Romero Rivera, Purísima Concepción",
    "Torres Romero, Rosaura Elizabeth",
    "Díaz Torres, Silvina Carolina",
    "Espinoza Díaz, Trinidad Inés",
    "Castillo Espinoza, Urbana María",
    "Ortiz Castillo, Virginia Fernanda",
    "Serrano Ortiz, Xiomara Guiselle",
    "Ramos Serrano, Yadira Cristela",
    "Vásquez Ramos, Zulma Reina",
    "Henríquez Vásquez, Alejandra Vanessa",
    "Miranda Henríquez, Brissa Anahí",
    "Jovel Miranda, Celina Rosario",
    "Amaya Jovel, Daniela Antonella",
    "Menjívar Amaya, Esmeralda Jasmin",
    "Rivas Menjívar, Fabiola Patricia",
    "Ventura Rivas, Glenda Maricela",
    "Portillo Ventura, Haidee Yamileth",
    "Orellana Portillo, Iliana Eunice",
    "Guardado Orellana, Jazmín Lorena",
    "Cabrera Guardado, Karina Elizabeth",
    "Zelaya Cabrera, Linda Marisol",
    "Quintanilla Zelaya, Melisa Alejandra",
    "Quijada Quintanilla, Nidia Raquel",
    "Meléndez Quijada, Oriana Elisa",
    "Beltrán Meléndez, Priscila Marie",
    "Alfaro Beltrán, Rebeca Alhelí",
    "Segovia Alfaro, Sharol Antonella",
    "Molina Segovia, Tatiana María",
    "Guevara Molina, Uva Alicia",
    "Ascencio Guevara, Vanessa Anahí",
    "Chicas Ascencio, Wendy Carolina",
    "Villalta Chicas, Xóchitl Araceli",
    "Pineda Villalta, Yuridia Concepción",
    "Cornejo Pineda, Zayda Beatriz",
    "Berríos Cornejo, Amanda Esperanza",
    "Montoya Berríos, Betzabe Leticia",
    "Saravia Montoya, Cecilia Irina",
    "Cáceres Saravia, Débora Sarai",
    "Trujillo Cáceres, Elisa Mariana",
    "Menéndez Trujillo, Florinda Belén",
    "Sandoval Menéndez, Grecia Cecilia",
    "Bonilla Sandoval, Haydeé del Carmen",
    "Merino Bonilla, Ingrid Violeta",
    "Cortez Merino, Jéssica Mariela",
    "Rosales Cortez, Kathia Maricela",
    "Landaverde Rosales, Laura Elena",
    "Gómez Landaverde, Mabel Cristina",
    "Flores Gómez, Nayeli Paola",
    "Rodríguez Flores, Omaira del Carmen",
    "Alvarado Rodríguez, Paulina Gisselle",
    "Gutiérrez Alvarado, Rosmery Arlette",
    "Castaneda Gutiérrez, Suyapa Eleonora",
    "Ramírez Castaneda, Tania Raquel",
    "López Ramírez, Uliana Marisol",
    "González López, Viviana Gabriela",
    "Pérez González, Wendy Azucena",
    "Sánchez Pérez, Ximena Alejandra",
    "Fuentes Sánchez, Yamileth Sarai",
    "Cruz Fuentes, Zuleika Estefanía",
    "Acuña Palacios, Adriana Maribel",
    "Aguiñaga Mendoza, Beatriz Elena",
    "Alarcón Benítez, Carla Patricia",
    "Albarrán Gutiérrez, Diana Carolina",
    "Alcantara Castaneda, Edith Marisol",
    "Almaraz Ramírez, Fanny Lissette",
    "Altamirano López, Gaby Elizabeth",
    "Anaya González, Heydi Paola",
    "Anguiano Pérez, Iris Guadalupe",
    "Antúnez Sánchez, Jessenia Raquel",
    "Aranda Fuentes, Karina Michelle",
    "Arciniega Cruz, Lorena Beatriz",
    "Arellano Meza, Mónica Alejandra",
    "Armenta Peña, Nancy Estela",
    "Arredondo Aguilar, Olga Lidia",
    "Arreola Rivera, Patricia Ester",
    "Arteaga Romero, Reina Isabel",
    "Atilano Torres, Sara Julissa",
    "Avalos Díaz, Tania Maribel",
    "Avilés Espinoza, Ursula Paulina",
    "Bahena Castillo, Verónica Marisela",
    "Balderas Ortiz, Wendy Gabriela",
    "Barajas Serrano, Xenia Yolanda",
    "Bárcenas Ramos, Yessica Anahí",
    "Barragán Vásquez, Zulema Andrea",
    "Barrera Henríquez, Ada Ruth",
    "Barrientos Miranda, Brenda Liseth",
    "Barros Jovel, Claudia Marcela",
    "Becerra Amaya, Daysi Marlene",
    "Bedolla Menjívar, Eva Noemí",
    "Bello Rivas, Fatima del Carmen",
    "Benavides Ventura, Gilda María",
    "Bermúdez Portillo, Hilda Marina",
    "Bernal Orellana, Ilse Daniela",
    "Bravo Guardado, Jacqueline Madai",
    "Bustamante Cabrera, Katia Vanesa",
    "Bustos Zelaya, Lesly Samanta",
    "Caballero Quintanilla, María Fernanda",
    "Cabral Quijada, Nubia Celeste",
    "Cabrera Meléndez, Odilia Marisol",
    "Cáceres Beltrán, Perla María",
    "Cadena Alfaro, Rocío del Carmen",
    "Caldera Segovia, Silvia Elena",
    "Calvillo Molina, Tania Elizabeth",
    "Camacho Guevara, Victoria Ester",
    "Camargo Ascencio, Wendy Marisol",
    "Campos Chicas, Xenia Raquel",
    "Canales Villalta, Yeimy Carolina",
    "Canseco Pineda, Zulma Cristela",
    "Cantú Cornejo, Alma Delia",
    "Cárdenas Berríos, Blanca Estela",
    "Carmona Montoya, Cecilia Maribel",
    "Carranza Saravia, Delia Esperanza",
    "Carrasco Cáceres, Elvia Maritza",
    "Carrillo Trujillo, Flor Azucena",
    "Carvajal Menéndez, Gloria Eloísa",
    "Casillas Sandoval, Hilda Marisol",
    "Castañeda Bonilla, Ismene Aracely",
    "Castellanos Merino, Jéssica Janeth",
    "Castillo Cortez, Karen Beatriz",
    "Castro Rosales, Leslie Carolina",
    "Cavazos Landaverde, Milagro del Carmen",
    "Cazares Gómez, Nelly Margarita",
    "Ceja Flores, Orquídea Marlene",
    "Centeno Rodríguez, Patricia Consuelo",
    "Cervantes Alvarado, Raquel Abigail",
    "Chacón Gutiérrez, Sonia Maribel",
    "Chapa Castaneda, Teresa Lourdes",
    "Chávez Ramírez, Úrsula Violeta",
    "Chavarria López, Viviana Araceli",
    "Cisneros González, Wendy Beatriz",
    "Clemente Pérez, Xiomara Guadalupe",
    "Colunga Sánchez, Yolanda Ivette",
    "Concha Fuentes, Zenaida Rocío",
    "Contreras Cruz, Angélica María",
    "Cordero Meza, Belkis Cristina",
    "Córdova Peña, Corina Isabel",
    "Corona Aguilar, Dulce María",
    "Coronado Rivera, Estefanía Leticia",
    "Corral Romero, Fabiola Raquel",
    "Corrales Torres, Gissela Marie",
    "Correa Díaz, Heydi Marisol",
    "Cortéz Espinoza, Ivonne Dayana",
    "Covarrubias Castillo, Jessica Abigail",
    "Crespo Ortiz, Katherin Melissa",
    "Cruz Serrano, Liceth Vanessa",
    "Cuellar Ramos, Mabel Elisa",
    "Dávila Vásquez, Nadia Paola",
    "Delgado Henríquez, Oriana Sofía",
    "Delgadillo Miranda, Pamela Nicole",
    "Del Río Jovel, Rosario Beatriz",
    "De Luna Amaya, Susana Estela",
    "De la Cruz Menjívar, Tamara Michelle",
    "De la O Rivas, Ulanda Celine",
    "De la Rosa Ventura, Valeria Abigail",
    "De la Torre Portillo, Wendy Marlene",
    "Elías Orellana, Ximena Estefanía",
    "Elizondo Guardado, Yesica Paola",
    "Enríquez Cabrera, Zaira Lissette",
    "Escalante Zelaya, Ana Gabriela",
    "Escamilla Quintanilla, Britany Marisol",
    "Escobar Quijada, Carmen Elena",
    "Escobedo Meléndez, Daniela Raquel",
    "Esparza Beltrán, Estrella Maribel",
    "Espino Alfaro, Fernanda Leticia",
    "Espinosa Segovia, Graciela María",
    "Espinoza Molina, Heidi Rocío",
    "Esquivel Guevara, Iris Yasmín",
    "Estévez Ascencio, Jazmín Araceli",
    "Estrada Chicas, Karla Cecilia",
    "Fajardo Villalta, Lucía Alejandra",
    "Farías Pineda, Mariana Beatriz",
    "Feliciano Cornejo, Noelia Carolina",
    "Fernández Berríos, Olga Patricia",
    "Fernando Montoya, Paola Elizabeth",
    "Ferrera Saravia, Reyna Marisol",
    "Fierro Cáceres, Silvia Leticia",
    "Figueroa Trujillo, Tatiana Gabriela",
    "Flores Menéndez, Ursula Ivonne",
    "Fonseca Sandoval, Valeria Michelle",
    "Fragoso Bonilla, Wendy Rosalía",
    "Francisco Merino, Xiomara Esther",
    "Franco Cortez, Yency Paola",
    "Fregoso Rosales, Zara Anahí",
    "Frías Landaverde, Alba Luz",
    "Fuentes Gómez, Bélgica Marisol",
    "Gabriel Flores, Claudia Yamileth",
    "Gaona Rodríguez, Dora Alicia",
    "Garay Alvarado, Esmeralda Beatriz",
    "Garcés Gutiérrez, Felícitas Raquel",
    "García Castaneda, Gemma Lourdes",
    "Garduño Ramírez, Hortensia Magdalena",
    "Garibay López, Irma Leticia",
    "Garrido González, Jacqueline Elizabeth",
    "Garza Pérez, Keysi Maribel",
    "Gaytán Sánchez, Larissa Antonella",
    "Gil Fuentes, Maura Esperanza",
    "Girón Cruz, Nereyda del Carmen",
    "Godínez Meza, Ofelia Margarita",
    "Godoy Peña, Perla Yadira",
    "Goldámez Aguilar, Rosalba Martina",
    "Gómez Rivera, Sabrina Marisol",
    "Gonzalo Romero, Tamara Giselle",
    "González Torres, Ursula Amparo",
    "Gracia Díaz, Violeta Elizabeth",
    "Granados Espinoza, Wilma Carolina",
    "Guardado Castillo, Xenia Lissette",
    "Gualdo Ortiz, Yvonne Aracely",
    "Guerra Serrano, Zulma Maribel",
    "Guerrero Ramos, Arantxa Sofía"
  ];

  // ============================================================
  //  CÓDIGOS DE SECCIÓN
  // ============================================================
  const SECTION_CODES = [
    "MA1A","MA1B","MA1C","MA1D","MA1E","MA1F","MA1G","MA1H","MA1I","MA1J","MA1K","MA1L","MA1M","MA1N","MA1O",
    "DS1A","DS1B","DS1C","DS1D",
    "ECA1A","ECA1B",
    "MI1A","MI1B",
    "SE1A","SE1B",
    "ITSI1A",
    "MA2A","MA2B","MA2C","MA2D","MA2E","MA2F","MA2G","MA2H","MA2I","MA2J",
    "DS2A","DS2B",
    "ECA2A","ECA2B",
    "MI2A","MI2B",
    "SE2A","SE2B",
    "ITSI2A",
    "MA3A","MA3B","MA3C","MA3D","MA3E","MA3F","MA3G","MA3H",
    "DS3A","DS3B","DS3C",
    "ECA3A","ECA3B",
    "MI3A","MI3B",
    "SE3A","SE3B",
    "ITSI3A"
  ];

  const SPECIALTY_NAMES = {
    'MA': 'Mecánica Automotriz',
    'DS': 'Desarrollo de Software',
    'ECA': 'Electrónica',
    'MI': 'Mecánica Industrial',
    'SE': 'Sistemas Eléctricos',
    'ITSI': 'Infraestructura Tecnológica y Servicios Informáticos'
  };

  // ============================================================
  //  ESTADO GLOBAL
  // ============================================================
  let allStudents = [];
  let selectedStudentId = null;
  let currentUser = null;
  let currentRole = null; // 'maestro' o 'directivo'
  let filterType = 'todos'; // 'todos', 'hombres', 'mujeres', 'codigo'
  let filterCode = null; // código específico o null

  // ============================================================
  //  FUNCIONES DE GENERACIÓN
  // ============================================================
  function generateAllStudents() {
    const total = [];
    let idCounter = 1;
    let maleIdx = 0;
    let femaleIdx = 0;

    const shuffled = [...SECTION_CODES];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    shuffled.forEach(sectionCode => {
      for (let i = 0; i < 25; i++) {
        const isFemale = Math.random() < 0.30;
        let fullName;
        if (isFemale) {
          fullName = NOMBRES_MUJERES[femaleIdx % NOMBRES_MUJERES.length];
          femaleIdx++;
        } else {
          fullName = NOMBRES_HOMBRES[maleIdx % NOMBRES_HOMBRES.length];
          maleIdx++;
        }
        const specialtyCode = sectionCode.match(/^[A-Z]+/)[0];
        const year = parseInt(sectionCode.match(/\d/)[0]);
        const section = sectionCode.slice(-1);
        const nie = String(1000000 + idCounter).padStart(7, '0');

        total.push({
          id: idCounter++,
          name: fullName,
          code: sectionCode,
          specialtyCode,
          specialtyName: SPECIALTY_NAMES[specialtyCode] || specialtyCode,
          year,
          section,
          nie,
          gender: isFemale ? 'female' : 'male',
          transactions: []
        });
      }
    });
    return total;
  }

  // ============================================================
  //  PERSISTENCIA (localStorage)
  // ============================================================
  function saveData() {
    try {
      localStorage.setItem('demeritStudents', JSON.stringify(allStudents));
    } catch (e) {}
  }

  function loadData() {
    try {
      const raw = localStorage.getItem('demeritStudents');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          allStudents = parsed;
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  // ============================================================
  //  CONSECUENCIAS
  // ============================================================
  function getConsequence(points) {
    if (points >= 15) return { text: 'No promovido', cls: 'fail' };
    if (points >= 10) return { text: 'Reunión dirección', cls: 'director' };
    if (points >= 6) return { text: 'Aviso familiar', cls: 'family' };
    if (points >= 3) return { text: 'Advertencia + reflexión', cls: 'warning' };
    return { text: 'Sin consecuencias', cls: 'none' };
  }

  // ============================================================
  //  TOAST
  // ============================================================
  function showToast(title, detail, consequence = null) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    let html = `<div class="toast-title">${title}</div><div class="toast-detail">${detail}</div>`;
    if (consequence) {
      html += `<div class="toast-consequence">⚠️ ${consequence}</div>`;
    }
    toast.innerHTML = html;
    document.body.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4500);
  }

  // ============================================================
  //  OBTENER PUNTOS VISIBLES SEGÚN ROL
  // ============================================================
  function getVisiblePoints(student) {
    if (currentRole === 'directivo') {
      return student.transactions.filter(t => t.type === 'demerit').length;
    } else { // maestro
      return student.transactions.filter(t => t.type === 'demerit' && t.registradoPor === currentUser).length;
    }
  }

  function getVisibleTransactions(student) {
    if (currentRole === 'directivo') {
      return student.transactions.slice(); // todas
    } else {
      return student.transactions.filter(t => t.registradoPor === currentUser);
    }
  }

  // ============================================================
  //  FILTRAR ALUMNOS POR GÉNERO/CÓDIGO (sin filtrar por deméritos)
  // ============================================================
  function getFilteredStudents() {
    let students = allStudents.slice();

    // Aplicar filtro de género o código
    if (filterType === 'hombres') {
      students = students.filter(s => s.gender === 'male');
    } else if (filterType === 'mujeres') {
      students = students.filter(s => s.gender === 'female');
    } else if (filterType === 'codigo' && filterCode) {
      students = students.filter(s => s.code === filterCode);
    }
    // 'todos' no filtra adicional

    return students;
  }

  // ============================================================
  //  RENDER: SECCIONES (muestra TODOS los alumnos, con puntaje visible)
  // ============================================================
  function renderSections() {
    const container = document.getElementById('codeListContainer');
    if (!container) return;

    // Obtener alumnos filtrados por género/código (sin filtrar por deméritos)
    const filtered = getFilteredStudents();

    // Agrupar por código
    const groups = {};
    filtered.forEach(s => {
      if (!groups[s.code]) groups[s.code] = [];
      groups[s.code].push(s);
    });

    const sortedCodes = Object.keys(groups).sort();

    let html = '';
    sortedCodes.forEach(code => {
      const students = groups[code];
      const totalPoints = students.reduce((sum, s) => sum + getVisiblePoints(s), 0);
      html += `<div class="code-item">
        <div class="code-header" data-code="${code}">
          <span>📚 ${code}</span>
          <span class="badge-count">${students.length} alumnos · ${totalPoints} pts</span>
          <span class="arrow">▼</span>
        </div>
        <div class="code-students" id="students-${code}">
          ${students.map(s => {
            const pts = getVisiblePoints(s);
            const isSelected = selectedStudentId === s.id;
            return `<div class="student-card ${isSelected ? 'selected' : ''}" data-student-id="${s.id}">
              <div class="info">
                <span class="name">${s.name}</span>
                <span class="detail">NIE: ${s.nie} · ${s.specialtyName}</span>
              </div>
              <span class="pts">${pts} pts</span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    });

    container.innerHTML = html;

    // Eventos de toggle
    document.querySelectorAll('.code-header').forEach(header => {
      header.addEventListener('click', function(e) {
        const code = this.dataset.code;
        const panel = document.getElementById('students-' + code);
        if (panel) {
          panel.classList.toggle('open');
          this.querySelector('.arrow').classList.toggle('open');
        }
      });
    });

    // Eventos de selección
    document.querySelectorAll('.student-card').forEach(card => {
      card.addEventListener('click', function() {
        const id = parseInt(this.dataset.studentId);
        selectStudent(id);
      });
    });

    // Abrir sección del alumno seleccionado
    if (selectedStudentId) {
      const selected = allStudents.find(s => s.id === selectedStudentId);
      if (selected) {
        const panel = document.getElementById('students-' + selected.code);
        if (panel) {
          panel.classList.add('open');
          const header = document.querySelector(`.code-header[data-code="${selected.code}"]`);
          if (header) header.querySelector('.arrow').classList.add('open');
        }
      }
    }

    // Actualizar indicador de filtro
    const indicator = document.getElementById('filterIndicator');
    let label = 'Filtro: ';
    if (filterType === 'todos') label += 'Todos';
    else if (filterType === 'hombres') label += 'Hombres';
    else if (filterType === 'mujeres') label += 'Mujeres';
    else if (filterType === 'codigo' && filterCode) label += 'Código: ' + filterCode;
    indicator.textContent = label;

    // Marcar botón activo
    document.querySelectorAll('.filter-buttons button').forEach(b => b.classList.remove('active'));
    if (filterType === 'todos') document.getElementById('filterAllBtn').classList.add('active');
    else if (filterType === 'hombres') document.getElementById('filterMaleBtn').classList.add('active');
    else if (filterType === 'mujeres') document.getElementById('filterFemaleBtn').classList.add('active');
    else if (filterType === 'codigo') document.getElementById('filterCodeBtn').classList.add('active');
  }

  // ============================================================
  //  SELECCIONAR ALUMNO
  // ============================================================
  function selectStudent(id) {
    selectedStudentId = id;
    const student = allStudents.find(s => s.id === id);
    if (!student) {
      selectedStudentId = null;
      renderAll();
      return;
    }

    // Actualizar info
    const infoDiv = document.getElementById('selectedStudentInfo');
    const pts = getVisiblePoints(student);
    const con = getConsequence(pts);
    infoDiv.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
        <span><strong>${student.name}</strong> · NIE: ${student.nie}</span>
        <span class="pts" style="background:#2a5298; color:white; padding:4px 16px; border-radius:30px;">${pts} pts</span>
      </div>
      <div style="margin-top:6px; font-size:0.85rem; color:#475569;">
        ${student.code} · ${student.specialtyName}
        <span class="consequence-tag ${con.cls}" style="margin-left:8px;">${con.text}</span>
      </div>
    `;

    // Habilitar botones
    document.getElementById('redeemBtn').disabled = (pts === 0);
    document.getElementById('deleteSelectedStudentBtn').disabled = false;

    // Actualizar historial
    renderTransactionHistory(student);

    // Actualizar búsqueda
    updateSearchResult(student);

    // Re-render
    renderSections();
    saveData();
  }

  // ============================================================
  //  RENDER HISTORIAL
  // ============================================================
  function renderTransactionHistory(student) {
    const panel = document.getElementById('transactionHistoryPanel');
    if (!student) {
      panel.innerHTML = '<p style="color:gray;">Selecciona un alumno para ver su historial.</p>';
      return;
    }

    const visibleTrx = getVisibleTransactions(student);
    const pts = visibleTrx.filter(t => t.type === 'demerit').length;
    const con = getConsequence(pts);

    let html = `<div style="margin-bottom:10px; display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
      <strong>${student.name}</strong>
      <span class="pts" style="background:#2a5298; color:white; padding:2px 14px; border-radius:30px;">${pts} pts</span>
      <span class="consequence-tag ${con.cls}">${con.text}</span>
    </div>`;

    if (visibleTrx.length === 0) {
      html += '<p style="color:gray;">Sin registros visibles para ti.</p>';
    } else {
      html += `<table class="transaction-table">
        <thead><tr><th>#</th><th>Fecha</th><th>Tipo</th><th>Detalle</th><th>Registrado por</th><th></th></tr></thead><tbody>`;
      const sorted = [...visibleTrx].reverse();
      sorted.forEach((trx, idx) => {
        const isDemerit = trx.type === 'demerit';
        const registradoPor = trx.registradoPor || 'Desconocido';
        const canDelete = (currentRole === 'directivo' || trx.registradoPor === currentUser);
        html += `<tr>
          <td>${idx + 1}</td>
          <td>${trx.date || '—'}</td>
          <td><span class="${isDemerit ? 'badge-demerit' : 'badge-redemption'}">${isDemerit ? '➕ Demérito' : '➖ Redención'}</span></td>
          <td>${trx.reason || trx.cause || ''}</td>
          <td>${registradoPor}</td>
          <td>
            ${canDelete ? `<button class="delete-trx" data-trx-idx="${idx}" title="Eliminar">✖</button>` : ''}
          </td>
        </tr>`;
      });
      html += '</tbody></table>';
    }

    panel.innerHTML = html;

    // Eliminar transacción
    panel.querySelectorAll('.delete-trx').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.dataset.trxIdx);
        const realIdx = visibleTrx.length - 1 - idx;
        if (realIdx >= 0 && realIdx < visibleTrx.length) {
          const trxToDelete = visibleTrx[realIdx];
          if (currentRole !== 'directivo' && trxToDelete.registradoPor !== currentUser) {
            showToast('Error', 'No tienes permiso para eliminar esta transacción.');
            return;
          }
          const originalIndex = student.transactions.indexOf(trxToDelete);
          if (originalIndex !== -1) {
            student.transactions.splice(originalIndex, 1);
            saveData();
            selectStudent(student.id);
            showToast('Transacción eliminada', 'Se eliminó un registro del expediente.');
          }
        }
      });
    });
  }

  // ============================================================
  //  BÚSQUEDA
  // ============================================================
  function updateSearchResult(student) {
    const box = document.getElementById('searchResultBox');
    if (!student) {
      box.classList.remove('show');
      return;
    }
    const pts = getVisiblePoints(student);
    const con = getConsequence(pts);
    document.getElementById('searchName').textContent = student.name;
    document.getElementById('searchCode').textContent = student.code;
    document.getElementById('searchNieDisplay').textContent = student.nie;
    document.getElementById('searchPoints').textContent = pts;
    const conSpan = document.getElementById('searchConsequence');
    conSpan.innerHTML = `<span class="consequence-tag ${con.cls}">${con.text}</span>`;
    box.classList.add('show');
  }

  function performSearch(nie) {
    if (!nie || nie.length !== 7) {
      document.getElementById('searchResultBox').classList.remove('show');
      return;
    }
    const student = allStudents.find(s => s.nie === nie);
    if (student) {
      selectStudent(student.id);
    } else {
      document.getElementById('searchResultBox').classList.remove('show');
      showToast('No encontrado', `No hay alumno con NIE ${nie}`);
    }
  }

  // ============================================================
  //  AGREGAR DEMÉRITO
  // ============================================================
  function addDemerit() {
    if (!selectedStudentId) {
      showToast('Error', 'Selecciona un alumno primero.');
      return;
    }
    const student = allStudents.find(s => s.id === selectedStudentId);
    if (!student) return;

    const cause = document.getElementById('demeritCause').value;
    const date = document.getElementById('demeritDate').value || new Date().toISOString().slice(0,10);

    student.transactions.push({
      type: 'demerit',
      cause: cause,
      date: date,
      reason: null,
      registradoPor: currentUser
    });

    saveData();
    const pts = getVisiblePoints(student);
    const con = getConsequence(pts);
    selectStudent(student.id);
    showToast('⚠️ Demérito agregado', `${student.name} ahora tiene ${pts} puntos visibles para ti.`, con.text);
  }

  // ============================================================
  //  REDENCIÓN
  // ============================================================
  function redeemDemerit() {
    if (!selectedStudentId) {
      showToast('Error', 'Selecciona un alumno primero.');
      return;
    }
    const student = allStudents.find(s => s.id === selectedStudentId);
    if (!student) return;

    const visibleDemerits = student.transactions.filter(t => t.type === 'demerit' && 
      (currentRole === 'directivo' || t.registradoPor === currentUser));
    if (visibleDemerits.length === 0) {
      showToast('Error', 'No hay deméritos visibles para redimir.');
      return;
    }

    const reason = document.getElementById('redemptionReason').value.trim() || 'Redención voluntaria';
    const date = new Date().toISOString().slice(0,10);

    let removed = false;
    for (let i = student.transactions.length - 1; i >= 0; i--) {
      const trx = student.transactions[i];
      if (trx.type === 'demerit' && (currentRole === 'directivo' || trx.registradoPor === currentUser)) {
        student.transactions.splice(i, 1);
        removed = true;
        break;
      }
    }

    if (!removed) {
      showToast('Error', 'No se pudo encontrar un demérito para redimir.');
      return;
    }

    student.transactions.push({
      type: 'redemption',
      cause: null,
      date: date,
      reason: reason,
      registradoPor: currentUser
    });

    saveData();
    const pts = getVisiblePoints(student);
    const con = getConsequence(pts);
    selectStudent(student.id);
    document.getElementById('redemptionReason').value = '';
    showToast('✅ Redención aplicada', `${student.name} ahora tiene ${pts} puntos visibles para ti.`, con.text);
  }

  // ============================================================
  //  ELIMINAR ALUMNO (solo directivo)
  // ============================================================
  function deleteSelectedStudent() {
    if (!selectedStudentId) return;
    if (currentRole !== 'directivo') {
      showToast('Error', 'Solo directivos pueden eliminar alumnos.');
      return;
    }
    const student = allStudents.find(s => s.id === selectedStudentId);
    if (!student) return;
    if (!confirm(`¿Eliminar a ${student.name} (NIE ${student.nie}) permanentemente?`)) return;

    allStudents = allStudents.filter(s => s.id !== selectedStudentId);
    selectedStudentId = null;
    saveData();
    renderAll();
    showToast('Alumno eliminado', `Se eliminó a ${student.name} del sistema.`);
  }

  // ============================================================
  //  REGISTRAR NUEVO ALUMNO (solo directivo)
  // ============================================================
  function addNewStudent() {
    if (currentRole !== 'directivo') {
      showToast('Error', 'Solo directivos pueden registrar alumnos.');
      return;
    }
    const lastName = document.getElementById('lastNameInput').value.trim();
    const firstName = document.getElementById('firstNameInput').value.trim();
    const code = document.getElementById('sectionCodeSelect').value;
    const nie = document.getElementById('nieInput').value.trim();

    if (!lastName || !firstName || !code || !nie) {
      showToast('Error', 'Completa todos los campos.');
      return;
    }
    if (nie.length !== 7 || !/^\d{7}$/.test(nie)) {
      showToast('Error', 'El NIE debe tener 7 dígitos.');
      return;
    }
    if (allStudents.some(s => s.nie === nie)) {
      showToast('Error', `El NIE ${nie} ya está registrado.`);
      return;
    }

    const specialtyCode = code.match(/^[A-Z]+/)[0];
    const year = parseInt(code.match(/\d/)[0]);
    const section = code.slice(-1);
    const fullName = `${lastName}, ${firstName}`;

    const isFemale = /a$|e$|i$|o$|u$/.test(firstName) && !/o$/.test(firstName);

    const newStudent = {
      id: allStudents.length > 0 ? Math.max(...allStudents.map(s => s.id)) + 1 : 1,
      name: fullName,
      code: code,
      specialtyCode,
      specialtyName: SPECIALTY_NAMES[specialtyCode] || specialtyCode,
      year,
      section,
      nie,
      gender: isFemale ? 'female' : 'male',
      transactions: []
    };

    allStudents.push(newStudent);
    saveData();
    selectStudent(newStudent.id);
    document.getElementById('lastNameInput').value = '';
    document.getElementById('firstNameInput').value = '';
    document.getElementById('nieInput').value = '';
    showToast('✅ Alumno registrado', `${fullName} (${nie}) agregado exitosamente.`);
  }

  // ============================================================
  //  REPORTES AVANZADOS
  // ============================================================
  function openReportModal() {
    const modal = document.getElementById('reportModal');
    modal.classList.add('active');

    const select = document.getElementById('reportStudentSelect');
    select.innerHTML = '<option value="">Seleccionar...</option>';
    allStudents.sort((a, b) => a.name.localeCompare(b.name)).forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.name} (${s.nie})`;
      select.appendChild(opt);
    });

    document.getElementById('reportType').dispatchEvent(new Event('change'));
    document.getElementById('reportDateFrom').value = '';
    document.getElementById('reportDateTo').value = '';
    document.getElementById('reportContent').innerHTML = '<p style="color:gray; text-align:center;">Selecciona el tipo de reporte, completa los datos y haz clic en "Generar".</p>';
    document.getElementById('printReportBtn').style.display = 'none';
  }

  function closeReportModal() {
    document.getElementById('reportModal').classList.remove('active');
  }

  function generateReport() {
    const type = document.getElementById('reportType').value;
    const from = document.getElementById('reportDateFrom').value;
    const to = document.getElementById('reportDateTo').value;
    const content = document.getElementById('reportContent');

    let filtered = [];
    let title = '';
    let subtitle = '';

    if (type === 'student') {
      const id = parseInt(document.getElementById('reportStudentSelect').value);
      if (!id) { showToast('Error', 'Selecciona un alumno.'); return; }
      const student = allStudents.find(s => s.id === id);
      if (!student) { showToast('Error', 'Alumno no encontrado.'); return; }
      filtered = [student];
      title = `Reporte individual: ${student.name}`;
      subtitle = `NIE: ${student.nie} · ${student.code} · ${student.specialtyName}`;
    } else if (type === 'gender') {
      const gender = document.getElementById('reportGenderSelect').value;
      filtered = allStudents.filter(s => s.gender === gender && getVisiblePoints(s) > 0);
      title = `Reporte por género: ${gender === 'male' ? 'Hombres' : 'Mujeres'}`;
      subtitle = `${filtered.length} alumnos con deméritos.`;
    } else if (type === 'cause') {
      const cause = document.getElementById('reportCauseSelect').value;
      filtered = allStudents.filter(s => 
        s.transactions.some(t => t.type === 'demerit' && t.cause === cause && 
          (currentRole === 'directivo' || t.registradoPor === currentUser))
      );
      title = `Reporte por tipo de demérito: "${cause}"`;
      subtitle = `${filtered.length} alumnos con este tipo de infracción.`;
    }

    if (from || to) {
      filtered = filtered.map(s => {
        const trx = s.transactions.filter(t => {
          if (!t.date) return true;
          if (from && t.date < from) return false;
          if (to && t.date > to) return false;
          return true;
        });
        return { ...s, transactions: trx };
      }).filter(s => s.transactions.length > 0);
    }

    if (filtered.length === 0) {
      content.innerHTML = '<p style="color:gray; text-align:center;">No hay registros que coincidan con los filtros.</p>';
      document.getElementById('printReportBtn').style.display = 'none';
      return;
    }

    let html = `<div class="report-header">
      <h3>${title}</h3>
      <p>${subtitle} · ${from ? 'Desde: ' + from : ''} ${to ? 'Hasta: ' + to : ''}</p>
    </div>
    <table>
      <thead><tr><th>Alumno</th><th>NIE</th><th>Código</th><th>Deméritos</th><th>Consecuencia</th></tr></thead>
      <tbody>`;

    filtered.forEach(s => {
      const pts = getVisiblePoints(s);
      const con = getConsequence(pts);
      html += `<tr>
        <td>${s.name}</td>
        <td>${s.nie}</td>
        <td>${s.code}</td>
        <td>${pts}</td>
        <td><span class="consequence-tag ${con.cls}">${con.text}</span></td>
      </tr>`;
    });

    html += '</tbody></table>';
    content.innerHTML = html;
    document.getElementById('printReportBtn').style.display = 'flex';
  }

  function printReport() {
    window.print();
  }

  // ============================================================
  //  FILTROS
  // ============================================================
  function setFilter(type, code = null) {
    filterType = type;
    filterCode = code;
    if (selectedStudentId) {
      const filtered = getFilteredStudents();
      if (!filtered.some(s => s.id === selectedStudentId)) {
        selectedStudentId = null;
      }
    }
    renderAll();
  }

  // ============================================================
  //  RENDER TODO
  // ============================================================
  function renderAll() {
    renderSections();
    if (selectedStudentId) {
      const s = allStudents.find(st => st.id === selectedStudentId);
      if (s) {
        selectStudent(s.id);
        return;
      }
    }
    // Reset
    selectedStudentId = null;
    document.getElementById('selectedStudentInfo').innerHTML = '<span style="font-weight:bold;">👤 Ningún alumno seleccionado</span>';
    document.getElementById('transactionHistoryPanel').innerHTML = '<p style="color:gray;">Selecciona un alumno para ver su historial detallado.</p>';
    document.getElementById('redeemBtn').disabled = true;
    document.getElementById('deleteSelectedStudentBtn').disabled = true;
    document.getElementById('searchResultBox').classList.remove('show');
    renderSections();
  }

  // ============================================================
  //  LOGIN
  // ============================================================
  function handleLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPassword').value.trim();

    if (user === '') {
      document.getElementById('loginError').textContent = '❌ Debes escribir tu nombre y apellido.';
      document.getElementById('loginError').style.display = 'block';
      setTimeout(() => document.getElementById('loginError').style.display = 'none', 3000);
      return;
    }

    if (pass === 'maestros2026inti') {
      currentUser = user;
      currentRole = 'maestro';
      enterApp(user, 'Maestro');
    } else if (pass === 'directivos2026inti') {
      currentUser = user;
      currentRole = 'directivo';
      enterApp(user, 'Directivo');
    } else {
      document.getElementById('loginError').textContent = '❌ Usuario o contraseña incorrectos';
      document.getElementById('loginError').style.display = 'block';
      setTimeout(() => document.getElementById('loginError').style.display = 'none', 3000);
    }
  }

  function enterApp(name, role) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appScreen').style.display = 'block';
    document.getElementById('displayName').textContent = name;
    document.getElementById('displayRole').textContent = role;

    const teacherEls = document.querySelectorAll('.hidden-for-teacher');
    if (role === 'directivo') {
      teacherEls.forEach(el => el.style.display = 'block');
    } else {
      teacherEls.forEach(el => el.style.display = 'none');
    }

    if (!loadData()) {
      allStudents = generateAllStudents();
      saveData();
    }

    const sel = document.getElementById('sectionCodeSelect');
    sel.innerHTML = '';
    SECTION_CODES.forEach(code => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = code;
      sel.appendChild(opt);
    });

    if (allStudents.length >= 3) {
      document.getElementById('exampleNie1').textContent = allStudents[0].nie;
      document.getElementById('exampleNie2').textContent = allStudents[1].nie;
      document.getElementById('exampleNie3').textContent = allStudents[2].nie;
    }

    const grid = document.getElementById('codeGrid');
    grid.innerHTML = '';
    SECTION_CODES.forEach(code => {
      const btn = document.createElement('button');
      btn.textContent = code;
      btn.dataset.code = code;
      btn.addEventListener('click', function() {
        setFilter('codigo', code);
        document.getElementById('codeModal').classList.remove('active');
      });
      grid.appendChild(btn);
    });

    renderAll();
    showToast('Bienvenido', `Has iniciado sesión como ${role}.`);
  }

  function handleLogout() {
    currentUser = null;
    currentRole = null;
    selectedStudentId = null;
    document.getElementById('appScreen').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'block';
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginError').style.display = 'none';
  }

  // ============================================================
  //  EVENT LISTENERS
  // ============================================================
  document.addEventListener('DOMContentLoaded', function() {

    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('loginPassword').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') handleLogin();
    });
    document.getElementById('loginUser').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') handleLogin();
    });

    document.getElementById('togglePassword').addEventListener('click', function() {
      const input = document.getElementById('loginPassword');
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = '🙈';
      } else {
        input.type = 'password';
        this.textContent = '👁️';
      }
    });

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    document.getElementById('searchBtn').addEventListener('click', function() {
      const nie = document.getElementById('searchNie').value.trim();
      performSearch(nie);
    });
    document.getElementById('searchNie').addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        const nie = this.value.trim();
        performSearch(nie);
      }
    });

    document.getElementById('addDemeritBtn').addEventListener('click', addDemerit);
    document.getElementById('redeemBtn').addEventListener('click', redeemDemerit);
    document.getElementById('deleteSelectedStudentBtn').addEventListener('click', deleteSelectedStudent);
    document.getElementById('addStudentBtn').addEventListener('click', addNewStudent);

    document.getElementById('filterAllBtn').addEventListener('click', function() { setFilter('todos'); });
    document.getElementById('filterMaleBtn').addEventListener('click', function() { setFilter('hombres'); });
    document.getElementById('filterFemaleBtn').addEventListener('click', function() { setFilter('mujeres'); });
    document.getElementById('filterCodeBtn').addEventListener('click', function() {
      document.getElementById('codeModal').classList.add('active');
    });
    document.getElementById('closeCodeModal').addEventListener('click', function() {
      document.getElementById('codeModal').classList.remove('active');
    });
    document.getElementById('codeModal').addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('active');
    });
    document.getElementById('clearCodeFilter').addEventListener('click', function() {
      setFilter('todos');
      document.getElementById('codeModal').classList.remove('active');
    });

    document.getElementById('reportBtn').addEventListener('click', openReportModal);
    document.getElementById('closeModal').addEventListener('click', closeReportModal);
    document.getElementById('reportModal').addEventListener('click', function(e) {
      if (e.target === this) closeReportModal();
    });

    document.getElementById('reportType').addEventListener('change', function() {
      const val = this.value;
      document.getElementById('reportStudentGroup').style.display = val === 'student' ? 'block' : 'none';
      document.getElementById('reportGenderGroup').style.display = val === 'gender' ? 'block' : 'none';
      document.getElementById('reportCauseGroup').style.display = val === 'cause' ? 'block' : 'none';
    });

    document.getElementById('generateReportBtn').addEventListener('click', generateReport);
    document.getElementById('printReportBtn').addEventListener('click', printReport);

    document.getElementById('demeritDate').value = new Date().toISOString().slice(0,10);
  });

</script>
</body>
</html>
