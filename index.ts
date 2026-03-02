enum ODS {
  FinDeLaPobreza = "ODS 1",
  HambreCero = "ODS 2",
  SaludYBienestar = "ODS 3",
  EducacionDeCalidad = "ODS 4",
  IgualdadDeGenero = "ODS 5",
  AguaLimpiaYSaneamiento = "ODS 6",
  EnergiaAsequible = "ODS 7",
  TrabajoDecenteYCrecimientoEconomico = "ODS 8",
  IndustriaInnovacionEInfraestructura = "ODS 9",
  ReduccionDeLasDesigualdades = "ODS 10",
  CiudadesYComunidadesSostenibles = "ODS 11",
  ProduccionYConsumoResponsables = "ODS 12",
  AccionPorElClima = "ODS 13",
  VidaSubmarina = "ODS 14",
  VidaDeEcosistemasTerrestres = "ODS 15",
  PazJusticiaEInstitucionesSolidas = "ODS 16",
  AlianzasParaLograrLosObjetivos = "ODS 17"
}

type EstadoProyecto = 'Planificado' | 'En Progreso' | 'Completado' | 'Auditado';

interface IniciativaSostenible {
  id: number;
  nombre: string;
  odsPrincipal: ODS;
  presupuesto: number;
  estado: EstadoProyecto;
  toneladasCO2Ahorradas?: number;
}

const iniciativas: IniciativaSostenible[] = [
  {
    id: 1,
    nombre: "Paneles Solares en Sede Central",
    odsPrincipal: ODS.EnergiaAsequible,
    presupuesto: 50000,
    estado: 'En Progreso',
    toneladasCO2Ahorradas: 120
  },
  {
    id: 2,
    nombre: "Programa de Mentoring para Mujeres Tech",
    odsPrincipal: ODS.IgualdadDeGenero,
    presupuesto: 15000,
    estado: 'Completado'
  },
  {
    id: 3,
    nombre: "Flota de vehículos eléctricos",
    odsPrincipal: ODS.AccionPorElClima,
    presupuesto: 80000,
    estado: 'Planificado',
    toneladasCO2Ahorradas: 300
  }
];

function filtrarProyectosClimaticos(proyectos: IniciativaSostenible[]): IniciativaSostenible[] {
  return proyectos.filter(
    p => p.odsPrincipal === ODS.AccionPorElClima || p.odsPrincipal === ODS.EnergiaAsequible
  );
}

const proyectosClima = filtrarProyectosClimaticos(iniciativas);
console.log("Proyectos climáticos:", proyectosClima);

const totalCO2 = iniciativas.reduce(
  (acc, curr) => acc + (curr.toneladasCO2Ahorradas || 0),
  0
);

console.log(`Total de CO2 ahorrado: ${totalCO2} toneladas.`);

interface ImpactoAmbiental {
  co2Reducido: number;
  aguaAhorrada: number;
}

interface ImpactoSocial {
  personasBeneficiadas: number;
  horasFormacion: number;
}

interface Proyecto<T> {
  nombre: string;
  impacto: T;
  ods: ODS;
  presupuesto: number;
}

const proyectoSolar: Proyecto<ImpactoAmbiental> = {
  nombre: "Techo Solar",
  ods: ODS.EnergiaAsequible,
  presupuesto: 20000,
  impacto: { co2Reducido: 500, aguaAhorrada: 0 }
};

const proyectoEdu: Proyecto<ImpactoSocial> = {
  nombre: "Escuela de Código Inclusiva",
  ods: ODS.FinDeLaPobreza,
  presupuesto: 10000,
  impacto: { personasBeneficiadas: 50, horasFormacion: 200 }
};

type ProyectoPublico = Omit<Proyecto<any>, 'presupuesto'>;

function publicarProyecto(p: ProyectoPublico) {
  console.log(`Publicando: ${p.nombre} - ODS: ${p.ods}`);
}

publicarProyecto({
  nombre: "Techo Solar",
  ods: ODS.EnergiaAsequible,
  impacto: { co2Reducido: 500, aguaAhorrada: 0 }
});