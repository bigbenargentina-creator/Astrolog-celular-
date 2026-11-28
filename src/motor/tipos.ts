// Tipos de lo que devuelve el motor. Sin pantalla, sin calculos.

export interface EntradaCarta {
  mes: number; dia: number; anio: number;
  hora: number;        // hora local en decimal (10.5 = 10:30)
  zonaEste: number;    // horas respecto de UT, positivo al este (Buenos Aires = -3). Ya con horario de verano.
  lonEste: number;     // grados decimales, positivo al este
  latNorte: number;    // grados decimales, positivo al norte
  casas: number;       // numero de sistema de casas de Astrolog (0 = Placidus)
}

export interface AstroCrudo {
  id: number; nombre: string; lon: number; lat: number;
  vel: number | null;  // null en puntos derivados (Fortuna, Vertex, Punto Este)
  retro: boolean; casa: number;
}

export interface CartaCruda {
  motor: string; jd: number; casas: number;
  objetos: AstroCrudo[]; cuspides: number[];
}
