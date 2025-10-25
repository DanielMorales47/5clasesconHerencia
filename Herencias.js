// Ejemplo
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    hablar() {
        document.getElementById("resultado-perro").innerText = `${this.nombre} hace un sonido.`;
    }
}
class Perro extends Animal {
    hablar() {
        document.getElementById("resultado-perro").innerText = `${this.nombre} dice: ¡Guau!`;
    }
}

const miPerro = new Perro("Firulais");

// Clase 1
class Telefonos {
    constructor(nombre) {
        this.nombre = nombre;
    }
    EncenderTelefono() {
        document.getElementById("resultado-telefono").innerText = `${this.nombre} se encendió.`;
    }
}
class Apple extends Telefonos {
    EncenderTelefono() {
        document.getElementById("resultado-telefono").innerText = `${this.nombre} El iphone 16 se encendió`;
    }
}

const miTelefono = new Apple("Apple"); // Cambiado a la clase Apple para ver la herencia
miTelefono.EncenderTelefono();

// Clase 2
class PuestosDeTrabajo {
    constructor(nombre) {
        this.nombre = nombre;
    }
    ObtenerSalarioMinimo() {
        document.getElementById("resultado-salario").innerText = `${this.nombre} ganó Q.3,500.00`;
    }
}
class Empleado extends PuestosDeTrabajo {
    ObtenerSalarioMinimo() {
        document.getElementById("resultado-salario").innerText = `${this.nombre} ganó Q.3,500.00`;
    }
}

const Empleado1 = new Empleado("Ricardo Matheu"); // Cambiado a la clase Empleado
Empleado1.ObtenerSalarioMinimo();


// Clase 3
class MedioDeTransporte {
    constructor(nombre) {
        this.nombre = nombre;
    }
    Encender() {
        document.getElementById("resultado-carro").innerText = `${this.nombre} arrancó.`;
    }
}
class Carro extends MedioDeTransporte {
    Encender() {
        document.getElementById("resultado-carro").innerText = `${this.nombre} arrancó el motor.`;
    }
}

const MiCarro = new Carro("Toyota Celica"); // Cambiado a la clase Carro
MiCarro.Encender();

// Clase 4
class Electrodomestico {
    constructor(nombre) {
        this.nombre = nombre;
    }
    Apagar() {
        document.getElementById("resultado-televisor").innerText = `${this.nombre} se apagó.`;
    }
}
class Televisor extends Electrodomestico {
    Apagar() {
        document.getElementById("resultado-televisor").innerText = `${this.nombre} se apagó`;
    }
}

const MiTelevisor = new Televisor("Samsung 24 pulgadas"); // Cambiado a la clase Televisor
MiTelevisor.Apagar();

// Clase 5
class Herramienta {
    constructor(nombre) {
        this.nombre = nombre;
    }
    Usar() {
        document.getElementById("resultado-martillo").innerText = `Usando la herramienta ${this.nombre}`;
    }
}
class Martillo extends Herramienta {
    Usar() {
        document.getElementById("resultado-martillo").innerText = `${this.nombre} está martillando`;
    }
}

const MiMartillo = new Martillo("Martillo Azul"); // Cambiado a la clase Martillo
MiMartillo.Usar();
