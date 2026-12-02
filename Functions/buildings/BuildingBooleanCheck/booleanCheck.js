const booWho = parameter => {

    if (typeof parameter === "boolean") {
        return "É um booleano primitivo";
    }

    if (Boolean(parameter)) {
        return "É truthy, mas não é um booleano";
    }

    return "É falsy, mas não é um booleano";
};