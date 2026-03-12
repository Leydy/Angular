//DESESTRUCTURACIÓN DE OBJETOS
interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}
interface Details {
    author: string;
    year: number;
}   
const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Ed Sheeran',
        year: 2017
    }
}
//const song = 'New Song';

const{ song: anotherSong, songDuration: duration, details } = audioPlayer;
const { author } = details;
const { year } = details;
//const {} = audioPlayer;
/*console.log('Song: ',anotherSong);
console.log('Duration: ',duration);
console.log('Author: ', author);
console.log('Year: ', year);*/

//DESTRUCTURACIÓN DE ARREGLOS
interface dbzType{
    name: string;
    edad: number;
}  

/*const [ , , , trunks = 'Not found']: string[] = ['Goku', 'Vegeta'];
console.log('Personaje3: ', trunks);*/


const dbzType: dbzType[] = [
    {
        name: 'Goku',
        edad: 35
    },
    {
        name: 'Vegeta',
        edad: 40
    },
    {
        name: 'Trunks',
        edad: 20
    }
];
console.log(dbzType);
const [ { name: muestraNombre } ] = dbzType;
console.log('Nombre: ', muestraNombre);

export{};