// Person model
class Person {
    constructor({
        id = null,
        firstName = '',
        lastName = '',
        birthDate = '',
        deathDate = '',
        gender = '',
        birthPlace = '',
        deathPlace = '',
        notes = '',
        parents = [],
        children = [],
        spouses = []
    } = {}) {
        this.id = id || this.generateId();
        this.firstName = firstName;
        this.lastName = lastName;
        this.birthDate = birthDate;
        this.deathDate = deathDate;
        this.gender = gender;
        this.birthPlace = birthPlace;
        this.deathPlace = deathPlace;
        this.notes = notes;
        this.parents = parents;
        this.children = children;
        this.spouses = spouses;
    }

    generateId() {
        return 'person_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    getFullName() {
        return `${this.firstName} ${this.lastName}`.trim();
    }

    getBirthYear() {
        if (!this.birthDate) return '';
        const date = new Date(this.birthDate);
        return date.getFullYear();
    }

    getDeathYear() {
        if (!this.deathDate) return '';
        const date = new Date(this.deathDate);
        return date.getFullYear();
    }

    getLifespan() {
        const birth = this.getBirthYear();
        const death = this.getDeathYear();

        if (birth && death) return `${birth} - ${death}`;
        if (birth) return `b. ${birth}`;
        return '';
    }

    isAlive() {
        return !this.deathDate;
    }
}

// Family model (for grouping)
class Family {
    constructor({
        id = null,
        partners = [],
        children = []
    } = {}) {
        this.id = id || this.generateId();
        this.partners = partners;
        this.children = children;
    }

    generateId() {
        return 'family_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// Validation helpers
const Validators = {
    isValidDate(dateString) {
        if (!dateString) return true; // Empty is valid
        const date = new Date(dateString);
        return date instanceof Date && !isNaN(date);
    },

    isValidPerson(person) {
        const errors = [];

        if (!person.firstName || !person.lastName) {
            errors.push('First name and last name are required');
        }

        if (person.birthDate && !this.isValidDate(person.birthDate)) {
            errors.push('Invalid birth date');
        }

        if (person.deathDate && !this.isValidDate(person.deathDate)) {
            errors.push('Invalid death date');
        }

        if (person.birthDate && person.deathDate) {
            const birth = new Date(person.birthDate);
            const death = new Date(person.deathDate);
            if (death < birth) {
                errors.push('Death date cannot be before birth date');
            }
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Person, Family, Validators };
}
