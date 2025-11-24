// Storage Manager using localStorage
const StorageManager = {
    STORAGE_KEY: 'stammbaum_data',

    // Initialize storage
    init() {
        if (!this.getData()) {
            this.saveData({ persons: [], families: [], metadata: { version: '1.0' } });
        }
    },

    // Get all data
    getData() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    },

    // Save all data
    saveData(data) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    },

    // Get all persons
    getAllPersons() {
        const data = this.getData();
        if (!data || !data.persons) return [];
        // Convert plain objects back to Person instances
        return data.persons.map(p => new Person(p));
    },

    // Get person by ID
    getPerson(id) {
        const persons = this.getAllPersons();
        return persons.find(p => p.id === id);
    },

    // Add new person
    addPerson(personData) {
        const data = this.getData();
        const person = new Person(personData);

        // Validate
        const validation = Validators.isValidPerson(person);
        if (!validation.valid) {
            throw new Error(validation.errors.join(', '));
        }

        data.persons.push(person);
        this.saveData(data);
        return person;
    },

    // Update person
    updatePerson(id, personData) {
        const data = this.getData();
        const index = data.persons.findIndex(p => p.id === id);

        if (index === -1) {
            throw new Error('Person not found');
        }

        // Keep the same ID
        personData.id = id;
        const updatedPerson = new Person(personData);

        // Validate
        const validation = Validators.isValidPerson(updatedPerson);
        if (!validation.valid) {
            throw new Error(validation.errors.join(', '));
        }

        data.persons[index] = updatedPerson;
        this.saveData(data);
        return updatedPerson;
    },

    // Delete person
    deletePerson(id) {
        const data = this.getData();
        const person = this.getPerson(id);

        if (!person) {
            throw new Error('Person not found');
        }

        // Remove person from relationships
        data.persons.forEach(p => {
            p.parents = p.parents.filter(pid => pid !== id);
            p.children = p.children.filter(cid => cid !== id);
            p.spouses = p.spouses.filter(sid => sid !== id);
        });

        // Remove the person
        data.persons = data.persons.filter(p => p.id !== id);
        this.saveData(data);

        return true;
    },

    // Add parent relationship
    addParent(childId, parentId) {
        const data = this.getData();
        const child = data.persons.find(p => p.id === childId);
        const parent = data.persons.find(p => p.id === parentId);

        if (!child || !parent) {
            throw new Error('Person not found');
        }

        // Add bidirectional relationship
        if (!child.parents.includes(parentId)) {
            child.parents.push(parentId);
        }
        if (!parent.children.includes(childId)) {
            parent.children.push(childId);
        }

        this.saveData(data);
    },

    // Remove parent relationship
    removeParent(childId, parentId) {
        const data = this.getData();
        const child = data.persons.find(p => p.id === childId);
        const parent = data.persons.find(p => p.id === parentId);

        if (!child || !parent) return;

        child.parents = child.parents.filter(id => id !== parentId);
        parent.children = parent.children.filter(id => id !== childId);

        this.saveData(data);
    },

    // Add spouse relationship
    addSpouse(person1Id, person2Id) {
        const data = this.getData();
        const person1 = data.persons.find(p => p.id === person1Id);
        const person2 = data.persons.find(p => p.id === person2Id);

        if (!person1 || !person2) {
            throw new Error('Person not found');
        }

        // Add bidirectional relationship
        if (!person1.spouses.includes(person2Id)) {
            person1.spouses.push(person2Id);
        }
        if (!person2.spouses.includes(person1Id)) {
            person2.spouses.push(person1Id);
        }

        this.saveData(data);
    },

    // Remove spouse relationship
    removeSpouse(person1Id, person2Id) {
        const data = this.getData();
        const person1 = data.persons.find(p => p.id === person1Id);
        const person2 = data.persons.find(p => p.id === person2Id);

        if (!person1 || !person2) return;

        person1.spouses = person1.spouses.filter(id => id !== person2Id);
        person2.spouses = person2.spouses.filter(id => id !== person1Id);

        this.saveData(data);
    },

    // Clear all data
    clearAll() {
        this.saveData({ persons: [], families: [], metadata: { version: '1.0' } });
    },

    // Load demo data
    loadDemoData(demoData) {
        this.saveData(demoData);
    },

    // Export data
    exportData() {
        return JSON.stringify(this.getData(), null, 2);
    },

    // Import data
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            this.saveData(data);
            return true;
        } catch (error) {
            console.error('Failed to import data:', error);
            return false;
        }
    },

    // Get statistics
    getStatistics() {
        const persons = this.getAllPersons();
        const livingCount = persons.filter(p => p.isAlive()).length;
        const deceasedCount = persons.length - livingCount;

        return {
            totalPersons: persons.length,
            living: livingCount,
            deceased: deceasedCount
        };
    }
};

// Initialize storage on load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        StorageManager.init();
    });
}
