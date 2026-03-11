export class CreateProjectDTO {
    constructor(data) {
        this.name = data.name;
        this.description = data.description || "";
        this.ownerId = Number(data.ownerId);
    }

    // Validation
    validate() {
        if(!this.name || typeof this.name !== 'string') {
            throw new Error("Le nom du projet doit être string et obligatoire")
        }
        if (isNaN(this.ownerId)) {
            throw new Error("L'id du owner doit être un nombre valide");
        }
    }
}

export class UpdateProjectDTO {
    constructor(data) {
        this.name = data.name;
        this.description = data.description;
    }
}