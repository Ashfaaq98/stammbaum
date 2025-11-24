// Person Form Component

const PersonForm = {
    currentPersonId: null,

    // Show form for adding new person
    showAddForm() {
        this.currentPersonId = null;
        this.showForm();
    },

    // Show form for editing existing person
    showEditForm(personId) {
        this.currentPersonId = personId;
        const person = StorageManager.getPerson(personId);
        this.showForm(person);
    },

    // Show the form
    showForm(person = null) {
        const isEdit = person !== null;
        const title = isEdit ? 'Edit Person' : 'Add New Person';

        const allPersons = StorageManager.getAllPersons();
        const potentialParents = person
            ? allPersons.filter(p => p.id !== person.id && !person.children.includes(p.id))
            : allPersons;
        const potentialSpouses = person
            ? allPersons.filter(p => p.id !== person.id && !person.parents.includes(p.id) && !person.children.includes(p.id))
            : allPersons;

        const content = `
      <form id="person-form">
        <div class="grid grid-cols-2">
          <div class="form-group">
            <label class="form-label" for="firstName">First Name *</label>
            <input 
              type="text" 
              id="firstName" 
              class="form-input" 
              value="${person ? person.firstName : ''}" 
              required
            >
          </div>
          
          <div class="form-group">
            <label class="form-label" for="lastName">Last Name *</label>
            <input 
              type="text" 
              id="lastName" 
              class="form-input" 
              value="${person ? person.lastName : ''}" 
              required
            >
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="gender">Gender</label>
          <select id="gender" class="form-select">
            <option value="">Select...</option>
            <option value="male" ${person && person.gender === 'male' ? 'selected' : ''}>Male</option>
            <option value="female" ${person && person.gender === 'female' ? 'selected' : ''}>Female</option>
            <option value="other" ${person && person.gender === 'other' ? 'selected' : ''}>Other</option>
          </select>
        </div>

        <div class="grid grid-cols-2">
          <div class="form-group">
            <label class="form-label" for="birthDate">Birth Date</label>
            <input 
              type="date" 
              id="birthDate" 
              class="form-input" 
              value="${person ? Helpers.formatDateForInput(person.birthDate) : ''}"
            >
          </div>
          
          <div class="form-group">
            <label class="form-label" for="birthPlace">Birth Place</label>
            <input 
              type="text" 
              id="birthPlace" 
              class="form-input" 
              value="${person ? person.birthPlace : ''}"
            >
          </div>
        </div>

        <div class="grid grid-cols-2">
          <div class="form-group">
            <label class="form-label" for="deathDate">Death Date</label>
            <input 
              type="date" 
              id="deathDate" 
              class="form-input" 
              value="${person ? Helpers.formatDateForInput(person.deathDate) : ''}"
            >
          </div>
          
          <div class="form-group">
            <label class="form-label" for="deathPlace">Death Place</label>
            <input 
              type="text" 
              id="deathPlace" 
              class="form-input" 
              value="${person ? person.deathPlace : ''}"
            >
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="notes">Notes</label>
          <textarea 
            id="notes" 
            class="form-textarea"
          >${person ? person.notes : ''}</textarea>
        </div>

        ${isEdit ? `
          <div class="form-group">
            <label class="form-label">Parents</label>
            <div id="parents-list">
              ${this.renderSelectedRelationships(person.parents, allPersons, 'parent')}
            </div>
            <select id="add-parent" class="form-select">
              <option value="">Add parent...</option>
              ${potentialParents.map(p =>
            `<option value="${p.id}">${p.firstName} ${p.lastName}</option>`
        ).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Spouses</label>
            <div id="spouses-list">
              ${this.renderSelectedRelationships(person.spouses, allPersons, 'spouse')}
            </div>
            <select id="add-spouse" class="form-select">
              <option value="">Add spouse...</option>
              ${potentialSpouses.map(p =>
            `<option value="${p.id}">${p.firstName} ${p.lastName}</option>`
        ).join('')}
            </select>
          </div>
        ` : ''}
      </form>
    `;

        const footer = `
      <button class="btn btn-secondary" id="cancel-btn">Cancel</button>
      <button class="btn btn-primary" id="save-btn">
        ${isEdit ? 'Save Changes' : 'Add Person'}
      </button>
    `;

        Modal.show(title, content, { footer });

        // Event listeners
        document.getElementById('cancel-btn').addEventListener('click', () => Modal.hide());
        document.getElementById('save-btn').addEventListener('click', () => this.handleSubmit());

        if (isEdit) {
            document.getElementById('add-parent').addEventListener('change', (e) => {
                if (e.target.value) {
                    StorageManager.addParent(person.id, e.target.value);
                    const updatedPerson = StorageManager.getPerson(person.id);
                    this.showEditForm(person.id);
                }
            });

            document.getElementById('add-spouse').addEventListener('change', (e) => {
                if (e.target.value) {
                    StorageManager.addSpouse(person.id, e.target.value);
                    this.showEditForm(person.id);
                }
            });
        }
    },

    // Render selected relationships
    renderSelectedRelationships(ids, allPersons, type) {
        if (!ids || ids.length === 0) {
            return '<p class="text-secondary" style="font-size: 0.875rem; margin: 0.5rem 0;">None</p>';
        }

        return ids.map(id => {
            const person = allPersons.find(p => p.id === id);
            if (!person) return '';

            return `
        <div class="flex items-center justify-between" style="padding: 0.5rem; background: var(--color-surface); border-radius: var(--radius-md); margin-bottom: 0.5rem;">
          <span>${person.firstName} ${person.lastName}</span>
          <button class="btn btn-danger btn-sm" onclick="PersonForm.removeRelationship('${id}', '${type}')">
            Remove
          </button>
        </div>
      `;
        }).join('');
    },

    // Remove a relationship
    removeRelationship(relatedId, type) {
        if (type === 'parent') {
            StorageManager.removeParent(this.currentPersonId, relatedId);
        } else if (type === 'spouse') {
            StorageManager.removeSpouse(this.currentPersonId, relatedId);
        }
        this.showEditForm(this.currentPersonId);
    },

    // Handle form submission
    handleSubmit() {
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            gender: document.getElementById('gender').value,
            birthDate: document.getElementById('birthDate').value,
            deathDate: document.getElementById('deathDate').value,
            birthPlace: document.getElementById('birthPlace').value.trim(),
            deathPlace: document.getElementById('deathPlace').value.trim(),
            notes: document.getElementById('notes').value.trim()
        };

        // Validate
        if (!formData.firstName || !formData.lastName) {
            alert('First name and last name are required');
            return;
        }

        try {
            if (this.currentPersonId) {
                // Update existing person
                formData.parents = StorageManager.getPerson(this.currentPersonId).parents;
                formData.children = StorageManager.getPerson(this.currentPersonId).children;
                formData.spouses = StorageManager.getPerson(this.currentPersonId).spouses;
                StorageManager.updatePerson(this.currentPersonId, formData);
            } else {
                // Add new person
                formData.parents = [];
                formData.children = [];
                formData.spouses = [];
                StorageManager.addPerson(formData);
            }

            Modal.hide();

            // Refresh current view
            if (typeof App !== 'undefined' && App.currentView) {
                App.navigate(App.currentView);
            }
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
};
