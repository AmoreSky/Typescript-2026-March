interface User {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    isAdmin: boolean;
    telenumber?: number
}

let Ademola: User = { username: 'Zion', firstname: 'Ademola', lastname: 'Taiwo', email: 'taiwoadmola065@gmail.com', password: 'WearegoingtoZion', isAdmin: true, complextion: 'Fairlydark' }

// let Anthonia:User = {username: '', telenumber: 8376355535, }

interface User {
    complextion: string
}


interface Admin extends User {
    Role: string
}

let Taiwo: Admin = { username: 'Zion', firstname: 'Ademola', lastname: 'Taiwo', email: 'taiwoadmola065@gmail.com', password: 'WearegoingtoZion', isAdmin: true, Role: 'Admin', complextion: ''}
