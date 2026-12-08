// Textos de presentación; los códigos, estados persistidos y nombres oficiales no se modifican.
export const statusLabel = s => ({
 'Por iniciar':'Por iniciar','Disponible':'Lista para iniciar','Espera predecesora':'En espera de actividades previas',
 'En curso':'En ejecución','Cerrado':'Completada y validada','Reabierto':'Reabierta para revisión',
 'Bloqueado':'Bloqueada por incidencias','Pendiente de control':'Pendiente de verificar el cierre'
}[s] ?? s);
export const declaredStatusLabel = s => s==='Cerrado'?'Solicitar cierre / validación':s==='Reabierto'?'Reabrir para revisión':statusLabel(s);
const exact = {
 'Acuerdo de alcance y análisis funcional · FP':'Definición del alcance y análisis funcional (FP)',
 'Demostración FC y validación documental':'Demostración de funcionalidades (FC) y validación documental',
 'Calidad · casos, pruebas integrales y regresión':'Control de calidad: casos de prueba, pruebas integrales y regresión',
 'Formación de formadores y capacitación por corte':'Formación de formadores y capacitación por grupo de despliegue',
 'Despliegue y estabilización por corte':'Despliegue y estabilización por grupo de despliegue',
 'Detectar y contener':'Registrar la incidencia y contener su impacto',
 'Reautorizar y reanudar la aceptación':'Autorizar nuevamente las pruebas de aceptación'
};
export function displayText(value){
 if(typeof value!=='string')return value;
 if(Object.hasOwn(exact,value))return exact[value];
 return value
 .replace(/candidata vigente/gi,'versión del software en evaluación')
 .replace(/nueva candidata/gi,'nueva versión del software')
 .replace(/misma candidata/gi,'misma versión del software')
 .replace(/candidata completa/gi,'versión completa del software')
 .replace(/\bcandidata\b/gi,'versión del software')
 .replace(/\bpredecesoras\b/gi,'actividades previas')
 .replace(/\bpredecesora\b/gi,'actividad previa')
 .replace(/\bRNF\b/g,'requisitos no funcionales')
 .replace(/\bUAT\b/g,'pruebas de aceptación del usuario (UAT)')
 .replace(/pruebas de aceptación del usuario \(pruebas de aceptación del usuario \(UAT\)\)/g,'pruebas de aceptación del usuario (UAT)')
 .replace(/Aceptación del usuario \(pruebas de aceptación del usuario \(UAT\)\)/g,'Pruebas de aceptación del usuario (UAT)')
 .replace(/pruebas? de humo/gi,m=>m.toLowerCase().startsWith('pruebas')?'pruebas básicas de funcionamiento':'prueba básica de funcionamiento')
 .replace(/ambiente y humo/gi,'ambiente y funcionamiento básico')
 .replace(/ejecutar humo/gi,'ejecutar pruebas básicas de funcionamiento')
 .replace(/\bretest\b/gi,'repetición de pruebas')
 .replace(/\breingreso\b/gi,'reanudación de pruebas')
 .replace(/\bRelevar\b/g,'Recopilar')
 .replace(/\brelevar\b/g,'recopilar')
 .replace(/\bprelación\b/gi,'orden de prioridad')
 .replace(/\bsuite de regresión\b/gi,'conjunto de pruebas de regresión')
 .replace(/\bbloqueantes\b/gi,'incidencias que impiden continuar')
 .replace(/\bpor corte\b/gi,'por grupo de despliegue')
 .replace(/\breferentes de corte\b/gi,'responsables del grupo de despliegue')
 .replace(/nueva versión del software en C2 de la hoja/gi,'nueva versión del software en el control de cambios')
 .replace(/\bcoordinador pruebas de aceptación del usuario/gi,'coordinador de pruebas de aceptación del usuario')
 .replace(/\bEjecutar pruebas de aceptación del usuario \(UAT\) de/gi,'Ejecutar las pruebas de aceptación del usuario (UAT) de')
 .replace(/\binicio de pruebas de aceptación/gi,'inicio de las pruebas de aceptación');
}
export function preserveOriginal(original,edited){return displayText(original)===edited?original:edited;}
