// Laboratorio 18 - Módulo principal: app.js
// Importa funciones de otros módulos

import multiplicar, { dividir, esPar } from './multiplicacionDivision.js';
import { sumar, restar } from './sumaResta.js';

// Función para ejecutar todas las operaciones
export function ejecutarOperaciones() {
    console.log('=== SISTEMA MODULAR - OPERACIONES MATEMÁTICAS ===');
    
    try {
        // Suma
        const resultadoSuma = sumar(25, 15);
        console.log(`Suma: 25 + 15 = ${resultadoSuma}`);
        
        // Resta
        const resultadoResta = restar(50, 20);
        console.log(`Resta: 50 - 20 = ${resultadoResta}`);
        
        // Multiplicación
        const resultadoMulti = multiplicar(8, 7);
        console.log(`Multiplicación: 8 × 7 = ${resultadoMulti}`);
        
        // División normal
        const resultadoDivision = dividir(100, 4);
        console.log(`División: 100 ÷ 4 = ${resultadoDivision}`);
        
        // Verificar si es par
        console.log(`¿${resultadoSuma} es par? ${esPar(resultadoSuma) ? 'Sí' : 'No'}`);
        
        // División por cero (con error controlado)
        try {
            dividir(10, 0);
        } catch (error) {
            console.log(`Error en división: ${error.message}`);
        }
        
        console.log('=== OPERACIONES COMPLETADAS ===');
        
    } catch (error) {
        console.error('Error general:', error.message);
    }
}

// Ejecutar cuando se importa el módulo
ejecutarOperaciones();