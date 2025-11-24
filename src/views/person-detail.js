// Person Detail View

const PersonDetailView = {
    personId: null,

    render(personId) {
        this.personId = personId;
        const person = StorageManager.getPerson(personId);

        if (!person) {
            return `
        <div class="content-section">
          <div class="empty-state">
            <div class="empty-state-icon">❌</div>
            <h3 class="empty-state-title">Person Not Found</h3>
            <p class="empty-state-description">
              The person you're looking for doesn't exist
            </p>
            <button class="btn btn-primary" onclick="App.navigate('people')">
              Back to People
            </button>
          </div>
        </div>
      `;
        }

        const allPersons = StorageManager.getAllPersons();
        const parents = person.parents.map(id => allPersons.find(p => p.id === id)).filter(Boolean);
        const children = person.children.map(id => allPersons.find(p => p.id === id)).filter(Boolean);
        const spouses = person.spouses.map(id => allPersons.find(p => p.id === id)).filter(Boolean);

        return `
      <div class="content-section animate-fadeIn">
        <!-- Back button -->
        <div style="margin-bottom: var(--spacing-6);">
          <button class="btn btn-secondary btn-sm" onclick="App.navigate('people')">
            ← Back to People
          </button>
        </div>

        <!-- Person Header -->
        <div class="card" style="margin-bottom: var(--spacing-6);">
          <div style="display: flex; gap: var(--spacing-6); align-items: start;">
            <div class="person-card-avatar" style="width: 100px; height: 100px; font-size: var(--font-size-4xl);">
              ${Helpers.getInitials(person.firstName, person.lastName)}
            </div>
            
            <div style="flex: 1;">
              <h2 style="font-size: var(--font-size-3xl); margin-bottom: var(--spacing-2);">
                ${person.firstName} ${person.lastName}
              </h2>
              <p class="text-secondary" style="font-size: var(--font-size-lg); margin-bottom: var(--spacing-4);">
                ${person.getLifespan()}
                ${person.isAlive()
                ? '<span class="badge badge-success" style="margin-left: var(--spacing-2);">Living</span>'
                : '<span class="badge badge-error" style="margin-left: var(--spacing-2);">Deceased</span>'}
              </p>
              
              <div style="display: flex; gap: var(--spacing-3);">
                <button class="btn btn-primary" onclick="PersonForm.showEditForm('${person.id}')">
                  Edit Person
                </button>
                <button class="btn btn-danger" onclick="PersonDetailView.deletePerson('${person.id}')">
                  Delete Person
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2">
          <!-- Personal Information -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Personal Information</h3>
            </div>
            <div class="card-body">
              <table style="width: 100%;">
                <tr style="border-bottom: 1px solid var(--color-border);">
                  <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Gender</td>
                  <td style="padding: var(--spacing-3);">${person.gender || 'Not specified'}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--color-border);">
                  <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Birth Date</td>
                  <td style="padding: var(--spacing-3);">${person.birthDate ? Helpers.formatDate(person.birthDate) : 'Unknown'}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--color-border);">
                  <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Birth Place</td>
                  <td style="padding: var(--spacing-3);">${person.birthPlace || 'Unknown'}</td>
                </tr>
                ${person.deathDate ? `
                  <tr style="border-bottom: 1px solid var(--color-border);">
                    <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Death Date</td>
                    <td style="padding: var(--spacing-3);">${Helpers.formatDate(person.deathDate)}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid var(--color-border);">
                    <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Death Place</td>
                    <td style="padding: var(--spacing-3);">${person.deathPlace || 'Unknown'}</td>
                  </tr>
                ` : ''}
                ${person.birthDate ? `
                  <tr>
                    <td style="padding: var(--spacing-3); font-weight: var(--font-weight-medium); color: var(--color-text-secondary);">Age</td>
                    <td style="padding: var(--spacing-3);">
                      ${Helpers.calculateAge(person.birthDate, person.deathDate)} years
                      ${person.isAlive() ? '(current)' : '(at death)'}
                    </td>
                  </tr>
                ` : ''}
              </table>
            </div>
          </div>

          <!-- Notes -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Notes</h3>
            </div>
            <div class="card-body">
              ${person.notes
                ? `<p style="white-space: pre-wrap;">${person.notes}</p>`
                : '<p class="text-secondary">No notes</p>'}
            </div>
          </div>
        </div>

        <!-- Relationships -->
        <div class="card" style="margin-top: var(--spacing-6);">
          <div class="card-header">
            <h3 class="card-title">Family Relationships</h3>
          </div>
          <div class="card-body">
            <div class="grid grid-cols-3">
              <!-- Parents -->
              <div>
                <h4 style="font-size: var(--font-size-lg); margin-bottom: var(--spacing-3); color: var(--color-text-secondary);">
                  Parents (${parents.length})
                </h4>
                ${parents.length > 0 ? `
                  <div style="display: flex; flex-direction: column; gap: var(--spacing-2);">
                    ${parents.map(p => `
                      <button class="btn btn-secondary btn-sm" onclick="App.navigate('person', '${p.id}')" style="justify-content: flex-start;">
                        ${p.firstName} ${p.lastName}
                      </button>
                    `).join('')}
                  </div>
                ` : '<p class="text-tertiary">None</p>'}
              </div>

              <!-- Spouses -->
              <div>
                <h4 style="font-size: var(--font-size-lg); margin-bottom: var(--spacing-3); color: var(--color-text-secondary);">
                  Spouses (${spouses.length})
                </h4>
                ${spouses.length > 0 ? `
                  <div style="display: flex; flex-direction: column; gap: var(--spacing-2);">
                    ${spouses.map(s => `
                      <button class="btn btn-secondary btn-sm" onclick="App.navigate('person', '${s.id}')" style="justify-content: flex-start;">
                        ${s.firstName} ${s.lastName}
                      </button>
                    `).join('')}
                  </div>
                ` : '<p class="text-tertiary">None</p>'}
              </div>

              <!-- Children -->
              <div>
                <h4 style="font-size: var(--font-size-lg); margin-bottom: var(--spacing-3); color: var(--color-text-secondary);">
                  Children (${children.length})
                </h4>
                ${children.length > 0 ? `
                  <div style="display: flex; flex-direction: column; gap: var(--spacing-2);">
                    ${children.map(c => `
                      <button class="btn btn-secondary btn-sm" onclick="App.navigate('person', '${c.id}')" style="justify-content: flex-start;">
                        ${c.firstName} ${c.lastName}
                      </button>
                    `).join('')}
                  </div>
                ` : '<p class="text-tertiary">None</p>'}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    },

    // Delete person with confirmation
    deletePerson(personId) {
        const person = StorageManager.getPerson(personId);
        if (!person) return;

        Modal.confirm(
            'Delete Person',
            `Are you sure you want to delete ${person.firstName} ${person.lastName}? This will also remove all their relationships.`,
            () => {
                StorageManager.deletePerson(personId);
                App.navigate('people');
            }
        );
    }
};
