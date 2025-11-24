// Demo data: Stark Family from Game of Thrones
const demoData = {
    persons: [
        {
            id: 'rickard_stark',
            firstName: 'Rickard',
            lastName: 'Stark',
            birthDate: '1930-01-15',
            deathDate: '1983-08-20',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: "King's Landing",
            notes: 'Lord of Winterfell, Warden of the North',
            parents: [],
            children: ['brandon_stark', 'eddard_stark', 'lyanna_stark', 'benjen_stark'],
            spouses: []
        },
        {
            id: 'brandon_stark',
            firstName: 'Brandon',
            lastName: 'Stark',
            birthDate: '1958-03-10',
            deathDate: '1983-08-20',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: "King's Landing",
            notes: 'Heir to Winterfell',
            parents: ['rickard_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'eddard_stark',
            firstName: 'Eddard',
            lastName: 'Stark',
            birthDate: '1960-04-20',
            deathDate: '1999-09-14',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: "King's Landing",
            notes: 'Lord of Winterfell, Hand of the King',
            parents: ['rickard_stark'],
            children: ['robb_stark', 'sansa_stark', 'arya_stark', 'bran_stark', 'rickon_stark'],
            spouses: ['catelyn_stark']
        },
        {
            id: 'catelyn_stark',
            firstName: 'Catelyn',
            lastName: 'Stark',
            birthDate: '1962-06-05',
            deathDate: '1999-06-02',
            gender: 'female',
            birthPlace: 'Riverrun',
            deathPlace: 'The Twins',
            notes: 'Lady of Winterfell, born Catelyn Tully',
            parents: [],
            children: ['robb_stark', 'sansa_stark', 'arya_stark', 'bran_stark', 'rickon_stark'],
            spouses: ['eddard_stark']
        },
        {
            id: 'lyanna_stark',
            firstName: 'Lyanna',
            lastName: 'Stark',
            birthDate: '1962-02-14',
            deathDate: '1983-12-25',
            gender: 'female',
            birthPlace: 'Winterfell',
            deathPlace: 'Tower of Joy',
            notes: 'Sister of Eddard Stark',
            parents: ['rickard_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'benjen_stark',
            firstName: 'Benjen',
            lastName: 'Stark',
            birthDate: '1964-11-30',
            deathDate: '',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: '',
            notes: "First Ranger of the Night's Watch",
            parents: ['rickard_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'robb_stark',
            firstName: 'Robb',
            lastName: 'Stark',
            birthDate: '1983-05-15',
            deathDate: '1999-06-02',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: 'The Twins',
            notes: 'King in the North',
            parents: ['eddard_stark', 'catelyn_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'sansa_stark',
            firstName: 'Sansa',
            lastName: 'Stark',
            birthDate: '1985-08-22',
            deathDate: '',
            gender: 'female',
            birthPlace: 'Winterfell',
            deathPlace: '',
            notes: 'Queen in the North',
            parents: ['eddard_stark', 'catelyn_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'arya_stark',
            firstName: 'Arya',
            lastName: 'Stark',
            birthDate: '1988-04-10',
            deathDate: '',
            gender: 'female',
            birthPlace: 'Winterfell',
            deathPlace: '',
            notes: 'No One, Faceless Assassin',
            parents: ['eddard_stark', 'catelyn_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'bran_stark',
            firstName: 'Bran',
            lastName: 'Stark',
            birthDate: '1990-07-18',
            deathDate: '',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: '',
            notes: 'The Three-Eyed Raven, King of the Six Kingdoms',
            parents: ['eddard_stark', 'catelyn_stark'],
            children: [],
            spouses: []
        },
        {
            id: 'rickon_stark',
            firstName: 'Rickon',
            lastName: 'Stark',
            birthDate: '1993-03-25',
            deathDate: '1999-06-19',
            gender: 'male',
            birthPlace: 'Winterfell',
            deathPlace: 'Winterfell',
            notes: 'Youngest son of Eddard Stark',
            parents: ['eddard_stark', 'catelyn_stark'],
            children: [],
            spouses: []
        }
    ],
    families: [],
    metadata: {
        version: '1.0',
        name: 'Stark Family Tree',
        description: 'The noble House Stark of Winterfell'
    }
};

// Function to load demo data
function loadDemoData() {
    StorageManager.loadDemoData(demoData);
    console.log('Demo data loaded successfully');
}
