// Contenedor del Dashboard: renderiza dinámicamente las tarjetas de módulos
// Recibe un arreglo de módulos y evita repetir JSX manualmente

import ModuleCard from "../shared/ModuleCard";

// Lista de módulos del sistema – fácil de extender agregando objetos al arreglo
const MODULES = [
  { icon:"📦✅", title:"Módulo de Inventarios",       description:"Gestión de Stock y Productos",   route:"/inventarios" },
  { icon:"📊",   title:"Módulo de Reportes",          description:"Análisis y Estadísticas",         route:"/reportes"    },
  { icon:"👥",   title:"Módulo de Gestión de Usuarios",description:"Administración de Permisos",     route:"/usuarios"    },
];

export default function ModuleGrid() {
  return (
    <div style={{ display:"flex", gap:"30px", justifyContent:"center", flexWrap:"wrap" }}>
      {/* Itera el arreglo y genera una tarjeta por módulo */}
      {MODULES.map((mod) => (
        <ModuleCard key={mod.route} {...mod} />
      ))}
    </div>
  );
}