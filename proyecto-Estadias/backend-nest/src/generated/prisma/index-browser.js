
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UsuarioScalarFieldEnum = {
  id: 'id',
  email: 'email',
  nombre: 'nombre',
  apellido: 'apellido',
  password: 'password',
  puesto: 'puesto',
  activo: 'activo',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.VehiculoScalarFieldEnum = {
  id: 'id',
  numeroEconomico: 'numeroEconomico',
  placas: 'placas',
  tipo: 'tipo',
  tipoCaja: 'tipoCaja',
  vencimientoSeguro: 'vencimientoSeguro',
  aseguradora: 'aseguradora',
  polizaSeguro: 'polizaSeguro',
  folioVerificacion: 'folioVerificacion',
  vencimientoVerificacion: 'vencimientoVerificacion',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.OperadorScalarFieldEnum = {
  id: 'id',
  nombre: 'nombre',
  apellidoPaterno: 'apellidoPaterno',
  apellidoMaterno: 'apellidoMaterno',
  rfc: 'rfc',
  curp: 'curp',
  nss: 'nss',
  infonavit: 'infonavit',
  fechaIngreso: 'fechaIngreso',
  salarioDiario: 'salarioDiario',
  tipoContrato: 'tipoContrato',
  rol: 'rol',
  estatus: 'estatus',
  folioAptoMedico: 'folioAptoMedico',
  vencimientoAptoMedico: 'vencimientoAptoMedico',
  folioLicencia: 'folioLicencia',
  vencimientoLicencia: 'vencimientoLicencia',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ClienteScalarFieldEnum = {
  id: 'id',
  nombre: 'nombre',
  rfc: 'rfc',
  direccionFiscal: 'direccionFiscal',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ViajeScalarFieldEnum = {
  id: 'id',
  nombre: 'nombre',
  unidad: 'unidad',
  operador: 'operador',
  servicio: 'servicio',
  ruta: 'ruta',
  nota: 'nota',
  estatus: 'estatus',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  etaCarga: 'etaCarga',
  llegadaCarga: 'llegadaCarga',
  ingresoCarga: 'ingresoCarga',
  horaCarga: 'horaCarga',
  salidaCarga: 'salidaCarga',
  etaDescarga: 'etaDescarga',
  llegadaDescarga: 'llegadaDescarga',
  ingresoDescarga: 'ingresoDescarga',
  horaDescarga: 'horaDescarga',
  salidaDescarga: 'salidaDescarga',
  referencia: 'referencia',
  observaciones: 'observaciones',
  cliente: 'cliente',
  clienteId: 'clienteId',
  costoServicio: 'costoServicio',
  cobranzaTerminada: 'cobranzaTerminada',
  creadorId: 'creadorId'
};

exports.Prisma.RecoleccionSeguimientoScalarFieldEnum = {
  id: 'id',
  origen: 'origen',
  destino: 'destino',
  etaCarga: 'etaCarga',
  llegadaCarga: 'llegadaCarga',
  ingresoCarga: 'ingresoCarga',
  horaCarga: 'horaCarga',
  salidaCarga: 'salidaCarga',
  etaDescarga: 'etaDescarga',
  llegadaDescarga: 'llegadaDescarga',
  ingresoDescarga: 'ingresoDescarga',
  horaDescarga: 'horaDescarga',
  salidaDescarga: 'salidaDescarga',
  viajeId: 'viajeId'
};

exports.Prisma.ComentarioViajeScalarFieldEnum = {
  id: 'id',
  mensaje: 'mensaje',
  fechaIso: 'fechaIso',
  autorId: 'autorId',
  viajeId: 'viajeId'
};

exports.Prisma.ArchivoViajeScalarFieldEnum = {
  id: 'id',
  nombre: 'nombre',
  mime: 'mime',
  base64: 'base64',
  categoria: 'categoria',
  viajeId: 'viajeId'
};

exports.Prisma.FacturaDatosScalarFieldEnum = {
  id: 'id',
  requiereCartaPorte: 'requiereCartaPorte',
  folio: 'folio',
  uuid: 'uuid',
  subtotal: 'subtotal',
  iva: 'iva',
  retencionIsr: 'retencionIsr',
  retencionIva: 'retencionIva',
  total: 'total',
  fechaEmision: 'fechaEmision',
  fechaPago: 'fechaPago',
  metodoPago: 'metodoPago',
  formaPago: 'formaPago',
  estatusFactura: 'estatusFactura',
  observaciones: 'observaciones',
  viajeId: 'viajeId'
};

exports.Prisma.CobranzaPagoScalarFieldEnum = {
  id: 'id',
  metodoPago: 'metodoPago',
  fechaPago: 'fechaPago',
  referencia: 'referencia',
  viajeId: 'viajeId'
};

exports.Prisma.GastoViajeScalarFieldEnum = {
  id: 'id',
  concepto: 'concepto',
  monto: 'monto',
  fechaIso: 'fechaIso',
  createdAt: 'createdAt',
  viajeId: 'viajeId'
};

exports.Prisma.MantenimientoScalarFieldEnum = {
  id: 'id',
  fecha: 'fecha',
  descripcion: 'descripcion',
  costo: 'costo',
  createdAt: 'createdAt',
  vehiculoId: 'vehiculoId'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
  Usuario: 'Usuario',
  Vehiculo: 'Vehiculo',
  Operador: 'Operador',
  Cliente: 'Cliente',
  Viaje: 'Viaje',
  RecoleccionSeguimiento: 'RecoleccionSeguimiento',
  ComentarioViaje: 'ComentarioViaje',
  ArchivoViaje: 'ArchivoViaje',
  FacturaDatos: 'FacturaDatos',
  CobranzaPago: 'CobranzaPago',
  GastoViaje: 'GastoViaje',
  Mantenimiento: 'Mantenimiento'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
