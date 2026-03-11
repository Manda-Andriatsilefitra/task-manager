export class CreateUserDTO {
    constructor(data) {
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
    }

    // Validation des données
    validate() {
        if(!this.name || typeof this.name !== 'string') {
            throw new Error("Le nom doit être string et obligatoire")
        }
        if (!this.email) {
            throw new Error("Email obligatoire")
        }
    }
}

export class UpdateUserDTO {
    constructor(data) {
        this.name = data.name;
        this.password = data.password;
        this.email = data.email
    }
}