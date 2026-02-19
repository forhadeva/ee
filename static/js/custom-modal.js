(function() {
    // 1. Inject CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .custom-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(5px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
        }

        .custom-modal-overlay.active {
            opacity: 1;
            pointer-events: auto;
        }

        .custom-modal {
            background: rgba(255, 255, 255, 0.95);
            width: min(400px, 90%);
            padding: 24px;
            border-radius: 20px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
            text-align: center;
            transform: translateY(20px);
            transition: transform 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.6);
        }

        .custom-modal-overlay.active .custom-modal {
            transform: translateY(0);
        }

        .custom-modal h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 18px;
            font-weight: 700;
            color: #0f172a;
            margin-bottom: 10px;
        }

        .custom-modal p {
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            color: #64748b;
            margin-bottom: 24px;
            line-height: 1.5;
        }

        .modal-buttons {
            display: flex;
            gap: 12px;
            justify-content: center;
        }

        .modal-btn {
            font-family: 'Poppins', sans-serif;
            flex: 1;
            padding: 12px;
            border-radius: 12px;
            border: none;
            cursor: pointer;
            font-weight: 600;
            font-size: 14px;
            transition: 0.2s;
        }

        .modal-btn.primary {
            background: linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%);
            color: white;
            box-shadow: 0 8px 16px rgba(14, 165, 233, 0.2);
        }

        .modal-btn.primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 20px rgba(14, 165, 233, 0.3);
        }

        .modal-btn.secondary {
            background: #f1f5f9;
            color: #475569;
        }

        .modal-btn.secondary:hover {
            background: #e2e8f0;
            color: #0f172a;
        }
    `;
    document.head.appendChild(style);

    // 2. Inject HTML
    const overlay = document.createElement('div');
    overlay.className = 'custom-modal-overlay';
    overlay.innerHTML = `
        <div class="custom-modal">
            <h3 id="modalTitle">Notification</h3>
            <p id="modalMessage">Message goes here</p>
            <div class="modal-buttons" id="modalButtons">
                <!-- Buttons injected dynamically -->
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    // 3. Logic
    const titleEl = overlay.querySelector('#modalTitle');
    const messageEl = overlay.querySelector('#modalMessage');
    const buttonsEl = overlay.querySelector('#modalButtons');

    function close() {
        overlay.classList.remove('active');
        setTimeout(() => {
            buttonsEl.innerHTML = ''; // Clean up
        }, 300);
    }

    // --- Global Functions ---

    window.showCustomAlert = function(message, callback) {
        titleEl.textContent = 'Alert';
        messageEl.textContent = message;
        buttonsEl.innerHTML = `<button class="modal-btn primary">OK</button>`;
        
        const btn = buttonsEl.querySelector('button');
        btn.onclick = () => {
            close();
            if (callback) callback();
        };

        overlay.classList.add('active');
    };

    window.showCustomConfirm = function(message, onYes, onNo) {
        titleEl.textContent = 'Confirmation';
        messageEl.textContent = message;
        buttonsEl.innerHTML = `
            <button class="modal-btn secondary">Cancel</button>
            <button class="modal-btn primary">Confirm</button>
        `;

        const [cancelBtn, confirmBtn] = buttonsEl.querySelectorAll('button');

        cancelBtn.onclick = () => {
            close();
            if (onNo) onNo();
        };

        confirmBtn.onclick = () => {
            close();
            if (onYes) onYes();
        };

        overlay.classList.add('active');
    };

})();
