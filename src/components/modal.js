// Modal component for displaying dialogs

const Modal = {
    // Show modal with custom content
    show(title, content, options = {}) {
        const modalContainer = document.getElementById('modal-container');

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2 class="modal-title">${title}</h2>
          <button class="modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="modal-body">
          ${content}
        </div>
        ${options.footer ? `
          <div class="modal-footer">
            ${options.footer}
          </div>
        ` : ''}
      </div>
    `;

        modalContainer.innerHTML = '';
        modalContainer.appendChild(modal);

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hide();
            }
        });

        // Close on close button click
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => this.hide());

        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                this.hide();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);

        return modal;
    },

    // Hide modal
    hide() {
        const modalContainer = document.getElementById('modal-container');
        modalContainer.innerHTML = '';
    },

    // Confirm dialog
    confirm(title, message, onConfirm, onCancel) {
        const content = `<p>${message}</p>`;
        const footer = `
      <button class="btn btn-secondary" id="modal-cancel">Cancel</button>
      <button class="btn btn-primary" id="modal-confirm">Confirm</button>
    `;

        const modal = this.show(title, content, { footer });

        modal.querySelector('#modal-confirm').addEventListener('click', () => {
            if (onConfirm) onConfirm();
            this.hide();
        });

        modal.querySelector('#modal-cancel').addEventListener('click', () => {
            if (onCancel) onCancel();
            this.hide();
        });
    }
};
