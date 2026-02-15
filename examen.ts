
function calcularVoltaje(I: number, R: number): number {
    return I * R; 
}

function calcularCorriente(V: number, R: number): number {
    return V / R; 
}

function calcularResistencia(V: number, I: number): number {
    return V / I;
}

function calcularPotencia(V: number, I: number): number {
    return V * I; 
}



const I: number = 2;   //amperios
const R: number = 5;   //ohms
const V: number = 10;  //volts

console.log("Voltaje:", calcularVoltaje(I, R), "V");
console.log("Corriente:", calcularCorriente(V, R), "A");
console.log("Resistencia:", calcularResistencia(V, I), "Ω");
console.log("Potencia:", calcularPotencia(V, I), "W");