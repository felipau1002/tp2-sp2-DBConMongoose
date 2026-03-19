import mongoose from 'mongoose';
import dns from 'dns';


dns.setServers(["1.1.1.1", "8.8.8.8"]);



mongoose.connect('mongodb+srv://grupo-03:grupo-03@cluster0.blryo.mongodb.net/NodeMod3Cohorte5')
.then(() => console.log('Conexión a MongoDB exitosa'))
.catch(error => console.error('Error al conectarse a la base de datos', error));


// CREACIÓN DEL MODELO DE SUPERHEROE
const superheroSchema = new mongoose.Schema(
    {
        nombreSuperHeroe: {type: String, required: true},
        nombreReal: {type: String, required: true},
        edad: {type: Number, min: 0},
        planetaOrigen: {type: String, default: "Desconocido"},
        debilidad: [String],
        poderes: [String],
        aliados: [String],
        enemigos: [String],
        creador: [String], 
    },
    { collection: 'Grupo-03'}
);


const SuperHero = mongoose.model("Superheroe", superheroSchema);



// PRIMER EJERCICIO
async function instertarSuperheroe() {
    const hero = new SuperHero({
        nombreSuperHeroe: 'Spiderman',
        nombreReal: 'Peter Parker',
        edad: 25,
        planetaOrigen: 'Tierra',
        debilidad: 'Radioactiva',
        poderes: ['Trepar paredes', 'Sentido arácnido', 'Súper fuerza', 'Agilidad'],
        aliados: 'Ironman',
        enemigos: 'Duende verde',
        createdAt: {type: Date, default: Date.now},
        creador: 'Felipe',
    });

    await hero.save();
    console.log('Superheroe insertado');
}

instertarSuperheroe();




//SEGUNDO EJERCICIO 
async function actualizarSuperheroe(superheroe) {
    const resultado = await SuperHero.updateOne(
        { nombreSuperHeroe: superheroe },
        { $set: { edad: 26 } },
    );

    console.log('Superheroe actualizado con éxito', resultado);
}

actualizarSuperheroe('Spiderman');




//TERCER EJERCICIO
async function eliminarSuperheroe(superheroe) {
    const resultado2 = await SuperHero.deleteOne(
        { nombreSuperHeroe: superheroe },
    );
    console.log('Superheroe eliminado con exito', resultado2);
}

eliminarSuperheroe('Spiderman');




//CUARTO EJERCICIO
async function buscarSuperheroes() {
    const resultado3 = await SuperHero.find(
        { planetaOrigen: 'Tierra' },
    );

    console.log('Superheroes encontrados', resultado3)
}

buscarSuperheroes();