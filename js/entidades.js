/* ═══════════════════════════════════════════════════════════════════
   DIRECTORIO DE ENTIDADES — ACCESO APLICATIVO
   Entidades que ya operan en la plataforma actualizada de SIIFWEB.

   Para agregar una entidad, copie un bloque y ajuste los campos:

   {
     nombre:       "Alcaldía de ____",           // nombre público de la entidad
     departamento: "____",                        // departamento (agrupa el directorio)
     municipio:    "____",                        // municipio o sede
     url:          "https://____",                // URL de acceso a su plataforma (SIIFWEB)
     urlProcesos:  "https://____",                // URL de procesos (Synchrox) — opcional
     estado:       "activo"                       // activo | proximamente
   }

   Notas:
   - Si `url` queda vacía (""), el botón SIIFWEB+ se muestra como "Pronto".
     Si también `urlProcesos` está vacía, la tarjeta completa queda en
     "Próximamente".
   - Nomenclatura de URLs de SIIFWEB+ (APEX), decidida en nov. 2026:
       · Servidor compartido A .............. app-swa.siifweb.com
       · Servidor compartido B .............. app-swb.siifweb.com
       · Cliente con instalación propia ..... app-{cliente}.siifweb.com (nunca swa, swb ni oci)
       · Synchrox de cliente propio ......... {cliente}.siifweb.com
     En los compartidos la entidad se elige con ?p9999_nit_compania={NIT}.
     Los nombres viejos apx-* se retiraron en nov. 2026: no usarlos.
   - Las entidades que aún operan en la versión anterior NO van aquí:
     su acceso sigue siendo colombiagestiona.com.
   ═══════════════════════════════════════════════════════════════════ */

const ENTIDADES = [
  {
    nombre: "Unidad Central del Valle del Cauca (UCEVA)",
    departamento: "Valle del Cauca",
    municipio: "Tuluá",
    url: "https://app-swa.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=891900853",
    urlProcesos: "https://servicio.siifweb.com/",
    estado: "activo"
  },
  {
    nombre: "Soluciones de Información S.A.S. (Solinfo)",
    departamento: "Risaralda",
    municipio: "Pereira",
    url: "https://app-solinfo.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=900293512",
    urlProcesos: "https://new.solinfo.synchrox.com/",
    estado: "activo"
  },
  {
    nombre: "Alcaldía Distrital de Santa Marta",
    departamento: "Magdalena",
    municipio: "Santa Marta",
    url: "https://app-santamarta.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=891780009",
    urlProcesos: "https://santamarta.siifweb.com/",
    estado: "activo"
  },
  {
    nombre: "Empresa de Aseo de Pereira S.A.S. E.S.P. (Aseo Pereira)",
    departamento: "Risaralda",
    municipio: "Pereira",
    url: "https://app-swa.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=816002017",
    urlProcesos: "https://new.servicio.siifweb.com/",
    estado: "activo"
  },
  {
    nombre: "Área Metropolitana Centro Occidente (AMCO)",
    departamento: "Risaralda",
    municipio: "Pereira",
    url: "https://app-swb.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=891410902",
    urlProcesos: "https://new.servicio-oci.siifweb.com/",
    estado: "activo"
  },
  {
    nombre: "Parque Temático de Flora y Fauna de Pereira (Ukumarí)",
    departamento: "Risaralda",
    municipio: "Pereira",
    url: "https://app-swa.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=900811423",
    urlProcesos: "https://new.servicio.siifweb.com/",
    estado: "activo"
  },
  {
    nombre: "Beneficencia del Valle del Cauca (Lotería del Valle)",
    departamento: "Valle del Cauca",
    municipio: "Cali",
    url: "https://app-swa.siifweb.com/ords/r/siifweb/siif-main/login?p9999_nit_compania=890399027",
    urlProcesos: "https://new.servicio.siifweb.com/",
    estado: "activo"
  }
];
