// People List View

const PeopleListView = {
    searchTerm: '',

    render() {
        let persons = StorageManager.getAllPersons();

        // Apply search filter
        if (this.searchTerm) {
            persons = Helpers.filterPersons(persons, this.searchTerm);
        }

        // Sort by name
        persons = Helpers.sortPersonsByName(persons);

        return `
      <div class="content-section animate-fadeIn">
        <!-- Header with search -->
        <div style="margin-bottom: var(--spacing-6); display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h2 style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-2);">
              All People
            </h2>
            <p class="text-secondary">
              ${persons.length} ${persons.length === 1 ? 'person' : 'people'} in your family tree
            </p>
          </div>
          
          <div style="width: 300px;">
            <input 
              type="text" 
              class="form-input" 
              placeholder="Search people..." 
              id="search-input"
              value="${this.searchTerm}"
            >
          </div>
        </div>

        ${persons.length > 0 ? `
          <div class="grid grid-cols-3">
            ${persons.map(person => `
              <div class="person-card">
                <div class="person-card-avatar">
                  ${Helpers.getInitials(person.firstName, person.lastName)}
                </div>
                <div class="person-card-name">${person.firstName} ${person.lastName}</div>
                <div class="person-card-info">
                  ${person.birthDate ? Helpers.formatDate(person.birthDate) : 'Birth date unknown'}
                  <br>
                  ${person.isAlive()
                ? '<span class="badge badge-success">Living</span>'
                : '<span class="badge badge-error">Deceased</span>'}
                </div>
                <div class="person-card-info text-tertiary">
                  ${person.birthPlace || 'Unknown location'}
                </div>
                <div class="person-card-actions">
                  <button class="btn btn-secondary btn-sm" onclick="App.navigate('person', '${person.id}')">
                    View
                  </button>
                  <button class="btn btn-secondary btn-sm" onclick="PersonForm.showEditForm('${person.id}')">
                    Edit
                  </button>
                  <button class="btn btn-danger btn-sm" onclick="PeopleListView.deletePerson('${person.id}')">
                    Delete
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="empty-state">
            <div class="empty-state-icon">🔍</div>
            <h3 class="empty-state-title">No People Found</h3>
            <p class="empty-state-description">
              ${this.searchTerm
                ? 'Try a different search term'
                : 'Start by adding your first family member'}
            </p>
            ${!this.searchTerm ? `
              <button class="btn btn-primary" onclick="PersonForm.showAddForm()">
                Add Person
              </button>
            ` : ''}
          </div>
        `}
      </div>
    `;
    },

    // After rendering, set up event listeners
    afterRender() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', Helpers.debounce((e) => {
                this.searchTerm = e.target.value;
                App.navigate('people');
            }, 300));
        }
    },

    // Delete person with confirmation
    deletePerson(personId) {
        const person = StorageManager.getPerson(personId);
        if (!person) return;

        const hasRelationships =
            person.parents.length > 0 ||
            person.children.length > 0 ||
            person.spouses.length > 0;

        const message = hasRelationships
            ? `Are you sure you want to delete ${person.firstName} ${person.lastName}? This will also remove all their relationships.`
            : `Are you sure you want to delete ${person.firstName} ${person.lastName}?`;

        Modal.confirm(
            'Delete Person',
            message,
            () => {
                StorageManager.deletePerson(personId);
                App.navigate('people');
            }
        );
    }
};
