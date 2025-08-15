class Libro {
  constructor(titulo, autor, anio, disponible = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.disponible = disponible;
  }

  prestar() {
    if (!this.disponible) {
      console.log(`El libro "${this.titulo}" ya está prestado.`);
      return;
    }
    this.disponible = false;
    console.log(`Préstamo confirmado: ${this.resumen()}`);
  }

  devolver() {
    this.disponible = true;
    console.log(`El libro "${this.titulo}" ha sido devuelto.`);
  }

  resumen() {
    return `"${this.titulo}" - ${this.autor} (${this.anio})`;
  }
}

class LibroInfantil extends Libro {
  constructor(titulo, autor, anio, edadMinima, disponible = true) {
    super(titulo, autor, anio, disponible);
    this.edadMinima = edadMinima;
  }

  resumen() {
    return `${super.resumen()} - Edad mínima: ${this.edadMinima}+`;
  }
}

class Biblioteca {
  constructor() {
    this.libros = [];
  }

  agregarLibro(libro) {
    if (!(libro instanceof Libro)) {
      console.log("Solo se pueden agregar instancias de Libro o LibroInfantil");
      return;
    }
    this.libros.push(libro);
    console.log(`Libro agregado: ${libro.resumen()}`);
  }

  buscarPorTitulo(titulo) {
    const t = titulo.toLowerCase();
    const encontrados = this.libros.filter(l => l.titulo.toLowerCase().includes(t));
    if (encontrados.length === 0) {
      console.log(`No se encontró ningún libro con "${titulo}".`);
      return;
    }
    console.log(`Resultados de la búsqueda de "${titulo}":`);
    encontrados.forEach(l => {
      console.log("-", l.resumen(), "-", l.disponible ? "Disponible" : "Prestado");
    });
  }
}

// PRUEBA
const biblioteca = new Biblioteca();

// Agregar libros
biblioteca.agregarLibro(new Libro("Harry Potter y la piedra filosofal", "J. K. Rowling", 1997));
biblioteca.agregarLibro(new LibroInfantil("El principito", "Antoine de Saint-Exupéry", 1943, 8));

//Buscar "Harry Potter"
biblioteca.buscarPorTitulo("Harry Potter");

// Prestar "El principito"
//biblioteca.prestarLibro("El principito");

// Intentar prestar "El principito" de nuevo
//biblioteca.prestarLibro("El principito");