class Publicacion {
  titulo: string;
  autor: string;
  año: number;
  disponible: boolean;

  constructor(titulo: string, autor: string, año: number, disponible: boolean = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.año = año;
    this.disponible = disponible;
  }

  mostrarInfo(): string {
    return `${this.titulo} - ${this.autor} (${this.año}) | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }

  prestar(): void {
    this.disponible = false;
  }

  devolver(): void {
    this.disponible = true;
  }
}


class Libro extends Publicacion {
  paginas: number;
  genero: string;

  constructor(titulo: string, autor: string, año: number, paginas: number, genero: string, disponible: boolean = true) {
    super(titulo, autor, año, disponible);
    this.paginas = paginas;
    this.genero = genero;
  }

  mostrarInfo(): string {
    return ` Libro: "${this.titulo}" - ${this.autor} (${this.año}) | Género: ${this.genero} | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }
}

class Revista extends Publicacion {
  numeroEdicion: number;
  mesPublicacion: string;

  constructor(titulo: string, autor: string, año: number, numeroEdicion: number, mesPublicacion: string, disponible: boolean = true) {
    super(titulo, autor, año, disponible);
    this.numeroEdicion = numeroEdicion;
    this.mesPublicacion = mesPublicacion;
  }

  mostrarInfo(): string {
    return ` Revista: "${this.titulo}" - ${this.autor} (${this.año}) | Edición ${this.numeroEdicion} - Mes: ${this.mesPublicacion} | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }
}


interface Usuario {
  nombre: string;
  id: number;
  mostrarHistorial(): void;
}


class Lector implements Usuario {
  nombre: string;
  id: number;
  prestamos: Publicacion[];

  constructor(nombre: string, id: number) {
    this.nombre = nombre;
    this.id = id;
    this.prestamos = [];
  }

  prestarPublicacion(pub: Publicacion): void {
    if (!pub.disponible) {
      console.log(`  • Intentó prestar "${pub.titulo}", pero no está disponible.`);
      return;
    }
    pub.prestar();
    this.prestamos.push(pub);
  }

  devolverPublicacion(pub: Publicacion): void {
    let index = this.prestamos.indexOf(pub);
    if (index === -1) {
      console.log(`  • No puede devolver "${pub.titulo}" porque no lo tiene prestado.`);
    } else {
      pub.devolver();
      this.prestamos.splice(index, 1);
    }
  }

  mostrarHistorial(): void {
    if (this.prestamos.length === 0) {
      console.log(` Lector: ${this.nombre}`);
      console.log(`  • Prestó: (ninguna)`);
    } else {
      let titulos = this.prestamos.map(p => p.titulo).join(", ");
      console.log(`Lector: ${this.nombre}`);
      console.log(`  • Prestó: ${titulos}`);
    }
  }
}


let libro1 = new Libro("El Hobbit", "J.R.R. Tolkien", 1937, 310, "Fantasía");
let libro2 = new Libro("Cien años de soledad", "G.G. Márquez", 1967, 417, "Realismo mágico");
let revista1 = new Revista("National Geographic", "Varios", 2024, 320, "Octubre");

let lector1 = new Lector("Ana", 1);
let lector2 = new Lector("Luis", 2);


lector1.prestarPublicacion(libro1);
lector1.prestarPublicacion(revista1);


lector2.prestarPublicacion(libro1);


console.log("Publicaciones registradas:");
console.log(libro1.mostrarInfo());
console.log(libro2.mostrarInfo());
console.log(revista1.mostrarInfo());


console.log(" Historial de lectores:");
lector1.mostrarHistorial();
lector2.mostrarHistorial();