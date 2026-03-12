export interface Passenger{
    name: string;
    children?: string[];
}
const passenger1: Passenger = {
    name: 'Leydy',
}
const passenger2: Passenger = {
    name: 'Mayumy',
    children: ['Rosalía', 'Biruta'],
}
const printChildren = ( passenger: Passenger) => {
    const howManyChildren = passenger.children?.length || 0;
    console.log( passenger.name, howManyChildren );

    console.log( passenger.name, passenger.children?.join(', ') || 'No tiene hijos' );

}
printChildren( passenger1);