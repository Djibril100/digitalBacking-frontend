export interface Compte {
    idCompte: string;
    solde: number;
    pageCourante: number;
    totalPages: number;
    size: number;
    operationsDTO: Operation[];
}

export interface Operation {
    id: number;
    dateOperation: Date;
    montant: number;
    typeOperation: string;
    description: string;
}
