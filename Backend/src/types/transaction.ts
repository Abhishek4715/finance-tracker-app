export type createInput = {
    type?: "INCOME" | "EXPENSE";
    amount: number;
    description?: string;
    categoryId: string;
}

export type updateInput = createInput;