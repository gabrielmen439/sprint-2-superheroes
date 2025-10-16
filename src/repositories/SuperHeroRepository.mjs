import SuperHero from '../models/superHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
    return await SuperHero.findById(id);
    }

    async obtenerTodos() {
    return await SuperHero.find();
    }

    async buscarPorAtributo(atributo, valor) {
    const query = {};
    query[atributo] = { $regex: valor, $options: 'i' };
    return await SuperHero.find(query);
    }

    async obtenerMayoresDe30() {
    return await SuperHero.find({ edad: { $gt: 30 } });
    }
}

export default new SuperHeroRepository();