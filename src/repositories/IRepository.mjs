class IRepository {
    obtenerPorId(id) {
    throw new Error("Método 'obtenerPorId()' no implementado");
    }

    obtenerTodos() {
    throw new Error("Método 'obtenerTodos()' no implementado");
    }

    buscarPorAttribute(attribute, valor) {
    throw new Error("Método 'buscarPorAttribute()' no implementado");
    }

    obtenerMayoresDe30() {
    throw new Error("Método 'obtenerMayoresDe30()' no implementado");
    }
}

export default IRepository;