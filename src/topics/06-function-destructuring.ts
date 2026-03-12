export interface Product {
    description: string;
    price: number;
    
}
const phone: Product = {
    description: 'Nokia A1',
    price: 150.0
}
const tablet: Product = {
    description: 'iPad Air',
    price: 250.0
}

interface TaxCalculationOptions {
    tax: number; //tax = 0.15
    products: Product[]; //products = [phone, tablet]
}

//function taxCalculation(options: TaxCalculationOptions): [number, number] {
//Desestructuración
//function taxCalculation({tax, products }: TaxCalculationOptions): [number, number] {
//Desestructuración
export function taxCalculation(options: TaxCalculationOptions): [number, number] {
    const { tax, products } = options;
    let total = 0;
    //options.products.forEach(product => { //options.products = [phone, tablet]
        //desestructuración
    //options.products.forEach(({ price }) => {
        //desestructuración
    products.forEach(({ price }) => {
        //total += product.price; //total = 0 + 150  
        //Desestructuración
        total += price;

    });
    //return [total, total * options.tax]; //[400, 60]
    //Desestructuración
    return [total, total * tax]; //[400, 60]
    
}


const shoppingCart = [phone, tablet]; //carrito de compras
const tax = 0.15;

//const result = taxCalculation({ 
    //Desestructuración
const [total, taxTotal] = taxCalculation({ 
    products: shoppingCart,  //[phone, tablet]
    tax }); //

    /*console.log('Total:', result[0]);
    console.log('Tax:', result[1]);*/
    //Desestructuración
    console.log('Total:', total);
    console.log('Total:', taxTotal);


