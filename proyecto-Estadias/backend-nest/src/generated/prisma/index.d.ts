
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Usuario
 * 
 */
export type Usuario = $Result.DefaultSelection<Prisma.$UsuarioPayload>
/**
 * Model Vehiculo
 * 
 */
export type Vehiculo = $Result.DefaultSelection<Prisma.$VehiculoPayload>
/**
 * Model Operador
 * 
 */
export type Operador = $Result.DefaultSelection<Prisma.$OperadorPayload>
/**
 * Model Cliente
 * 
 */
export type Cliente = $Result.DefaultSelection<Prisma.$ClientePayload>
/**
 * Model Viaje
 * 
 */
export type Viaje = $Result.DefaultSelection<Prisma.$ViajePayload>
/**
 * Model RecoleccionSeguimiento
 * 
 */
export type RecoleccionSeguimiento = $Result.DefaultSelection<Prisma.$RecoleccionSeguimientoPayload>
/**
 * Model ComentarioViaje
 * 
 */
export type ComentarioViaje = $Result.DefaultSelection<Prisma.$ComentarioViajePayload>
/**
 * Model ArchivoViaje
 * 
 */
export type ArchivoViaje = $Result.DefaultSelection<Prisma.$ArchivoViajePayload>
/**
 * Model FacturaDatos
 * 
 */
export type FacturaDatos = $Result.DefaultSelection<Prisma.$FacturaDatosPayload>
/**
 * Model CobranzaPago
 * 
 */
export type CobranzaPago = $Result.DefaultSelection<Prisma.$CobranzaPagoPayload>
/**
 * Model GastoViaje
 * 
 */
export type GastoViaje = $Result.DefaultSelection<Prisma.$GastoViajePayload>
/**
 * Model Mantenimiento
 * 
 */
export type Mantenimiento = $Result.DefaultSelection<Prisma.$MantenimientoPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Usuarios
 * const usuarios = await prisma.usuario.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Usuarios
   * const usuarios = await prisma.usuario.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.usuario`: Exposes CRUD operations for the **Usuario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuario.findMany()
    * ```
    */
  get usuario(): Prisma.UsuarioDelegate<ExtArgs>;

  /**
   * `prisma.vehiculo`: Exposes CRUD operations for the **Vehiculo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vehiculos
    * const vehiculos = await prisma.vehiculo.findMany()
    * ```
    */
  get vehiculo(): Prisma.VehiculoDelegate<ExtArgs>;

  /**
   * `prisma.operador`: Exposes CRUD operations for the **Operador** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Operadors
    * const operadors = await prisma.operador.findMany()
    * ```
    */
  get operador(): Prisma.OperadorDelegate<ExtArgs>;

  /**
   * `prisma.cliente`: Exposes CRUD operations for the **Cliente** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Clientes
    * const clientes = await prisma.cliente.findMany()
    * ```
    */
  get cliente(): Prisma.ClienteDelegate<ExtArgs>;

  /**
   * `prisma.viaje`: Exposes CRUD operations for the **Viaje** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Viajes
    * const viajes = await prisma.viaje.findMany()
    * ```
    */
  get viaje(): Prisma.ViajeDelegate<ExtArgs>;

  /**
   * `prisma.recoleccionSeguimiento`: Exposes CRUD operations for the **RecoleccionSeguimiento** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RecoleccionSeguimientos
    * const recoleccionSeguimientos = await prisma.recoleccionSeguimiento.findMany()
    * ```
    */
  get recoleccionSeguimiento(): Prisma.RecoleccionSeguimientoDelegate<ExtArgs>;

  /**
   * `prisma.comentarioViaje`: Exposes CRUD operations for the **ComentarioViaje** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ComentarioViajes
    * const comentarioViajes = await prisma.comentarioViaje.findMany()
    * ```
    */
  get comentarioViaje(): Prisma.ComentarioViajeDelegate<ExtArgs>;

  /**
   * `prisma.archivoViaje`: Exposes CRUD operations for the **ArchivoViaje** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArchivoViajes
    * const archivoViajes = await prisma.archivoViaje.findMany()
    * ```
    */
  get archivoViaje(): Prisma.ArchivoViajeDelegate<ExtArgs>;

  /**
   * `prisma.facturaDatos`: Exposes CRUD operations for the **FacturaDatos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FacturaDatos
    * const facturaDatos = await prisma.facturaDatos.findMany()
    * ```
    */
  get facturaDatos(): Prisma.FacturaDatosDelegate<ExtArgs>;

  /**
   * `prisma.cobranzaPago`: Exposes CRUD operations for the **CobranzaPago** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CobranzaPagos
    * const cobranzaPagos = await prisma.cobranzaPago.findMany()
    * ```
    */
  get cobranzaPago(): Prisma.CobranzaPagoDelegate<ExtArgs>;

  /**
   * `prisma.gastoViaje`: Exposes CRUD operations for the **GastoViaje** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GastoViajes
    * const gastoViajes = await prisma.gastoViaje.findMany()
    * ```
    */
  get gastoViaje(): Prisma.GastoViajeDelegate<ExtArgs>;

  /**
   * `prisma.mantenimiento`: Exposes CRUD operations for the **Mantenimiento** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Mantenimientos
    * const mantenimientos = await prisma.mantenimiento.findMany()
    * ```
    */
  get mantenimiento(): Prisma.MantenimientoDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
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

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "usuario" | "vehiculo" | "operador" | "cliente" | "viaje" | "recoleccionSeguimiento" | "comentarioViaje" | "archivoViaje" | "facturaDatos" | "cobranzaPago" | "gastoViaje" | "mantenimiento"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Usuario: {
        payload: Prisma.$UsuarioPayload<ExtArgs>
        fields: Prisma.UsuarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findFirst: {
            args: Prisma.UsuarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          findMany: {
            args: Prisma.UsuarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          create: {
            args: Prisma.UsuarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          createMany: {
            args: Prisma.UsuarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
          }
          delete: {
            args: Prisma.UsuarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          update: {
            args: Prisma.UsuarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          deleteMany: {
            args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UsuarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UsuarioPayload>
          }
          aggregate: {
            args: Prisma.UsuarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuario>
          }
          groupBy: {
            args: Prisma.UsuarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.UsuarioCountArgs<ExtArgs>
            result: $Utils.Optional<UsuarioCountAggregateOutputType> | number
          }
        }
      }
      Vehiculo: {
        payload: Prisma.$VehiculoPayload<ExtArgs>
        fields: Prisma.VehiculoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VehiculoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VehiculoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          findFirst: {
            args: Prisma.VehiculoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VehiculoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          findMany: {
            args: Prisma.VehiculoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>[]
          }
          create: {
            args: Prisma.VehiculoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          createMany: {
            args: Prisma.VehiculoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VehiculoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>[]
          }
          delete: {
            args: Prisma.VehiculoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          update: {
            args: Prisma.VehiculoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          deleteMany: {
            args: Prisma.VehiculoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VehiculoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VehiculoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VehiculoPayload>
          }
          aggregate: {
            args: Prisma.VehiculoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVehiculo>
          }
          groupBy: {
            args: Prisma.VehiculoGroupByArgs<ExtArgs>
            result: $Utils.Optional<VehiculoGroupByOutputType>[]
          }
          count: {
            args: Prisma.VehiculoCountArgs<ExtArgs>
            result: $Utils.Optional<VehiculoCountAggregateOutputType> | number
          }
        }
      }
      Operador: {
        payload: Prisma.$OperadorPayload<ExtArgs>
        fields: Prisma.OperadorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OperadorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OperadorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          findFirst: {
            args: Prisma.OperadorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OperadorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          findMany: {
            args: Prisma.OperadorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>[]
          }
          create: {
            args: Prisma.OperadorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          createMany: {
            args: Prisma.OperadorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OperadorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>[]
          }
          delete: {
            args: Prisma.OperadorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          update: {
            args: Prisma.OperadorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          deleteMany: {
            args: Prisma.OperadorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OperadorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OperadorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OperadorPayload>
          }
          aggregate: {
            args: Prisma.OperadorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOperador>
          }
          groupBy: {
            args: Prisma.OperadorGroupByArgs<ExtArgs>
            result: $Utils.Optional<OperadorGroupByOutputType>[]
          }
          count: {
            args: Prisma.OperadorCountArgs<ExtArgs>
            result: $Utils.Optional<OperadorCountAggregateOutputType> | number
          }
        }
      }
      Cliente: {
        payload: Prisma.$ClientePayload<ExtArgs>
        fields: Prisma.ClienteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ClienteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ClienteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          findFirst: {
            args: Prisma.ClienteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ClienteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          findMany: {
            args: Prisma.ClienteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>[]
          }
          create: {
            args: Prisma.ClienteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          createMany: {
            args: Prisma.ClienteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ClienteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>[]
          }
          delete: {
            args: Prisma.ClienteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          update: {
            args: Prisma.ClienteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          deleteMany: {
            args: Prisma.ClienteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ClienteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ClienteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClientePayload>
          }
          aggregate: {
            args: Prisma.ClienteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCliente>
          }
          groupBy: {
            args: Prisma.ClienteGroupByArgs<ExtArgs>
            result: $Utils.Optional<ClienteGroupByOutputType>[]
          }
          count: {
            args: Prisma.ClienteCountArgs<ExtArgs>
            result: $Utils.Optional<ClienteCountAggregateOutputType> | number
          }
        }
      }
      Viaje: {
        payload: Prisma.$ViajePayload<ExtArgs>
        fields: Prisma.ViajeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ViajeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ViajeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          findFirst: {
            args: Prisma.ViajeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ViajeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          findMany: {
            args: Prisma.ViajeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>[]
          }
          create: {
            args: Prisma.ViajeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          createMany: {
            args: Prisma.ViajeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ViajeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>[]
          }
          delete: {
            args: Prisma.ViajeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          update: {
            args: Prisma.ViajeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          deleteMany: {
            args: Prisma.ViajeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ViajeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ViajeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ViajePayload>
          }
          aggregate: {
            args: Prisma.ViajeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateViaje>
          }
          groupBy: {
            args: Prisma.ViajeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ViajeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ViajeCountArgs<ExtArgs>
            result: $Utils.Optional<ViajeCountAggregateOutputType> | number
          }
        }
      }
      RecoleccionSeguimiento: {
        payload: Prisma.$RecoleccionSeguimientoPayload<ExtArgs>
        fields: Prisma.RecoleccionSeguimientoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RecoleccionSeguimientoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RecoleccionSeguimientoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          findFirst: {
            args: Prisma.RecoleccionSeguimientoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RecoleccionSeguimientoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          findMany: {
            args: Prisma.RecoleccionSeguimientoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>[]
          }
          create: {
            args: Prisma.RecoleccionSeguimientoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          createMany: {
            args: Prisma.RecoleccionSeguimientoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RecoleccionSeguimientoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>[]
          }
          delete: {
            args: Prisma.RecoleccionSeguimientoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          update: {
            args: Prisma.RecoleccionSeguimientoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          deleteMany: {
            args: Prisma.RecoleccionSeguimientoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RecoleccionSeguimientoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RecoleccionSeguimientoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RecoleccionSeguimientoPayload>
          }
          aggregate: {
            args: Prisma.RecoleccionSeguimientoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRecoleccionSeguimiento>
          }
          groupBy: {
            args: Prisma.RecoleccionSeguimientoGroupByArgs<ExtArgs>
            result: $Utils.Optional<RecoleccionSeguimientoGroupByOutputType>[]
          }
          count: {
            args: Prisma.RecoleccionSeguimientoCountArgs<ExtArgs>
            result: $Utils.Optional<RecoleccionSeguimientoCountAggregateOutputType> | number
          }
        }
      }
      ComentarioViaje: {
        payload: Prisma.$ComentarioViajePayload<ExtArgs>
        fields: Prisma.ComentarioViajeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ComentarioViajeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ComentarioViajeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          findFirst: {
            args: Prisma.ComentarioViajeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ComentarioViajeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          findMany: {
            args: Prisma.ComentarioViajeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>[]
          }
          create: {
            args: Prisma.ComentarioViajeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          createMany: {
            args: Prisma.ComentarioViajeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ComentarioViajeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>[]
          }
          delete: {
            args: Prisma.ComentarioViajeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          update: {
            args: Prisma.ComentarioViajeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          deleteMany: {
            args: Prisma.ComentarioViajeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ComentarioViajeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ComentarioViajeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ComentarioViajePayload>
          }
          aggregate: {
            args: Prisma.ComentarioViajeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateComentarioViaje>
          }
          groupBy: {
            args: Prisma.ComentarioViajeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ComentarioViajeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ComentarioViajeCountArgs<ExtArgs>
            result: $Utils.Optional<ComentarioViajeCountAggregateOutputType> | number
          }
        }
      }
      ArchivoViaje: {
        payload: Prisma.$ArchivoViajePayload<ExtArgs>
        fields: Prisma.ArchivoViajeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArchivoViajeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArchivoViajeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          findFirst: {
            args: Prisma.ArchivoViajeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArchivoViajeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          findMany: {
            args: Prisma.ArchivoViajeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>[]
          }
          create: {
            args: Prisma.ArchivoViajeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          createMany: {
            args: Prisma.ArchivoViajeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArchivoViajeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>[]
          }
          delete: {
            args: Prisma.ArchivoViajeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          update: {
            args: Prisma.ArchivoViajeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          deleteMany: {
            args: Prisma.ArchivoViajeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArchivoViajeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArchivoViajeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivoViajePayload>
          }
          aggregate: {
            args: Prisma.ArchivoViajeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArchivoViaje>
          }
          groupBy: {
            args: Prisma.ArchivoViajeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArchivoViajeGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArchivoViajeCountArgs<ExtArgs>
            result: $Utils.Optional<ArchivoViajeCountAggregateOutputType> | number
          }
        }
      }
      FacturaDatos: {
        payload: Prisma.$FacturaDatosPayload<ExtArgs>
        fields: Prisma.FacturaDatosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FacturaDatosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FacturaDatosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          findFirst: {
            args: Prisma.FacturaDatosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FacturaDatosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          findMany: {
            args: Prisma.FacturaDatosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>[]
          }
          create: {
            args: Prisma.FacturaDatosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          createMany: {
            args: Prisma.FacturaDatosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FacturaDatosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>[]
          }
          delete: {
            args: Prisma.FacturaDatosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          update: {
            args: Prisma.FacturaDatosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          deleteMany: {
            args: Prisma.FacturaDatosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FacturaDatosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FacturaDatosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FacturaDatosPayload>
          }
          aggregate: {
            args: Prisma.FacturaDatosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFacturaDatos>
          }
          groupBy: {
            args: Prisma.FacturaDatosGroupByArgs<ExtArgs>
            result: $Utils.Optional<FacturaDatosGroupByOutputType>[]
          }
          count: {
            args: Prisma.FacturaDatosCountArgs<ExtArgs>
            result: $Utils.Optional<FacturaDatosCountAggregateOutputType> | number
          }
        }
      }
      CobranzaPago: {
        payload: Prisma.$CobranzaPagoPayload<ExtArgs>
        fields: Prisma.CobranzaPagoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CobranzaPagoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CobranzaPagoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          findFirst: {
            args: Prisma.CobranzaPagoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CobranzaPagoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          findMany: {
            args: Prisma.CobranzaPagoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>[]
          }
          create: {
            args: Prisma.CobranzaPagoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          createMany: {
            args: Prisma.CobranzaPagoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CobranzaPagoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>[]
          }
          delete: {
            args: Prisma.CobranzaPagoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          update: {
            args: Prisma.CobranzaPagoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          deleteMany: {
            args: Prisma.CobranzaPagoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CobranzaPagoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CobranzaPagoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CobranzaPagoPayload>
          }
          aggregate: {
            args: Prisma.CobranzaPagoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCobranzaPago>
          }
          groupBy: {
            args: Prisma.CobranzaPagoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CobranzaPagoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CobranzaPagoCountArgs<ExtArgs>
            result: $Utils.Optional<CobranzaPagoCountAggregateOutputType> | number
          }
        }
      }
      GastoViaje: {
        payload: Prisma.$GastoViajePayload<ExtArgs>
        fields: Prisma.GastoViajeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GastoViajeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GastoViajeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          findFirst: {
            args: Prisma.GastoViajeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GastoViajeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          findMany: {
            args: Prisma.GastoViajeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>[]
          }
          create: {
            args: Prisma.GastoViajeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          createMany: {
            args: Prisma.GastoViajeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GastoViajeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>[]
          }
          delete: {
            args: Prisma.GastoViajeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          update: {
            args: Prisma.GastoViajeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          deleteMany: {
            args: Prisma.GastoViajeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GastoViajeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.GastoViajeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GastoViajePayload>
          }
          aggregate: {
            args: Prisma.GastoViajeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGastoViaje>
          }
          groupBy: {
            args: Prisma.GastoViajeGroupByArgs<ExtArgs>
            result: $Utils.Optional<GastoViajeGroupByOutputType>[]
          }
          count: {
            args: Prisma.GastoViajeCountArgs<ExtArgs>
            result: $Utils.Optional<GastoViajeCountAggregateOutputType> | number
          }
        }
      }
      Mantenimiento: {
        payload: Prisma.$MantenimientoPayload<ExtArgs>
        fields: Prisma.MantenimientoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MantenimientoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MantenimientoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          findFirst: {
            args: Prisma.MantenimientoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MantenimientoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          findMany: {
            args: Prisma.MantenimientoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>[]
          }
          create: {
            args: Prisma.MantenimientoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          createMany: {
            args: Prisma.MantenimientoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MantenimientoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>[]
          }
          delete: {
            args: Prisma.MantenimientoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          update: {
            args: Prisma.MantenimientoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          deleteMany: {
            args: Prisma.MantenimientoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MantenimientoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MantenimientoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MantenimientoPayload>
          }
          aggregate: {
            args: Prisma.MantenimientoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMantenimiento>
          }
          groupBy: {
            args: Prisma.MantenimientoGroupByArgs<ExtArgs>
            result: $Utils.Optional<MantenimientoGroupByOutputType>[]
          }
          count: {
            args: Prisma.MantenimientoCountArgs<ExtArgs>
            result: $Utils.Optional<MantenimientoCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UsuarioCountOutputType
   */

  export type UsuarioCountOutputType = {
    viajesCreados: number
    comentarios: number
  }

  export type UsuarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viajesCreados?: boolean | UsuarioCountOutputTypeCountViajesCreadosArgs
    comentarios?: boolean | UsuarioCountOutputTypeCountComentariosArgs
  }

  // Custom InputTypes
  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsuarioCountOutputType
     */
    select?: UsuarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountViajesCreadosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ViajeWhereInput
  }

  /**
   * UsuarioCountOutputType without action
   */
  export type UsuarioCountOutputTypeCountComentariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComentarioViajeWhereInput
  }


  /**
   * Count Type VehiculoCountOutputType
   */

  export type VehiculoCountOutputType = {
    mantenimientos: number
  }

  export type VehiculoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mantenimientos?: boolean | VehiculoCountOutputTypeCountMantenimientosArgs
  }

  // Custom InputTypes
  /**
   * VehiculoCountOutputType without action
   */
  export type VehiculoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VehiculoCountOutputType
     */
    select?: VehiculoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VehiculoCountOutputType without action
   */
  export type VehiculoCountOutputTypeCountMantenimientosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MantenimientoWhereInput
  }


  /**
   * Count Type ClienteCountOutputType
   */

  export type ClienteCountOutputType = {
    viajes: number
  }

  export type ClienteCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viajes?: boolean | ClienteCountOutputTypeCountViajesArgs
  }

  // Custom InputTypes
  /**
   * ClienteCountOutputType without action
   */
  export type ClienteCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClienteCountOutputType
     */
    select?: ClienteCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ClienteCountOutputType without action
   */
  export type ClienteCountOutputTypeCountViajesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ViajeWhereInput
  }


  /**
   * Count Type ViajeCountOutputType
   */

  export type ViajeCountOutputType = {
    seguimientos: number
    comentarios: number
    archivos: number
    gastosViaje: number
  }

  export type ViajeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    seguimientos?: boolean | ViajeCountOutputTypeCountSeguimientosArgs
    comentarios?: boolean | ViajeCountOutputTypeCountComentariosArgs
    archivos?: boolean | ViajeCountOutputTypeCountArchivosArgs
    gastosViaje?: boolean | ViajeCountOutputTypeCountGastosViajeArgs
  }

  // Custom InputTypes
  /**
   * ViajeCountOutputType without action
   */
  export type ViajeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ViajeCountOutputType
     */
    select?: ViajeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ViajeCountOutputType without action
   */
  export type ViajeCountOutputTypeCountSeguimientosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecoleccionSeguimientoWhereInput
  }

  /**
   * ViajeCountOutputType without action
   */
  export type ViajeCountOutputTypeCountComentariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComentarioViajeWhereInput
  }

  /**
   * ViajeCountOutputType without action
   */
  export type ViajeCountOutputTypeCountArchivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivoViajeWhereInput
  }

  /**
   * ViajeCountOutputType without action
   */
  export type ViajeCountOutputTypeCountGastosViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GastoViajeWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Usuario
   */

  export type AggregateUsuario = {
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  export type UsuarioMinAggregateOutputType = {
    id: string | null
    email: string | null
    nombre: string | null
    apellido: string | null
    password: string | null
    puesto: string | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioMaxAggregateOutputType = {
    id: string | null
    email: string | null
    nombre: string | null
    apellido: string | null
    password: string | null
    puesto: string | null
    activo: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsuarioCountAggregateOutputType = {
    id: number
    email: number
    nombre: number
    apellido: number
    password: number
    puesto: number
    activo: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UsuarioMinAggregateInputType = {
    id?: true
    email?: true
    nombre?: true
    apellido?: true
    password?: true
    puesto?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioMaxAggregateInputType = {
    id?: true
    email?: true
    nombre?: true
    apellido?: true
    password?: true
    puesto?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsuarioCountAggregateInputType = {
    id?: true
    email?: true
    nombre?: true
    apellido?: true
    password?: true
    puesto?: true
    activo?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UsuarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuario to aggregate.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Usuarios
    **/
    _count?: true | UsuarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuarioMaxAggregateInputType
  }

  export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuario[P]>
      : GetScalarType<T[P], AggregateUsuario[P]>
  }




  export type UsuarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UsuarioWhereInput
    orderBy?: UsuarioOrderByWithAggregationInput | UsuarioOrderByWithAggregationInput[]
    by: UsuarioScalarFieldEnum[] | UsuarioScalarFieldEnum
    having?: UsuarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuarioCountAggregateInputType | true
    _min?: UsuarioMinAggregateInputType
    _max?: UsuarioMaxAggregateInputType
  }

  export type UsuarioGroupByOutputType = {
    id: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto: string | null
    activo: boolean
    createdAt: Date
    updatedAt: Date
    _count: UsuarioCountAggregateOutputType | null
    _min: UsuarioMinAggregateOutputType | null
    _max: UsuarioMaxAggregateOutputType | null
  }

  type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
            : GetScalarType<T[P], UsuarioGroupByOutputType[P]>
        }
      >
    >


  export type UsuarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nombre?: boolean
    apellido?: boolean
    password?: boolean
    puesto?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    viajesCreados?: boolean | Usuario$viajesCreadosArgs<ExtArgs>
    comentarios?: boolean | Usuario$comentariosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nombre?: boolean
    apellido?: boolean
    password?: boolean
    puesto?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["usuario"]>

  export type UsuarioSelectScalar = {
    id?: boolean
    email?: boolean
    nombre?: boolean
    apellido?: boolean
    password?: boolean
    puesto?: boolean
    activo?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UsuarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viajesCreados?: boolean | Usuario$viajesCreadosArgs<ExtArgs>
    comentarios?: boolean | Usuario$comentariosArgs<ExtArgs>
    _count?: boolean | UsuarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UsuarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Usuario"
    objects: {
      viajesCreados: Prisma.$ViajePayload<ExtArgs>[]
      comentarios: Prisma.$ComentarioViajePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      nombre: string
      apellido: string
      password: string
      puesto: string | null
      activo: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["usuario"]>
    composites: {}
  }

  type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = $Result.GetResult<Prisma.$UsuarioPayload, S>

  type UsuarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UsuarioCountAggregateInputType | true
    }

  export interface UsuarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
    /**
     * Find zero or one Usuario that matches the filter.
     * @param {UsuarioFindUniqueArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UsuarioFindUniqueArgs>(args: SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Usuario that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UsuarioFindUniqueOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Usuario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UsuarioFindFirstArgs>(args?: SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Usuario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindFirstOrThrowArgs} args - Arguments to find a Usuario
     * @example
     * // Get one Usuario
     * const usuario = await prisma.usuario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuario.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usuarioWithIdOnly = await prisma.usuario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UsuarioFindManyArgs>(args?: SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Usuario.
     * @param {UsuarioCreateArgs} args - Arguments to create a Usuario.
     * @example
     * // Create one Usuario
     * const Usuario = await prisma.usuario.create({
     *   data: {
     *     // ... data to create a Usuario
     *   }
     * })
     * 
     */
    create<T extends UsuarioCreateArgs>(args: SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Usuarios.
     * @param {UsuarioCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UsuarioCreateManyArgs>(args?: SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Usuarios and returns the data saved in the database.
     * @param {UsuarioCreateManyAndReturnArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuario = await prisma.usuario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Usuarios and only return the `id`
     * const usuarioWithIdOnly = await prisma.usuario.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Usuario.
     * @param {UsuarioDeleteArgs} args - Arguments to delete one Usuario.
     * @example
     * // Delete one Usuario
     * const Usuario = await prisma.usuario.delete({
     *   where: {
     *     // ... filter to delete one Usuario
     *   }
     * })
     * 
     */
    delete<T extends UsuarioDeleteArgs>(args: SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Usuario.
     * @param {UsuarioUpdateArgs} args - Arguments to update one Usuario.
     * @example
     * // Update one Usuario
     * const usuario = await prisma.usuario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UsuarioUpdateArgs>(args: SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Usuarios.
     * @param {UsuarioDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UsuarioDeleteManyArgs>(args?: SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuario = await prisma.usuario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UsuarioUpdateManyArgs>(args: SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Usuario.
     * @param {UsuarioUpsertArgs} args - Arguments to update or create a Usuario.
     * @example
     * // Update or create a Usuario
     * const usuario = await prisma.usuario.upsert({
     *   create: {
     *     // ... data to create a Usuario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuario we want to update
     *   }
     * })
     */
    upsert<T extends UsuarioUpsertArgs>(args: SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuario.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends UsuarioCountArgs>(
      args?: Subset<T, UsuarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuarioAggregateArgs>(args: Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

    /**
     * Group by Usuario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuarioGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UsuarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UsuarioGroupByArgs['orderBy'] }
        : { orderBy?: UsuarioGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Usuario model
   */
  readonly fields: UsuarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Usuario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viajesCreados<T extends Usuario$viajesCreadosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$viajesCreadosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findMany"> | Null>
    comentarios<T extends Usuario$comentariosArgs<ExtArgs> = {}>(args?: Subset<T, Usuario$comentariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Usuario model
   */ 
  interface UsuarioFieldRefs {
    readonly id: FieldRef<"Usuario", 'String'>
    readonly email: FieldRef<"Usuario", 'String'>
    readonly nombre: FieldRef<"Usuario", 'String'>
    readonly apellido: FieldRef<"Usuario", 'String'>
    readonly password: FieldRef<"Usuario", 'String'>
    readonly puesto: FieldRef<"Usuario", 'String'>
    readonly activo: FieldRef<"Usuario", 'Boolean'>
    readonly createdAt: FieldRef<"Usuario", 'DateTime'>
    readonly updatedAt: FieldRef<"Usuario", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Usuario findUnique
   */
  export type UsuarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findUniqueOrThrow
   */
  export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario findFirst
   */
  export type UsuarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findFirstOrThrow
   */
  export type UsuarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuario to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Usuarios.
     */
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario findMany
   */
  export type UsuarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter, which Usuarios to fetch.
     */
    where?: UsuarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Usuarios to fetch.
     */
    orderBy?: UsuarioOrderByWithRelationInput | UsuarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Usuarios.
     */
    cursor?: UsuarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Usuarios.
     */
    skip?: number
    distinct?: UsuarioScalarFieldEnum | UsuarioScalarFieldEnum[]
  }

  /**
   * Usuario create
   */
  export type UsuarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Usuario.
     */
    data: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
  }

  /**
   * Usuario createMany
   */
  export type UsuarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario createManyAndReturn
   */
  export type UsuarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Usuarios.
     */
    data: UsuarioCreateManyInput | UsuarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Usuario update
   */
  export type UsuarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Usuario.
     */
    data: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
    /**
     * Choose, which Usuario to update.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario updateMany
   */
  export type UsuarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Usuarios.
     */
    data: XOR<UsuarioUpdateManyMutationInput, UsuarioUncheckedUpdateManyInput>
    /**
     * Filter which Usuarios to update
     */
    where?: UsuarioWhereInput
  }

  /**
   * Usuario upsert
   */
  export type UsuarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Usuario to update in case it exists.
     */
    where: UsuarioWhereUniqueInput
    /**
     * In case the Usuario found by the `where` argument doesn't exist, create a new Usuario with this data.
     */
    create: XOR<UsuarioCreateInput, UsuarioUncheckedCreateInput>
    /**
     * In case the Usuario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UsuarioUpdateInput, UsuarioUncheckedUpdateInput>
  }

  /**
   * Usuario delete
   */
  export type UsuarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
    /**
     * Filter which Usuario to delete.
     */
    where: UsuarioWhereUniqueInput
  }

  /**
   * Usuario deleteMany
   */
  export type UsuarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Usuarios to delete
     */
    where?: UsuarioWhereInput
  }

  /**
   * Usuario.viajesCreados
   */
  export type Usuario$viajesCreadosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    where?: ViajeWhereInput
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    cursor?: ViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ViajeScalarFieldEnum | ViajeScalarFieldEnum[]
  }

  /**
   * Usuario.comentarios
   */
  export type Usuario$comentariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    where?: ComentarioViajeWhereInput
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    cursor?: ComentarioViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ComentarioViajeScalarFieldEnum | ComentarioViajeScalarFieldEnum[]
  }

  /**
   * Usuario without action
   */
  export type UsuarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Usuario
     */
    select?: UsuarioSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UsuarioInclude<ExtArgs> | null
  }


  /**
   * Model Vehiculo
   */

  export type AggregateVehiculo = {
    _count: VehiculoCountAggregateOutputType | null
    _min: VehiculoMinAggregateOutputType | null
    _max: VehiculoMaxAggregateOutputType | null
  }

  export type VehiculoMinAggregateOutputType = {
    id: string | null
    numeroEconomico: string | null
    placas: string | null
    tipo: string | null
    tipoCaja: string | null
    vencimientoSeguro: string | null
    aseguradora: string | null
    polizaSeguro: string | null
    folioVerificacion: string | null
    vencimientoVerificacion: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VehiculoMaxAggregateOutputType = {
    id: string | null
    numeroEconomico: string | null
    placas: string | null
    tipo: string | null
    tipoCaja: string | null
    vencimientoSeguro: string | null
    aseguradora: string | null
    polizaSeguro: string | null
    folioVerificacion: string | null
    vencimientoVerificacion: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VehiculoCountAggregateOutputType = {
    id: number
    numeroEconomico: number
    placas: number
    tipo: number
    tipoCaja: number
    vencimientoSeguro: number
    aseguradora: number
    polizaSeguro: number
    folioVerificacion: number
    vencimientoVerificacion: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VehiculoMinAggregateInputType = {
    id?: true
    numeroEconomico?: true
    placas?: true
    tipo?: true
    tipoCaja?: true
    vencimientoSeguro?: true
    aseguradora?: true
    polizaSeguro?: true
    folioVerificacion?: true
    vencimientoVerificacion?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VehiculoMaxAggregateInputType = {
    id?: true
    numeroEconomico?: true
    placas?: true
    tipo?: true
    tipoCaja?: true
    vencimientoSeguro?: true
    aseguradora?: true
    polizaSeguro?: true
    folioVerificacion?: true
    vencimientoVerificacion?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VehiculoCountAggregateInputType = {
    id?: true
    numeroEconomico?: true
    placas?: true
    tipo?: true
    tipoCaja?: true
    vencimientoSeguro?: true
    aseguradora?: true
    polizaSeguro?: true
    folioVerificacion?: true
    vencimientoVerificacion?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VehiculoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vehiculo to aggregate.
     */
    where?: VehiculoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehiculos to fetch.
     */
    orderBy?: VehiculoOrderByWithRelationInput | VehiculoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VehiculoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehiculos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehiculos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vehiculos
    **/
    _count?: true | VehiculoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VehiculoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VehiculoMaxAggregateInputType
  }

  export type GetVehiculoAggregateType<T extends VehiculoAggregateArgs> = {
        [P in keyof T & keyof AggregateVehiculo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVehiculo[P]>
      : GetScalarType<T[P], AggregateVehiculo[P]>
  }




  export type VehiculoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VehiculoWhereInput
    orderBy?: VehiculoOrderByWithAggregationInput | VehiculoOrderByWithAggregationInput[]
    by: VehiculoScalarFieldEnum[] | VehiculoScalarFieldEnum
    having?: VehiculoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VehiculoCountAggregateInputType | true
    _min?: VehiculoMinAggregateInputType
    _max?: VehiculoMaxAggregateInputType
  }

  export type VehiculoGroupByOutputType = {
    id: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja: string | null
    vencimientoSeguro: string | null
    aseguradora: string | null
    polizaSeguro: string | null
    folioVerificacion: string | null
    vencimientoVerificacion: string | null
    createdAt: Date
    updatedAt: Date
    _count: VehiculoCountAggregateOutputType | null
    _min: VehiculoMinAggregateOutputType | null
    _max: VehiculoMaxAggregateOutputType | null
  }

  type GetVehiculoGroupByPayload<T extends VehiculoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VehiculoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VehiculoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VehiculoGroupByOutputType[P]>
            : GetScalarType<T[P], VehiculoGroupByOutputType[P]>
        }
      >
    >


  export type VehiculoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numeroEconomico?: boolean
    placas?: boolean
    tipo?: boolean
    tipoCaja?: boolean
    vencimientoSeguro?: boolean
    aseguradora?: boolean
    polizaSeguro?: boolean
    folioVerificacion?: boolean
    vencimientoVerificacion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    mantenimientos?: boolean | Vehiculo$mantenimientosArgs<ExtArgs>
    _count?: boolean | VehiculoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vehiculo"]>

  export type VehiculoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    numeroEconomico?: boolean
    placas?: boolean
    tipo?: boolean
    tipoCaja?: boolean
    vencimientoSeguro?: boolean
    aseguradora?: boolean
    polizaSeguro?: boolean
    folioVerificacion?: boolean
    vencimientoVerificacion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vehiculo"]>

  export type VehiculoSelectScalar = {
    id?: boolean
    numeroEconomico?: boolean
    placas?: boolean
    tipo?: boolean
    tipoCaja?: boolean
    vencimientoSeguro?: boolean
    aseguradora?: boolean
    polizaSeguro?: boolean
    folioVerificacion?: boolean
    vencimientoVerificacion?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VehiculoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mantenimientos?: boolean | Vehiculo$mantenimientosArgs<ExtArgs>
    _count?: boolean | VehiculoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VehiculoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VehiculoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vehiculo"
    objects: {
      mantenimientos: Prisma.$MantenimientoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      numeroEconomico: string
      placas: string
      tipo: string
      tipoCaja: string | null
      vencimientoSeguro: string | null
      aseguradora: string | null
      polizaSeguro: string | null
      folioVerificacion: string | null
      vencimientoVerificacion: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["vehiculo"]>
    composites: {}
  }

  type VehiculoGetPayload<S extends boolean | null | undefined | VehiculoDefaultArgs> = $Result.GetResult<Prisma.$VehiculoPayload, S>

  type VehiculoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VehiculoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VehiculoCountAggregateInputType | true
    }

  export interface VehiculoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vehiculo'], meta: { name: 'Vehiculo' } }
    /**
     * Find zero or one Vehiculo that matches the filter.
     * @param {VehiculoFindUniqueArgs} args - Arguments to find a Vehiculo
     * @example
     * // Get one Vehiculo
     * const vehiculo = await prisma.vehiculo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VehiculoFindUniqueArgs>(args: SelectSubset<T, VehiculoFindUniqueArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Vehiculo that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VehiculoFindUniqueOrThrowArgs} args - Arguments to find a Vehiculo
     * @example
     * // Get one Vehiculo
     * const vehiculo = await prisma.vehiculo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VehiculoFindUniqueOrThrowArgs>(args: SelectSubset<T, VehiculoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Vehiculo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoFindFirstArgs} args - Arguments to find a Vehiculo
     * @example
     * // Get one Vehiculo
     * const vehiculo = await prisma.vehiculo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VehiculoFindFirstArgs>(args?: SelectSubset<T, VehiculoFindFirstArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Vehiculo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoFindFirstOrThrowArgs} args - Arguments to find a Vehiculo
     * @example
     * // Get one Vehiculo
     * const vehiculo = await prisma.vehiculo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VehiculoFindFirstOrThrowArgs>(args?: SelectSubset<T, VehiculoFindFirstOrThrowArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Vehiculos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vehiculos
     * const vehiculos = await prisma.vehiculo.findMany()
     * 
     * // Get first 10 Vehiculos
     * const vehiculos = await prisma.vehiculo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vehiculoWithIdOnly = await prisma.vehiculo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VehiculoFindManyArgs>(args?: SelectSubset<T, VehiculoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Vehiculo.
     * @param {VehiculoCreateArgs} args - Arguments to create a Vehiculo.
     * @example
     * // Create one Vehiculo
     * const Vehiculo = await prisma.vehiculo.create({
     *   data: {
     *     // ... data to create a Vehiculo
     *   }
     * })
     * 
     */
    create<T extends VehiculoCreateArgs>(args: SelectSubset<T, VehiculoCreateArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Vehiculos.
     * @param {VehiculoCreateManyArgs} args - Arguments to create many Vehiculos.
     * @example
     * // Create many Vehiculos
     * const vehiculo = await prisma.vehiculo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VehiculoCreateManyArgs>(args?: SelectSubset<T, VehiculoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vehiculos and returns the data saved in the database.
     * @param {VehiculoCreateManyAndReturnArgs} args - Arguments to create many Vehiculos.
     * @example
     * // Create many Vehiculos
     * const vehiculo = await prisma.vehiculo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vehiculos and only return the `id`
     * const vehiculoWithIdOnly = await prisma.vehiculo.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VehiculoCreateManyAndReturnArgs>(args?: SelectSubset<T, VehiculoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Vehiculo.
     * @param {VehiculoDeleteArgs} args - Arguments to delete one Vehiculo.
     * @example
     * // Delete one Vehiculo
     * const Vehiculo = await prisma.vehiculo.delete({
     *   where: {
     *     // ... filter to delete one Vehiculo
     *   }
     * })
     * 
     */
    delete<T extends VehiculoDeleteArgs>(args: SelectSubset<T, VehiculoDeleteArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Vehiculo.
     * @param {VehiculoUpdateArgs} args - Arguments to update one Vehiculo.
     * @example
     * // Update one Vehiculo
     * const vehiculo = await prisma.vehiculo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VehiculoUpdateArgs>(args: SelectSubset<T, VehiculoUpdateArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Vehiculos.
     * @param {VehiculoDeleteManyArgs} args - Arguments to filter Vehiculos to delete.
     * @example
     * // Delete a few Vehiculos
     * const { count } = await prisma.vehiculo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VehiculoDeleteManyArgs>(args?: SelectSubset<T, VehiculoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vehiculos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vehiculos
     * const vehiculo = await prisma.vehiculo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VehiculoUpdateManyArgs>(args: SelectSubset<T, VehiculoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Vehiculo.
     * @param {VehiculoUpsertArgs} args - Arguments to update or create a Vehiculo.
     * @example
     * // Update or create a Vehiculo
     * const vehiculo = await prisma.vehiculo.upsert({
     *   create: {
     *     // ... data to create a Vehiculo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vehiculo we want to update
     *   }
     * })
     */
    upsert<T extends VehiculoUpsertArgs>(args: SelectSubset<T, VehiculoUpsertArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Vehiculos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoCountArgs} args - Arguments to filter Vehiculos to count.
     * @example
     * // Count the number of Vehiculos
     * const count = await prisma.vehiculo.count({
     *   where: {
     *     // ... the filter for the Vehiculos we want to count
     *   }
     * })
    **/
    count<T extends VehiculoCountArgs>(
      args?: Subset<T, VehiculoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VehiculoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vehiculo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VehiculoAggregateArgs>(args: Subset<T, VehiculoAggregateArgs>): Prisma.PrismaPromise<GetVehiculoAggregateType<T>>

    /**
     * Group by Vehiculo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VehiculoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VehiculoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VehiculoGroupByArgs['orderBy'] }
        : { orderBy?: VehiculoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VehiculoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVehiculoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vehiculo model
   */
  readonly fields: VehiculoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vehiculo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VehiculoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mantenimientos<T extends Vehiculo$mantenimientosArgs<ExtArgs> = {}>(args?: Subset<T, Vehiculo$mantenimientosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Vehiculo model
   */ 
  interface VehiculoFieldRefs {
    readonly id: FieldRef<"Vehiculo", 'String'>
    readonly numeroEconomico: FieldRef<"Vehiculo", 'String'>
    readonly placas: FieldRef<"Vehiculo", 'String'>
    readonly tipo: FieldRef<"Vehiculo", 'String'>
    readonly tipoCaja: FieldRef<"Vehiculo", 'String'>
    readonly vencimientoSeguro: FieldRef<"Vehiculo", 'String'>
    readonly aseguradora: FieldRef<"Vehiculo", 'String'>
    readonly polizaSeguro: FieldRef<"Vehiculo", 'String'>
    readonly folioVerificacion: FieldRef<"Vehiculo", 'String'>
    readonly vencimientoVerificacion: FieldRef<"Vehiculo", 'String'>
    readonly createdAt: FieldRef<"Vehiculo", 'DateTime'>
    readonly updatedAt: FieldRef<"Vehiculo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Vehiculo findUnique
   */
  export type VehiculoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter, which Vehiculo to fetch.
     */
    where: VehiculoWhereUniqueInput
  }

  /**
   * Vehiculo findUniqueOrThrow
   */
  export type VehiculoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter, which Vehiculo to fetch.
     */
    where: VehiculoWhereUniqueInput
  }

  /**
   * Vehiculo findFirst
   */
  export type VehiculoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter, which Vehiculo to fetch.
     */
    where?: VehiculoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehiculos to fetch.
     */
    orderBy?: VehiculoOrderByWithRelationInput | VehiculoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vehiculos.
     */
    cursor?: VehiculoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehiculos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehiculos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vehiculos.
     */
    distinct?: VehiculoScalarFieldEnum | VehiculoScalarFieldEnum[]
  }

  /**
   * Vehiculo findFirstOrThrow
   */
  export type VehiculoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter, which Vehiculo to fetch.
     */
    where?: VehiculoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehiculos to fetch.
     */
    orderBy?: VehiculoOrderByWithRelationInput | VehiculoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vehiculos.
     */
    cursor?: VehiculoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehiculos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehiculos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vehiculos.
     */
    distinct?: VehiculoScalarFieldEnum | VehiculoScalarFieldEnum[]
  }

  /**
   * Vehiculo findMany
   */
  export type VehiculoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter, which Vehiculos to fetch.
     */
    where?: VehiculoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vehiculos to fetch.
     */
    orderBy?: VehiculoOrderByWithRelationInput | VehiculoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vehiculos.
     */
    cursor?: VehiculoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vehiculos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vehiculos.
     */
    skip?: number
    distinct?: VehiculoScalarFieldEnum | VehiculoScalarFieldEnum[]
  }

  /**
   * Vehiculo create
   */
  export type VehiculoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * The data needed to create a Vehiculo.
     */
    data: XOR<VehiculoCreateInput, VehiculoUncheckedCreateInput>
  }

  /**
   * Vehiculo createMany
   */
  export type VehiculoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vehiculos.
     */
    data: VehiculoCreateManyInput | VehiculoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vehiculo createManyAndReturn
   */
  export type VehiculoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Vehiculos.
     */
    data: VehiculoCreateManyInput | VehiculoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vehiculo update
   */
  export type VehiculoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * The data needed to update a Vehiculo.
     */
    data: XOR<VehiculoUpdateInput, VehiculoUncheckedUpdateInput>
    /**
     * Choose, which Vehiculo to update.
     */
    where: VehiculoWhereUniqueInput
  }

  /**
   * Vehiculo updateMany
   */
  export type VehiculoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vehiculos.
     */
    data: XOR<VehiculoUpdateManyMutationInput, VehiculoUncheckedUpdateManyInput>
    /**
     * Filter which Vehiculos to update
     */
    where?: VehiculoWhereInput
  }

  /**
   * Vehiculo upsert
   */
  export type VehiculoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * The filter to search for the Vehiculo to update in case it exists.
     */
    where: VehiculoWhereUniqueInput
    /**
     * In case the Vehiculo found by the `where` argument doesn't exist, create a new Vehiculo with this data.
     */
    create: XOR<VehiculoCreateInput, VehiculoUncheckedCreateInput>
    /**
     * In case the Vehiculo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VehiculoUpdateInput, VehiculoUncheckedUpdateInput>
  }

  /**
   * Vehiculo delete
   */
  export type VehiculoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
    /**
     * Filter which Vehiculo to delete.
     */
    where: VehiculoWhereUniqueInput
  }

  /**
   * Vehiculo deleteMany
   */
  export type VehiculoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vehiculos to delete
     */
    where?: VehiculoWhereInput
  }

  /**
   * Vehiculo.mantenimientos
   */
  export type Vehiculo$mantenimientosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    where?: MantenimientoWhereInput
    orderBy?: MantenimientoOrderByWithRelationInput | MantenimientoOrderByWithRelationInput[]
    cursor?: MantenimientoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MantenimientoScalarFieldEnum | MantenimientoScalarFieldEnum[]
  }

  /**
   * Vehiculo without action
   */
  export type VehiculoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vehiculo
     */
    select?: VehiculoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VehiculoInclude<ExtArgs> | null
  }


  /**
   * Model Operador
   */

  export type AggregateOperador = {
    _count: OperadorCountAggregateOutputType | null
    _avg: OperadorAvgAggregateOutputType | null
    _sum: OperadorSumAggregateOutputType | null
    _min: OperadorMinAggregateOutputType | null
    _max: OperadorMaxAggregateOutputType | null
  }

  export type OperadorAvgAggregateOutputType = {
    salarioDiario: number | null
  }

  export type OperadorSumAggregateOutputType = {
    salarioDiario: number | null
  }

  export type OperadorMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    apellidoPaterno: string | null
    apellidoMaterno: string | null
    rfc: string | null
    curp: string | null
    nss: string | null
    infonavit: string | null
    fechaIngreso: string | null
    salarioDiario: number | null
    tipoContrato: string | null
    rol: string | null
    estatus: string | null
    folioAptoMedico: string | null
    vencimientoAptoMedico: string | null
    folioLicencia: string | null
    vencimientoLicencia: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OperadorMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    apellidoPaterno: string | null
    apellidoMaterno: string | null
    rfc: string | null
    curp: string | null
    nss: string | null
    infonavit: string | null
    fechaIngreso: string | null
    salarioDiario: number | null
    tipoContrato: string | null
    rol: string | null
    estatus: string | null
    folioAptoMedico: string | null
    vencimientoAptoMedico: string | null
    folioLicencia: string | null
    vencimientoLicencia: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OperadorCountAggregateOutputType = {
    id: number
    nombre: number
    apellidoPaterno: number
    apellidoMaterno: number
    rfc: number
    curp: number
    nss: number
    infonavit: number
    fechaIngreso: number
    salarioDiario: number
    tipoContrato: number
    rol: number
    estatus: number
    folioAptoMedico: number
    vencimientoAptoMedico: number
    folioLicencia: number
    vencimientoLicencia: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OperadorAvgAggregateInputType = {
    salarioDiario?: true
  }

  export type OperadorSumAggregateInputType = {
    salarioDiario?: true
  }

  export type OperadorMinAggregateInputType = {
    id?: true
    nombre?: true
    apellidoPaterno?: true
    apellidoMaterno?: true
    rfc?: true
    curp?: true
    nss?: true
    infonavit?: true
    fechaIngreso?: true
    salarioDiario?: true
    tipoContrato?: true
    rol?: true
    estatus?: true
    folioAptoMedico?: true
    vencimientoAptoMedico?: true
    folioLicencia?: true
    vencimientoLicencia?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OperadorMaxAggregateInputType = {
    id?: true
    nombre?: true
    apellidoPaterno?: true
    apellidoMaterno?: true
    rfc?: true
    curp?: true
    nss?: true
    infonavit?: true
    fechaIngreso?: true
    salarioDiario?: true
    tipoContrato?: true
    rol?: true
    estatus?: true
    folioAptoMedico?: true
    vencimientoAptoMedico?: true
    folioLicencia?: true
    vencimientoLicencia?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OperadorCountAggregateInputType = {
    id?: true
    nombre?: true
    apellidoPaterno?: true
    apellidoMaterno?: true
    rfc?: true
    curp?: true
    nss?: true
    infonavit?: true
    fechaIngreso?: true
    salarioDiario?: true
    tipoContrato?: true
    rol?: true
    estatus?: true
    folioAptoMedico?: true
    vencimientoAptoMedico?: true
    folioLicencia?: true
    vencimientoLicencia?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OperadorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Operador to aggregate.
     */
    where?: OperadorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operadors to fetch.
     */
    orderBy?: OperadorOrderByWithRelationInput | OperadorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OperadorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operadors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operadors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Operadors
    **/
    _count?: true | OperadorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OperadorAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OperadorSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OperadorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OperadorMaxAggregateInputType
  }

  export type GetOperadorAggregateType<T extends OperadorAggregateArgs> = {
        [P in keyof T & keyof AggregateOperador]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOperador[P]>
      : GetScalarType<T[P], AggregateOperador[P]>
  }




  export type OperadorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OperadorWhereInput
    orderBy?: OperadorOrderByWithAggregationInput | OperadorOrderByWithAggregationInput[]
    by: OperadorScalarFieldEnum[] | OperadorScalarFieldEnum
    having?: OperadorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OperadorCountAggregateInputType | true
    _avg?: OperadorAvgAggregateInputType
    _sum?: OperadorSumAggregateInputType
    _min?: OperadorMinAggregateInputType
    _max?: OperadorMaxAggregateInputType
  }

  export type OperadorGroupByOutputType = {
    id: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    rfc: string
    curp: string
    nss: string
    infonavit: string | null
    fechaIngreso: string
    salarioDiario: number
    tipoContrato: string
    rol: string
    estatus: string
    folioAptoMedico: string | null
    vencimientoAptoMedico: string | null
    folioLicencia: string | null
    vencimientoLicencia: string | null
    createdAt: Date
    updatedAt: Date
    _count: OperadorCountAggregateOutputType | null
    _avg: OperadorAvgAggregateOutputType | null
    _sum: OperadorSumAggregateOutputType | null
    _min: OperadorMinAggregateOutputType | null
    _max: OperadorMaxAggregateOutputType | null
  }

  type GetOperadorGroupByPayload<T extends OperadorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OperadorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OperadorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OperadorGroupByOutputType[P]>
            : GetScalarType<T[P], OperadorGroupByOutputType[P]>
        }
      >
    >


  export type OperadorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellidoPaterno?: boolean
    apellidoMaterno?: boolean
    rfc?: boolean
    curp?: boolean
    nss?: boolean
    infonavit?: boolean
    fechaIngreso?: boolean
    salarioDiario?: boolean
    tipoContrato?: boolean
    rol?: boolean
    estatus?: boolean
    folioAptoMedico?: boolean
    vencimientoAptoMedico?: boolean
    folioLicencia?: boolean
    vencimientoLicencia?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["operador"]>

  export type OperadorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    apellidoPaterno?: boolean
    apellidoMaterno?: boolean
    rfc?: boolean
    curp?: boolean
    nss?: boolean
    infonavit?: boolean
    fechaIngreso?: boolean
    salarioDiario?: boolean
    tipoContrato?: boolean
    rol?: boolean
    estatus?: boolean
    folioAptoMedico?: boolean
    vencimientoAptoMedico?: boolean
    folioLicencia?: boolean
    vencimientoLicencia?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["operador"]>

  export type OperadorSelectScalar = {
    id?: boolean
    nombre?: boolean
    apellidoPaterno?: boolean
    apellidoMaterno?: boolean
    rfc?: boolean
    curp?: boolean
    nss?: boolean
    infonavit?: boolean
    fechaIngreso?: boolean
    salarioDiario?: boolean
    tipoContrato?: boolean
    rol?: boolean
    estatus?: boolean
    folioAptoMedico?: boolean
    vencimientoAptoMedico?: boolean
    folioLicencia?: boolean
    vencimientoLicencia?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $OperadorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Operador"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      apellidoPaterno: string
      apellidoMaterno: string
      rfc: string
      curp: string
      nss: string
      infonavit: string | null
      fechaIngreso: string
      salarioDiario: number
      tipoContrato: string
      rol: string
      estatus: string
      folioAptoMedico: string | null
      vencimientoAptoMedico: string | null
      folioLicencia: string | null
      vencimientoLicencia: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["operador"]>
    composites: {}
  }

  type OperadorGetPayload<S extends boolean | null | undefined | OperadorDefaultArgs> = $Result.GetResult<Prisma.$OperadorPayload, S>

  type OperadorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OperadorFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OperadorCountAggregateInputType | true
    }

  export interface OperadorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Operador'], meta: { name: 'Operador' } }
    /**
     * Find zero or one Operador that matches the filter.
     * @param {OperadorFindUniqueArgs} args - Arguments to find a Operador
     * @example
     * // Get one Operador
     * const operador = await prisma.operador.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OperadorFindUniqueArgs>(args: SelectSubset<T, OperadorFindUniqueArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Operador that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OperadorFindUniqueOrThrowArgs} args - Arguments to find a Operador
     * @example
     * // Get one Operador
     * const operador = await prisma.operador.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OperadorFindUniqueOrThrowArgs>(args: SelectSubset<T, OperadorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Operador that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorFindFirstArgs} args - Arguments to find a Operador
     * @example
     * // Get one Operador
     * const operador = await prisma.operador.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OperadorFindFirstArgs>(args?: SelectSubset<T, OperadorFindFirstArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Operador that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorFindFirstOrThrowArgs} args - Arguments to find a Operador
     * @example
     * // Get one Operador
     * const operador = await prisma.operador.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OperadorFindFirstOrThrowArgs>(args?: SelectSubset<T, OperadorFindFirstOrThrowArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Operadors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Operadors
     * const operadors = await prisma.operador.findMany()
     * 
     * // Get first 10 Operadors
     * const operadors = await prisma.operador.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const operadorWithIdOnly = await prisma.operador.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OperadorFindManyArgs>(args?: SelectSubset<T, OperadorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Operador.
     * @param {OperadorCreateArgs} args - Arguments to create a Operador.
     * @example
     * // Create one Operador
     * const Operador = await prisma.operador.create({
     *   data: {
     *     // ... data to create a Operador
     *   }
     * })
     * 
     */
    create<T extends OperadorCreateArgs>(args: SelectSubset<T, OperadorCreateArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Operadors.
     * @param {OperadorCreateManyArgs} args - Arguments to create many Operadors.
     * @example
     * // Create many Operadors
     * const operador = await prisma.operador.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OperadorCreateManyArgs>(args?: SelectSubset<T, OperadorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Operadors and returns the data saved in the database.
     * @param {OperadorCreateManyAndReturnArgs} args - Arguments to create many Operadors.
     * @example
     * // Create many Operadors
     * const operador = await prisma.operador.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Operadors and only return the `id`
     * const operadorWithIdOnly = await prisma.operador.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OperadorCreateManyAndReturnArgs>(args?: SelectSubset<T, OperadorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Operador.
     * @param {OperadorDeleteArgs} args - Arguments to delete one Operador.
     * @example
     * // Delete one Operador
     * const Operador = await prisma.operador.delete({
     *   where: {
     *     // ... filter to delete one Operador
     *   }
     * })
     * 
     */
    delete<T extends OperadorDeleteArgs>(args: SelectSubset<T, OperadorDeleteArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Operador.
     * @param {OperadorUpdateArgs} args - Arguments to update one Operador.
     * @example
     * // Update one Operador
     * const operador = await prisma.operador.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OperadorUpdateArgs>(args: SelectSubset<T, OperadorUpdateArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Operadors.
     * @param {OperadorDeleteManyArgs} args - Arguments to filter Operadors to delete.
     * @example
     * // Delete a few Operadors
     * const { count } = await prisma.operador.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OperadorDeleteManyArgs>(args?: SelectSubset<T, OperadorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Operadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Operadors
     * const operador = await prisma.operador.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OperadorUpdateManyArgs>(args: SelectSubset<T, OperadorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Operador.
     * @param {OperadorUpsertArgs} args - Arguments to update or create a Operador.
     * @example
     * // Update or create a Operador
     * const operador = await prisma.operador.upsert({
     *   create: {
     *     // ... data to create a Operador
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Operador we want to update
     *   }
     * })
     */
    upsert<T extends OperadorUpsertArgs>(args: SelectSubset<T, OperadorUpsertArgs<ExtArgs>>): Prisma__OperadorClient<$Result.GetResult<Prisma.$OperadorPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Operadors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorCountArgs} args - Arguments to filter Operadors to count.
     * @example
     * // Count the number of Operadors
     * const count = await prisma.operador.count({
     *   where: {
     *     // ... the filter for the Operadors we want to count
     *   }
     * })
    **/
    count<T extends OperadorCountArgs>(
      args?: Subset<T, OperadorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OperadorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Operador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OperadorAggregateArgs>(args: Subset<T, OperadorAggregateArgs>): Prisma.PrismaPromise<GetOperadorAggregateType<T>>

    /**
     * Group by Operador.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OperadorGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OperadorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OperadorGroupByArgs['orderBy'] }
        : { orderBy?: OperadorGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OperadorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOperadorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Operador model
   */
  readonly fields: OperadorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Operador.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OperadorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Operador model
   */ 
  interface OperadorFieldRefs {
    readonly id: FieldRef<"Operador", 'String'>
    readonly nombre: FieldRef<"Operador", 'String'>
    readonly apellidoPaterno: FieldRef<"Operador", 'String'>
    readonly apellidoMaterno: FieldRef<"Operador", 'String'>
    readonly rfc: FieldRef<"Operador", 'String'>
    readonly curp: FieldRef<"Operador", 'String'>
    readonly nss: FieldRef<"Operador", 'String'>
    readonly infonavit: FieldRef<"Operador", 'String'>
    readonly fechaIngreso: FieldRef<"Operador", 'String'>
    readonly salarioDiario: FieldRef<"Operador", 'Float'>
    readonly tipoContrato: FieldRef<"Operador", 'String'>
    readonly rol: FieldRef<"Operador", 'String'>
    readonly estatus: FieldRef<"Operador", 'String'>
    readonly folioAptoMedico: FieldRef<"Operador", 'String'>
    readonly vencimientoAptoMedico: FieldRef<"Operador", 'String'>
    readonly folioLicencia: FieldRef<"Operador", 'String'>
    readonly vencimientoLicencia: FieldRef<"Operador", 'String'>
    readonly createdAt: FieldRef<"Operador", 'DateTime'>
    readonly updatedAt: FieldRef<"Operador", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Operador findUnique
   */
  export type OperadorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter, which Operador to fetch.
     */
    where: OperadorWhereUniqueInput
  }

  /**
   * Operador findUniqueOrThrow
   */
  export type OperadorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter, which Operador to fetch.
     */
    where: OperadorWhereUniqueInput
  }

  /**
   * Operador findFirst
   */
  export type OperadorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter, which Operador to fetch.
     */
    where?: OperadorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operadors to fetch.
     */
    orderBy?: OperadorOrderByWithRelationInput | OperadorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Operadors.
     */
    cursor?: OperadorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operadors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operadors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Operadors.
     */
    distinct?: OperadorScalarFieldEnum | OperadorScalarFieldEnum[]
  }

  /**
   * Operador findFirstOrThrow
   */
  export type OperadorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter, which Operador to fetch.
     */
    where?: OperadorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operadors to fetch.
     */
    orderBy?: OperadorOrderByWithRelationInput | OperadorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Operadors.
     */
    cursor?: OperadorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operadors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operadors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Operadors.
     */
    distinct?: OperadorScalarFieldEnum | OperadorScalarFieldEnum[]
  }

  /**
   * Operador findMany
   */
  export type OperadorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter, which Operadors to fetch.
     */
    where?: OperadorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Operadors to fetch.
     */
    orderBy?: OperadorOrderByWithRelationInput | OperadorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Operadors.
     */
    cursor?: OperadorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Operadors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Operadors.
     */
    skip?: number
    distinct?: OperadorScalarFieldEnum | OperadorScalarFieldEnum[]
  }

  /**
   * Operador create
   */
  export type OperadorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * The data needed to create a Operador.
     */
    data: XOR<OperadorCreateInput, OperadorUncheckedCreateInput>
  }

  /**
   * Operador createMany
   */
  export type OperadorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Operadors.
     */
    data: OperadorCreateManyInput | OperadorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Operador createManyAndReturn
   */
  export type OperadorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Operadors.
     */
    data: OperadorCreateManyInput | OperadorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Operador update
   */
  export type OperadorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * The data needed to update a Operador.
     */
    data: XOR<OperadorUpdateInput, OperadorUncheckedUpdateInput>
    /**
     * Choose, which Operador to update.
     */
    where: OperadorWhereUniqueInput
  }

  /**
   * Operador updateMany
   */
  export type OperadorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Operadors.
     */
    data: XOR<OperadorUpdateManyMutationInput, OperadorUncheckedUpdateManyInput>
    /**
     * Filter which Operadors to update
     */
    where?: OperadorWhereInput
  }

  /**
   * Operador upsert
   */
  export type OperadorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * The filter to search for the Operador to update in case it exists.
     */
    where: OperadorWhereUniqueInput
    /**
     * In case the Operador found by the `where` argument doesn't exist, create a new Operador with this data.
     */
    create: XOR<OperadorCreateInput, OperadorUncheckedCreateInput>
    /**
     * In case the Operador was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OperadorUpdateInput, OperadorUncheckedUpdateInput>
  }

  /**
   * Operador delete
   */
  export type OperadorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
    /**
     * Filter which Operador to delete.
     */
    where: OperadorWhereUniqueInput
  }

  /**
   * Operador deleteMany
   */
  export type OperadorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Operadors to delete
     */
    where?: OperadorWhereInput
  }

  /**
   * Operador without action
   */
  export type OperadorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Operador
     */
    select?: OperadorSelect<ExtArgs> | null
  }


  /**
   * Model Cliente
   */

  export type AggregateCliente = {
    _count: ClienteCountAggregateOutputType | null
    _min: ClienteMinAggregateOutputType | null
    _max: ClienteMaxAggregateOutputType | null
  }

  export type ClienteMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    rfc: string | null
    direccionFiscal: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ClienteMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    rfc: string | null
    direccionFiscal: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ClienteCountAggregateOutputType = {
    id: number
    nombre: number
    rfc: number
    direccionFiscal: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ClienteMinAggregateInputType = {
    id?: true
    nombre?: true
    rfc?: true
    direccionFiscal?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ClienteMaxAggregateInputType = {
    id?: true
    nombre?: true
    rfc?: true
    direccionFiscal?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ClienteCountAggregateInputType = {
    id?: true
    nombre?: true
    rfc?: true
    direccionFiscal?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ClienteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cliente to aggregate.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Clientes
    **/
    _count?: true | ClienteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ClienteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ClienteMaxAggregateInputType
  }

  export type GetClienteAggregateType<T extends ClienteAggregateArgs> = {
        [P in keyof T & keyof AggregateCliente]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCliente[P]>
      : GetScalarType<T[P], AggregateCliente[P]>
  }




  export type ClienteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClienteWhereInput
    orderBy?: ClienteOrderByWithAggregationInput | ClienteOrderByWithAggregationInput[]
    by: ClienteScalarFieldEnum[] | ClienteScalarFieldEnum
    having?: ClienteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ClienteCountAggregateInputType | true
    _min?: ClienteMinAggregateInputType
    _max?: ClienteMaxAggregateInputType
  }

  export type ClienteGroupByOutputType = {
    id: string
    nombre: string
    rfc: string | null
    direccionFiscal: string | null
    createdAt: Date
    updatedAt: Date
    _count: ClienteCountAggregateOutputType | null
    _min: ClienteMinAggregateOutputType | null
    _max: ClienteMaxAggregateOutputType | null
  }

  type GetClienteGroupByPayload<T extends ClienteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ClienteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ClienteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ClienteGroupByOutputType[P]>
            : GetScalarType<T[P], ClienteGroupByOutputType[P]>
        }
      >
    >


  export type ClienteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    rfc?: boolean
    direccionFiscal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    viajes?: boolean | Cliente$viajesArgs<ExtArgs>
    _count?: boolean | ClienteCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cliente"]>

  export type ClienteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    rfc?: boolean
    direccionFiscal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["cliente"]>

  export type ClienteSelectScalar = {
    id?: boolean
    nombre?: boolean
    rfc?: boolean
    direccionFiscal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ClienteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viajes?: boolean | Cliente$viajesArgs<ExtArgs>
    _count?: boolean | ClienteCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ClienteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ClientePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cliente"
    objects: {
      viajes: Prisma.$ViajePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      rfc: string | null
      direccionFiscal: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["cliente"]>
    composites: {}
  }

  type ClienteGetPayload<S extends boolean | null | undefined | ClienteDefaultArgs> = $Result.GetResult<Prisma.$ClientePayload, S>

  type ClienteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ClienteFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ClienteCountAggregateInputType | true
    }

  export interface ClienteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cliente'], meta: { name: 'Cliente' } }
    /**
     * Find zero or one Cliente that matches the filter.
     * @param {ClienteFindUniqueArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ClienteFindUniqueArgs>(args: SelectSubset<T, ClienteFindUniqueArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Cliente that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ClienteFindUniqueOrThrowArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ClienteFindUniqueOrThrowArgs>(args: SelectSubset<T, ClienteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Cliente that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindFirstArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ClienteFindFirstArgs>(args?: SelectSubset<T, ClienteFindFirstArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Cliente that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindFirstOrThrowArgs} args - Arguments to find a Cliente
     * @example
     * // Get one Cliente
     * const cliente = await prisma.cliente.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ClienteFindFirstOrThrowArgs>(args?: SelectSubset<T, ClienteFindFirstOrThrowArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Clientes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Clientes
     * const clientes = await prisma.cliente.findMany()
     * 
     * // Get first 10 Clientes
     * const clientes = await prisma.cliente.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const clienteWithIdOnly = await prisma.cliente.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ClienteFindManyArgs>(args?: SelectSubset<T, ClienteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Cliente.
     * @param {ClienteCreateArgs} args - Arguments to create a Cliente.
     * @example
     * // Create one Cliente
     * const Cliente = await prisma.cliente.create({
     *   data: {
     *     // ... data to create a Cliente
     *   }
     * })
     * 
     */
    create<T extends ClienteCreateArgs>(args: SelectSubset<T, ClienteCreateArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Clientes.
     * @param {ClienteCreateManyArgs} args - Arguments to create many Clientes.
     * @example
     * // Create many Clientes
     * const cliente = await prisma.cliente.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ClienteCreateManyArgs>(args?: SelectSubset<T, ClienteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Clientes and returns the data saved in the database.
     * @param {ClienteCreateManyAndReturnArgs} args - Arguments to create many Clientes.
     * @example
     * // Create many Clientes
     * const cliente = await prisma.cliente.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Clientes and only return the `id`
     * const clienteWithIdOnly = await prisma.cliente.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ClienteCreateManyAndReturnArgs>(args?: SelectSubset<T, ClienteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Cliente.
     * @param {ClienteDeleteArgs} args - Arguments to delete one Cliente.
     * @example
     * // Delete one Cliente
     * const Cliente = await prisma.cliente.delete({
     *   where: {
     *     // ... filter to delete one Cliente
     *   }
     * })
     * 
     */
    delete<T extends ClienteDeleteArgs>(args: SelectSubset<T, ClienteDeleteArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Cliente.
     * @param {ClienteUpdateArgs} args - Arguments to update one Cliente.
     * @example
     * // Update one Cliente
     * const cliente = await prisma.cliente.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ClienteUpdateArgs>(args: SelectSubset<T, ClienteUpdateArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Clientes.
     * @param {ClienteDeleteManyArgs} args - Arguments to filter Clientes to delete.
     * @example
     * // Delete a few Clientes
     * const { count } = await prisma.cliente.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ClienteDeleteManyArgs>(args?: SelectSubset<T, ClienteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Clientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Clientes
     * const cliente = await prisma.cliente.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ClienteUpdateManyArgs>(args: SelectSubset<T, ClienteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Cliente.
     * @param {ClienteUpsertArgs} args - Arguments to update or create a Cliente.
     * @example
     * // Update or create a Cliente
     * const cliente = await prisma.cliente.upsert({
     *   create: {
     *     // ... data to create a Cliente
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cliente we want to update
     *   }
     * })
     */
    upsert<T extends ClienteUpsertArgs>(args: SelectSubset<T, ClienteUpsertArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Clientes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteCountArgs} args - Arguments to filter Clientes to count.
     * @example
     * // Count the number of Clientes
     * const count = await prisma.cliente.count({
     *   where: {
     *     // ... the filter for the Clientes we want to count
     *   }
     * })
    **/
    count<T extends ClienteCountArgs>(
      args?: Subset<T, ClienteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ClienteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ClienteAggregateArgs>(args: Subset<T, ClienteAggregateArgs>): Prisma.PrismaPromise<GetClienteAggregateType<T>>

    /**
     * Group by Cliente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClienteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ClienteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ClienteGroupByArgs['orderBy'] }
        : { orderBy?: ClienteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ClienteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClienteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cliente model
   */
  readonly fields: ClienteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cliente.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ClienteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viajes<T extends Cliente$viajesArgs<ExtArgs> = {}>(args?: Subset<T, Cliente$viajesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Cliente model
   */ 
  interface ClienteFieldRefs {
    readonly id: FieldRef<"Cliente", 'String'>
    readonly nombre: FieldRef<"Cliente", 'String'>
    readonly rfc: FieldRef<"Cliente", 'String'>
    readonly direccionFiscal: FieldRef<"Cliente", 'String'>
    readonly createdAt: FieldRef<"Cliente", 'DateTime'>
    readonly updatedAt: FieldRef<"Cliente", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Cliente findUnique
   */
  export type ClienteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente findUniqueOrThrow
   */
  export type ClienteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente findFirst
   */
  export type ClienteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clientes.
     */
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente findFirstOrThrow
   */
  export type ClienteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Cliente to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Clientes.
     */
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente findMany
   */
  export type ClienteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter, which Clientes to fetch.
     */
    where?: ClienteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Clientes to fetch.
     */
    orderBy?: ClienteOrderByWithRelationInput | ClienteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Clientes.
     */
    cursor?: ClienteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Clientes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Clientes.
     */
    skip?: number
    distinct?: ClienteScalarFieldEnum | ClienteScalarFieldEnum[]
  }

  /**
   * Cliente create
   */
  export type ClienteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The data needed to create a Cliente.
     */
    data: XOR<ClienteCreateInput, ClienteUncheckedCreateInput>
  }

  /**
   * Cliente createMany
   */
  export type ClienteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Clientes.
     */
    data: ClienteCreateManyInput | ClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cliente createManyAndReturn
   */
  export type ClienteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Clientes.
     */
    data: ClienteCreateManyInput | ClienteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cliente update
   */
  export type ClienteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The data needed to update a Cliente.
     */
    data: XOR<ClienteUpdateInput, ClienteUncheckedUpdateInput>
    /**
     * Choose, which Cliente to update.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente updateMany
   */
  export type ClienteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Clientes.
     */
    data: XOR<ClienteUpdateManyMutationInput, ClienteUncheckedUpdateManyInput>
    /**
     * Filter which Clientes to update
     */
    where?: ClienteWhereInput
  }

  /**
   * Cliente upsert
   */
  export type ClienteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * The filter to search for the Cliente to update in case it exists.
     */
    where: ClienteWhereUniqueInput
    /**
     * In case the Cliente found by the `where` argument doesn't exist, create a new Cliente with this data.
     */
    create: XOR<ClienteCreateInput, ClienteUncheckedCreateInput>
    /**
     * In case the Cliente was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ClienteUpdateInput, ClienteUncheckedUpdateInput>
  }

  /**
   * Cliente delete
   */
  export type ClienteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    /**
     * Filter which Cliente to delete.
     */
    where: ClienteWhereUniqueInput
  }

  /**
   * Cliente deleteMany
   */
  export type ClienteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Clientes to delete
     */
    where?: ClienteWhereInput
  }

  /**
   * Cliente.viajes
   */
  export type Cliente$viajesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    where?: ViajeWhereInput
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    cursor?: ViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ViajeScalarFieldEnum | ViajeScalarFieldEnum[]
  }

  /**
   * Cliente without action
   */
  export type ClienteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
  }


  /**
   * Model Viaje
   */

  export type AggregateViaje = {
    _count: ViajeCountAggregateOutputType | null
    _avg: ViajeAvgAggregateOutputType | null
    _sum: ViajeSumAggregateOutputType | null
    _min: ViajeMinAggregateOutputType | null
    _max: ViajeMaxAggregateOutputType | null
  }

  export type ViajeAvgAggregateOutputType = {
    costoServicio: number | null
  }

  export type ViajeSumAggregateOutputType = {
    costoServicio: number | null
  }

  export type ViajeMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    unidad: string | null
    operador: string | null
    servicio: string | null
    ruta: string | null
    nota: string | null
    estatus: string | null
    createdAt: Date | null
    updatedAt: Date | null
    etaCarga: string | null
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    referencia: string | null
    observaciones: string | null
    cliente: string | null
    clienteId: string | null
    costoServicio: number | null
    cobranzaTerminada: boolean | null
    creadorId: string | null
  }

  export type ViajeMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    unidad: string | null
    operador: string | null
    servicio: string | null
    ruta: string | null
    nota: string | null
    estatus: string | null
    createdAt: Date | null
    updatedAt: Date | null
    etaCarga: string | null
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    referencia: string | null
    observaciones: string | null
    cliente: string | null
    clienteId: string | null
    costoServicio: number | null
    cobranzaTerminada: boolean | null
    creadorId: string | null
  }

  export type ViajeCountAggregateOutputType = {
    id: number
    nombre: number
    unidad: number
    operador: number
    servicio: number
    ruta: number
    nota: number
    estatus: number
    createdAt: number
    updatedAt: number
    etaCarga: number
    llegadaCarga: number
    ingresoCarga: number
    horaCarga: number
    salidaCarga: number
    etaDescarga: number
    llegadaDescarga: number
    ingresoDescarga: number
    horaDescarga: number
    salidaDescarga: number
    referencia: number
    observaciones: number
    cliente: number
    clienteId: number
    costoServicio: number
    cobranzaTerminada: number
    creadorId: number
    _all: number
  }


  export type ViajeAvgAggregateInputType = {
    costoServicio?: true
  }

  export type ViajeSumAggregateInputType = {
    costoServicio?: true
  }

  export type ViajeMinAggregateInputType = {
    id?: true
    nombre?: true
    unidad?: true
    operador?: true
    servicio?: true
    ruta?: true
    nota?: true
    estatus?: true
    createdAt?: true
    updatedAt?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    referencia?: true
    observaciones?: true
    cliente?: true
    clienteId?: true
    costoServicio?: true
    cobranzaTerminada?: true
    creadorId?: true
  }

  export type ViajeMaxAggregateInputType = {
    id?: true
    nombre?: true
    unidad?: true
    operador?: true
    servicio?: true
    ruta?: true
    nota?: true
    estatus?: true
    createdAt?: true
    updatedAt?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    referencia?: true
    observaciones?: true
    cliente?: true
    clienteId?: true
    costoServicio?: true
    cobranzaTerminada?: true
    creadorId?: true
  }

  export type ViajeCountAggregateInputType = {
    id?: true
    nombre?: true
    unidad?: true
    operador?: true
    servicio?: true
    ruta?: true
    nota?: true
    estatus?: true
    createdAt?: true
    updatedAt?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    referencia?: true
    observaciones?: true
    cliente?: true
    clienteId?: true
    costoServicio?: true
    cobranzaTerminada?: true
    creadorId?: true
    _all?: true
  }

  export type ViajeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Viaje to aggregate.
     */
    where?: ViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Viajes to fetch.
     */
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Viajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Viajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Viajes
    **/
    _count?: true | ViajeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ViajeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ViajeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ViajeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ViajeMaxAggregateInputType
  }

  export type GetViajeAggregateType<T extends ViajeAggregateArgs> = {
        [P in keyof T & keyof AggregateViaje]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateViaje[P]>
      : GetScalarType<T[P], AggregateViaje[P]>
  }




  export type ViajeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ViajeWhereInput
    orderBy?: ViajeOrderByWithAggregationInput | ViajeOrderByWithAggregationInput[]
    by: ViajeScalarFieldEnum[] | ViajeScalarFieldEnum
    having?: ViajeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ViajeCountAggregateInputType | true
    _avg?: ViajeAvgAggregateInputType
    _sum?: ViajeSumAggregateInputType
    _min?: ViajeMinAggregateInputType
    _max?: ViajeMaxAggregateInputType
  }

  export type ViajeGroupByOutputType = {
    id: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota: string | null
    estatus: string
    createdAt: Date
    updatedAt: Date
    etaCarga: string
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    referencia: string | null
    observaciones: string | null
    cliente: string | null
    clienteId: string | null
    costoServicio: number
    cobranzaTerminada: boolean
    creadorId: string
    _count: ViajeCountAggregateOutputType | null
    _avg: ViajeAvgAggregateOutputType | null
    _sum: ViajeSumAggregateOutputType | null
    _min: ViajeMinAggregateOutputType | null
    _max: ViajeMaxAggregateOutputType | null
  }

  type GetViajeGroupByPayload<T extends ViajeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ViajeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ViajeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ViajeGroupByOutputType[P]>
            : GetScalarType<T[P], ViajeGroupByOutputType[P]>
        }
      >
    >


  export type ViajeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    unidad?: boolean
    operador?: boolean
    servicio?: boolean
    ruta?: boolean
    nota?: boolean
    estatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    referencia?: boolean
    observaciones?: boolean
    cliente?: boolean
    clienteId?: boolean
    costoServicio?: boolean
    cobranzaTerminada?: boolean
    creadorId?: boolean
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    clienteRel?: boolean | Viaje$clienteRelArgs<ExtArgs>
    seguimientos?: boolean | Viaje$seguimientosArgs<ExtArgs>
    comentarios?: boolean | Viaje$comentariosArgs<ExtArgs>
    archivos?: boolean | Viaje$archivosArgs<ExtArgs>
    gastosViaje?: boolean | Viaje$gastosViajeArgs<ExtArgs>
    facturaDatos?: boolean | Viaje$facturaDatosArgs<ExtArgs>
    cobranzaPago?: boolean | Viaje$cobranzaPagoArgs<ExtArgs>
    _count?: boolean | ViajeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["viaje"]>

  export type ViajeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    unidad?: boolean
    operador?: boolean
    servicio?: boolean
    ruta?: boolean
    nota?: boolean
    estatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    referencia?: boolean
    observaciones?: boolean
    cliente?: boolean
    clienteId?: boolean
    costoServicio?: boolean
    cobranzaTerminada?: boolean
    creadorId?: boolean
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    clienteRel?: boolean | Viaje$clienteRelArgs<ExtArgs>
  }, ExtArgs["result"]["viaje"]>

  export type ViajeSelectScalar = {
    id?: boolean
    nombre?: boolean
    unidad?: boolean
    operador?: boolean
    servicio?: boolean
    ruta?: boolean
    nota?: boolean
    estatus?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    referencia?: boolean
    observaciones?: boolean
    cliente?: boolean
    clienteId?: boolean
    costoServicio?: boolean
    cobranzaTerminada?: boolean
    creadorId?: boolean
  }

  export type ViajeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    clienteRel?: boolean | Viaje$clienteRelArgs<ExtArgs>
    seguimientos?: boolean | Viaje$seguimientosArgs<ExtArgs>
    comentarios?: boolean | Viaje$comentariosArgs<ExtArgs>
    archivos?: boolean | Viaje$archivosArgs<ExtArgs>
    gastosViaje?: boolean | Viaje$gastosViajeArgs<ExtArgs>
    facturaDatos?: boolean | Viaje$facturaDatosArgs<ExtArgs>
    cobranzaPago?: boolean | Viaje$cobranzaPagoArgs<ExtArgs>
    _count?: boolean | ViajeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ViajeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    creador?: boolean | UsuarioDefaultArgs<ExtArgs>
    clienteRel?: boolean | Viaje$clienteRelArgs<ExtArgs>
  }

  export type $ViajePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Viaje"
    objects: {
      creador: Prisma.$UsuarioPayload<ExtArgs>
      clienteRel: Prisma.$ClientePayload<ExtArgs> | null
      seguimientos: Prisma.$RecoleccionSeguimientoPayload<ExtArgs>[]
      comentarios: Prisma.$ComentarioViajePayload<ExtArgs>[]
      archivos: Prisma.$ArchivoViajePayload<ExtArgs>[]
      gastosViaje: Prisma.$GastoViajePayload<ExtArgs>[]
      facturaDatos: Prisma.$FacturaDatosPayload<ExtArgs> | null
      cobranzaPago: Prisma.$CobranzaPagoPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      unidad: string
      operador: string
      servicio: string
      ruta: string
      nota: string | null
      estatus: string
      createdAt: Date
      updatedAt: Date
      etaCarga: string
      llegadaCarga: string | null
      ingresoCarga: string | null
      horaCarga: string | null
      salidaCarga: string | null
      etaDescarga: string | null
      llegadaDescarga: string | null
      ingresoDescarga: string | null
      horaDescarga: string | null
      salidaDescarga: string | null
      referencia: string | null
      observaciones: string | null
      cliente: string | null
      clienteId: string | null
      costoServicio: number
      cobranzaTerminada: boolean
      creadorId: string
    }, ExtArgs["result"]["viaje"]>
    composites: {}
  }

  type ViajeGetPayload<S extends boolean | null | undefined | ViajeDefaultArgs> = $Result.GetResult<Prisma.$ViajePayload, S>

  type ViajeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ViajeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ViajeCountAggregateInputType | true
    }

  export interface ViajeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Viaje'], meta: { name: 'Viaje' } }
    /**
     * Find zero or one Viaje that matches the filter.
     * @param {ViajeFindUniqueArgs} args - Arguments to find a Viaje
     * @example
     * // Get one Viaje
     * const viaje = await prisma.viaje.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ViajeFindUniqueArgs>(args: SelectSubset<T, ViajeFindUniqueArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Viaje that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ViajeFindUniqueOrThrowArgs} args - Arguments to find a Viaje
     * @example
     * // Get one Viaje
     * const viaje = await prisma.viaje.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ViajeFindUniqueOrThrowArgs>(args: SelectSubset<T, ViajeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Viaje that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeFindFirstArgs} args - Arguments to find a Viaje
     * @example
     * // Get one Viaje
     * const viaje = await prisma.viaje.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ViajeFindFirstArgs>(args?: SelectSubset<T, ViajeFindFirstArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Viaje that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeFindFirstOrThrowArgs} args - Arguments to find a Viaje
     * @example
     * // Get one Viaje
     * const viaje = await prisma.viaje.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ViajeFindFirstOrThrowArgs>(args?: SelectSubset<T, ViajeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Viajes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Viajes
     * const viajes = await prisma.viaje.findMany()
     * 
     * // Get first 10 Viajes
     * const viajes = await prisma.viaje.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const viajeWithIdOnly = await prisma.viaje.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ViajeFindManyArgs>(args?: SelectSubset<T, ViajeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Viaje.
     * @param {ViajeCreateArgs} args - Arguments to create a Viaje.
     * @example
     * // Create one Viaje
     * const Viaje = await prisma.viaje.create({
     *   data: {
     *     // ... data to create a Viaje
     *   }
     * })
     * 
     */
    create<T extends ViajeCreateArgs>(args: SelectSubset<T, ViajeCreateArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Viajes.
     * @param {ViajeCreateManyArgs} args - Arguments to create many Viajes.
     * @example
     * // Create many Viajes
     * const viaje = await prisma.viaje.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ViajeCreateManyArgs>(args?: SelectSubset<T, ViajeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Viajes and returns the data saved in the database.
     * @param {ViajeCreateManyAndReturnArgs} args - Arguments to create many Viajes.
     * @example
     * // Create many Viajes
     * const viaje = await prisma.viaje.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Viajes and only return the `id`
     * const viajeWithIdOnly = await prisma.viaje.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ViajeCreateManyAndReturnArgs>(args?: SelectSubset<T, ViajeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Viaje.
     * @param {ViajeDeleteArgs} args - Arguments to delete one Viaje.
     * @example
     * // Delete one Viaje
     * const Viaje = await prisma.viaje.delete({
     *   where: {
     *     // ... filter to delete one Viaje
     *   }
     * })
     * 
     */
    delete<T extends ViajeDeleteArgs>(args: SelectSubset<T, ViajeDeleteArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Viaje.
     * @param {ViajeUpdateArgs} args - Arguments to update one Viaje.
     * @example
     * // Update one Viaje
     * const viaje = await prisma.viaje.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ViajeUpdateArgs>(args: SelectSubset<T, ViajeUpdateArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Viajes.
     * @param {ViajeDeleteManyArgs} args - Arguments to filter Viajes to delete.
     * @example
     * // Delete a few Viajes
     * const { count } = await prisma.viaje.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ViajeDeleteManyArgs>(args?: SelectSubset<T, ViajeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Viajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Viajes
     * const viaje = await prisma.viaje.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ViajeUpdateManyArgs>(args: SelectSubset<T, ViajeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Viaje.
     * @param {ViajeUpsertArgs} args - Arguments to update or create a Viaje.
     * @example
     * // Update or create a Viaje
     * const viaje = await prisma.viaje.upsert({
     *   create: {
     *     // ... data to create a Viaje
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Viaje we want to update
     *   }
     * })
     */
    upsert<T extends ViajeUpsertArgs>(args: SelectSubset<T, ViajeUpsertArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Viajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeCountArgs} args - Arguments to filter Viajes to count.
     * @example
     * // Count the number of Viajes
     * const count = await prisma.viaje.count({
     *   where: {
     *     // ... the filter for the Viajes we want to count
     *   }
     * })
    **/
    count<T extends ViajeCountArgs>(
      args?: Subset<T, ViajeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ViajeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Viaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ViajeAggregateArgs>(args: Subset<T, ViajeAggregateArgs>): Prisma.PrismaPromise<GetViajeAggregateType<T>>

    /**
     * Group by Viaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ViajeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ViajeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ViajeGroupByArgs['orderBy'] }
        : { orderBy?: ViajeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ViajeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetViajeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Viaje model
   */
  readonly fields: ViajeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Viaje.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ViajeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    creador<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    clienteRel<T extends Viaje$clienteRelArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$clienteRelArgs<ExtArgs>>): Prisma__ClienteClient<$Result.GetResult<Prisma.$ClientePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    seguimientos<T extends Viaje$seguimientosArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$seguimientosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findMany"> | Null>
    comentarios<T extends Viaje$comentariosArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$comentariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findMany"> | Null>
    archivos<T extends Viaje$archivosArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$archivosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findMany"> | Null>
    gastosViaje<T extends Viaje$gastosViajeArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$gastosViajeArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findMany"> | Null>
    facturaDatos<T extends Viaje$facturaDatosArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$facturaDatosArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    cobranzaPago<T extends Viaje$cobranzaPagoArgs<ExtArgs> = {}>(args?: Subset<T, Viaje$cobranzaPagoArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Viaje model
   */ 
  interface ViajeFieldRefs {
    readonly id: FieldRef<"Viaje", 'String'>
    readonly nombre: FieldRef<"Viaje", 'String'>
    readonly unidad: FieldRef<"Viaje", 'String'>
    readonly operador: FieldRef<"Viaje", 'String'>
    readonly servicio: FieldRef<"Viaje", 'String'>
    readonly ruta: FieldRef<"Viaje", 'String'>
    readonly nota: FieldRef<"Viaje", 'String'>
    readonly estatus: FieldRef<"Viaje", 'String'>
    readonly createdAt: FieldRef<"Viaje", 'DateTime'>
    readonly updatedAt: FieldRef<"Viaje", 'DateTime'>
    readonly etaCarga: FieldRef<"Viaje", 'String'>
    readonly llegadaCarga: FieldRef<"Viaje", 'String'>
    readonly ingresoCarga: FieldRef<"Viaje", 'String'>
    readonly horaCarga: FieldRef<"Viaje", 'String'>
    readonly salidaCarga: FieldRef<"Viaje", 'String'>
    readonly etaDescarga: FieldRef<"Viaje", 'String'>
    readonly llegadaDescarga: FieldRef<"Viaje", 'String'>
    readonly ingresoDescarga: FieldRef<"Viaje", 'String'>
    readonly horaDescarga: FieldRef<"Viaje", 'String'>
    readonly salidaDescarga: FieldRef<"Viaje", 'String'>
    readonly referencia: FieldRef<"Viaje", 'String'>
    readonly observaciones: FieldRef<"Viaje", 'String'>
    readonly cliente: FieldRef<"Viaje", 'String'>
    readonly clienteId: FieldRef<"Viaje", 'String'>
    readonly costoServicio: FieldRef<"Viaje", 'Float'>
    readonly cobranzaTerminada: FieldRef<"Viaje", 'Boolean'>
    readonly creadorId: FieldRef<"Viaje", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Viaje findUnique
   */
  export type ViajeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter, which Viaje to fetch.
     */
    where: ViajeWhereUniqueInput
  }

  /**
   * Viaje findUniqueOrThrow
   */
  export type ViajeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter, which Viaje to fetch.
     */
    where: ViajeWhereUniqueInput
  }

  /**
   * Viaje findFirst
   */
  export type ViajeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter, which Viaje to fetch.
     */
    where?: ViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Viajes to fetch.
     */
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Viajes.
     */
    cursor?: ViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Viajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Viajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Viajes.
     */
    distinct?: ViajeScalarFieldEnum | ViajeScalarFieldEnum[]
  }

  /**
   * Viaje findFirstOrThrow
   */
  export type ViajeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter, which Viaje to fetch.
     */
    where?: ViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Viajes to fetch.
     */
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Viajes.
     */
    cursor?: ViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Viajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Viajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Viajes.
     */
    distinct?: ViajeScalarFieldEnum | ViajeScalarFieldEnum[]
  }

  /**
   * Viaje findMany
   */
  export type ViajeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter, which Viajes to fetch.
     */
    where?: ViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Viajes to fetch.
     */
    orderBy?: ViajeOrderByWithRelationInput | ViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Viajes.
     */
    cursor?: ViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Viajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Viajes.
     */
    skip?: number
    distinct?: ViajeScalarFieldEnum | ViajeScalarFieldEnum[]
  }

  /**
   * Viaje create
   */
  export type ViajeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * The data needed to create a Viaje.
     */
    data: XOR<ViajeCreateInput, ViajeUncheckedCreateInput>
  }

  /**
   * Viaje createMany
   */
  export type ViajeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Viajes.
     */
    data: ViajeCreateManyInput | ViajeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Viaje createManyAndReturn
   */
  export type ViajeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Viajes.
     */
    data: ViajeCreateManyInput | ViajeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Viaje update
   */
  export type ViajeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * The data needed to update a Viaje.
     */
    data: XOR<ViajeUpdateInput, ViajeUncheckedUpdateInput>
    /**
     * Choose, which Viaje to update.
     */
    where: ViajeWhereUniqueInput
  }

  /**
   * Viaje updateMany
   */
  export type ViajeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Viajes.
     */
    data: XOR<ViajeUpdateManyMutationInput, ViajeUncheckedUpdateManyInput>
    /**
     * Filter which Viajes to update
     */
    where?: ViajeWhereInput
  }

  /**
   * Viaje upsert
   */
  export type ViajeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * The filter to search for the Viaje to update in case it exists.
     */
    where: ViajeWhereUniqueInput
    /**
     * In case the Viaje found by the `where` argument doesn't exist, create a new Viaje with this data.
     */
    create: XOR<ViajeCreateInput, ViajeUncheckedCreateInput>
    /**
     * In case the Viaje was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ViajeUpdateInput, ViajeUncheckedUpdateInput>
  }

  /**
   * Viaje delete
   */
  export type ViajeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
    /**
     * Filter which Viaje to delete.
     */
    where: ViajeWhereUniqueInput
  }

  /**
   * Viaje deleteMany
   */
  export type ViajeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Viajes to delete
     */
    where?: ViajeWhereInput
  }

  /**
   * Viaje.clienteRel
   */
  export type Viaje$clienteRelArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cliente
     */
    select?: ClienteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClienteInclude<ExtArgs> | null
    where?: ClienteWhereInput
  }

  /**
   * Viaje.seguimientos
   */
  export type Viaje$seguimientosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    where?: RecoleccionSeguimientoWhereInput
    orderBy?: RecoleccionSeguimientoOrderByWithRelationInput | RecoleccionSeguimientoOrderByWithRelationInput[]
    cursor?: RecoleccionSeguimientoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RecoleccionSeguimientoScalarFieldEnum | RecoleccionSeguimientoScalarFieldEnum[]
  }

  /**
   * Viaje.comentarios
   */
  export type Viaje$comentariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    where?: ComentarioViajeWhereInput
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    cursor?: ComentarioViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ComentarioViajeScalarFieldEnum | ComentarioViajeScalarFieldEnum[]
  }

  /**
   * Viaje.archivos
   */
  export type Viaje$archivosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    where?: ArchivoViajeWhereInput
    orderBy?: ArchivoViajeOrderByWithRelationInput | ArchivoViajeOrderByWithRelationInput[]
    cursor?: ArchivoViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArchivoViajeScalarFieldEnum | ArchivoViajeScalarFieldEnum[]
  }

  /**
   * Viaje.gastosViaje
   */
  export type Viaje$gastosViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    where?: GastoViajeWhereInput
    orderBy?: GastoViajeOrderByWithRelationInput | GastoViajeOrderByWithRelationInput[]
    cursor?: GastoViajeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GastoViajeScalarFieldEnum | GastoViajeScalarFieldEnum[]
  }

  /**
   * Viaje.facturaDatos
   */
  export type Viaje$facturaDatosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    where?: FacturaDatosWhereInput
  }

  /**
   * Viaje.cobranzaPago
   */
  export type Viaje$cobranzaPagoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    where?: CobranzaPagoWhereInput
  }

  /**
   * Viaje without action
   */
  export type ViajeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Viaje
     */
    select?: ViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ViajeInclude<ExtArgs> | null
  }


  /**
   * Model RecoleccionSeguimiento
   */

  export type AggregateRecoleccionSeguimiento = {
    _count: RecoleccionSeguimientoCountAggregateOutputType | null
    _min: RecoleccionSeguimientoMinAggregateOutputType | null
    _max: RecoleccionSeguimientoMaxAggregateOutputType | null
  }

  export type RecoleccionSeguimientoMinAggregateOutputType = {
    id: string | null
    origen: string | null
    destino: string | null
    etaCarga: string | null
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    viajeId: string | null
  }

  export type RecoleccionSeguimientoMaxAggregateOutputType = {
    id: string | null
    origen: string | null
    destino: string | null
    etaCarga: string | null
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    viajeId: string | null
  }

  export type RecoleccionSeguimientoCountAggregateOutputType = {
    id: number
    origen: number
    destino: number
    etaCarga: number
    llegadaCarga: number
    ingresoCarga: number
    horaCarga: number
    salidaCarga: number
    etaDescarga: number
    llegadaDescarga: number
    ingresoDescarga: number
    horaDescarga: number
    salidaDescarga: number
    viajeId: number
    _all: number
  }


  export type RecoleccionSeguimientoMinAggregateInputType = {
    id?: true
    origen?: true
    destino?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    viajeId?: true
  }

  export type RecoleccionSeguimientoMaxAggregateInputType = {
    id?: true
    origen?: true
    destino?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    viajeId?: true
  }

  export type RecoleccionSeguimientoCountAggregateInputType = {
    id?: true
    origen?: true
    destino?: true
    etaCarga?: true
    llegadaCarga?: true
    ingresoCarga?: true
    horaCarga?: true
    salidaCarga?: true
    etaDescarga?: true
    llegadaDescarga?: true
    ingresoDescarga?: true
    horaDescarga?: true
    salidaDescarga?: true
    viajeId?: true
    _all?: true
  }

  export type RecoleccionSeguimientoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecoleccionSeguimiento to aggregate.
     */
    where?: RecoleccionSeguimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecoleccionSeguimientos to fetch.
     */
    orderBy?: RecoleccionSeguimientoOrderByWithRelationInput | RecoleccionSeguimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RecoleccionSeguimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecoleccionSeguimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecoleccionSeguimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RecoleccionSeguimientos
    **/
    _count?: true | RecoleccionSeguimientoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RecoleccionSeguimientoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RecoleccionSeguimientoMaxAggregateInputType
  }

  export type GetRecoleccionSeguimientoAggregateType<T extends RecoleccionSeguimientoAggregateArgs> = {
        [P in keyof T & keyof AggregateRecoleccionSeguimiento]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRecoleccionSeguimiento[P]>
      : GetScalarType<T[P], AggregateRecoleccionSeguimiento[P]>
  }




  export type RecoleccionSeguimientoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RecoleccionSeguimientoWhereInput
    orderBy?: RecoleccionSeguimientoOrderByWithAggregationInput | RecoleccionSeguimientoOrderByWithAggregationInput[]
    by: RecoleccionSeguimientoScalarFieldEnum[] | RecoleccionSeguimientoScalarFieldEnum
    having?: RecoleccionSeguimientoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RecoleccionSeguimientoCountAggregateInputType | true
    _min?: RecoleccionSeguimientoMinAggregateInputType
    _max?: RecoleccionSeguimientoMaxAggregateInputType
  }

  export type RecoleccionSeguimientoGroupByOutputType = {
    id: string
    origen: string
    destino: string
    etaCarga: string | null
    llegadaCarga: string | null
    ingresoCarga: string | null
    horaCarga: string | null
    salidaCarga: string | null
    etaDescarga: string | null
    llegadaDescarga: string | null
    ingresoDescarga: string | null
    horaDescarga: string | null
    salidaDescarga: string | null
    viajeId: string
    _count: RecoleccionSeguimientoCountAggregateOutputType | null
    _min: RecoleccionSeguimientoMinAggregateOutputType | null
    _max: RecoleccionSeguimientoMaxAggregateOutputType | null
  }

  type GetRecoleccionSeguimientoGroupByPayload<T extends RecoleccionSeguimientoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RecoleccionSeguimientoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RecoleccionSeguimientoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RecoleccionSeguimientoGroupByOutputType[P]>
            : GetScalarType<T[P], RecoleccionSeguimientoGroupByOutputType[P]>
        }
      >
    >


  export type RecoleccionSeguimientoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    origen?: boolean
    destino?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recoleccionSeguimiento"]>

  export type RecoleccionSeguimientoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    origen?: boolean
    destino?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["recoleccionSeguimiento"]>

  export type RecoleccionSeguimientoSelectScalar = {
    id?: boolean
    origen?: boolean
    destino?: boolean
    etaCarga?: boolean
    llegadaCarga?: boolean
    ingresoCarga?: boolean
    horaCarga?: boolean
    salidaCarga?: boolean
    etaDescarga?: boolean
    llegadaDescarga?: boolean
    ingresoDescarga?: boolean
    horaDescarga?: boolean
    salidaDescarga?: boolean
    viajeId?: boolean
  }

  export type RecoleccionSeguimientoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type RecoleccionSeguimientoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $RecoleccionSeguimientoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RecoleccionSeguimiento"
    objects: {
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      origen: string
      destino: string
      etaCarga: string | null
      llegadaCarga: string | null
      ingresoCarga: string | null
      horaCarga: string | null
      salidaCarga: string | null
      etaDescarga: string | null
      llegadaDescarga: string | null
      ingresoDescarga: string | null
      horaDescarga: string | null
      salidaDescarga: string | null
      viajeId: string
    }, ExtArgs["result"]["recoleccionSeguimiento"]>
    composites: {}
  }

  type RecoleccionSeguimientoGetPayload<S extends boolean | null | undefined | RecoleccionSeguimientoDefaultArgs> = $Result.GetResult<Prisma.$RecoleccionSeguimientoPayload, S>

  type RecoleccionSeguimientoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RecoleccionSeguimientoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RecoleccionSeguimientoCountAggregateInputType | true
    }

  export interface RecoleccionSeguimientoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RecoleccionSeguimiento'], meta: { name: 'RecoleccionSeguimiento' } }
    /**
     * Find zero or one RecoleccionSeguimiento that matches the filter.
     * @param {RecoleccionSeguimientoFindUniqueArgs} args - Arguments to find a RecoleccionSeguimiento
     * @example
     * // Get one RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RecoleccionSeguimientoFindUniqueArgs>(args: SelectSubset<T, RecoleccionSeguimientoFindUniqueArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RecoleccionSeguimiento that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RecoleccionSeguimientoFindUniqueOrThrowArgs} args - Arguments to find a RecoleccionSeguimiento
     * @example
     * // Get one RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RecoleccionSeguimientoFindUniqueOrThrowArgs>(args: SelectSubset<T, RecoleccionSeguimientoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RecoleccionSeguimiento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoFindFirstArgs} args - Arguments to find a RecoleccionSeguimiento
     * @example
     * // Get one RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RecoleccionSeguimientoFindFirstArgs>(args?: SelectSubset<T, RecoleccionSeguimientoFindFirstArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RecoleccionSeguimiento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoFindFirstOrThrowArgs} args - Arguments to find a RecoleccionSeguimiento
     * @example
     * // Get one RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RecoleccionSeguimientoFindFirstOrThrowArgs>(args?: SelectSubset<T, RecoleccionSeguimientoFindFirstOrThrowArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RecoleccionSeguimientos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RecoleccionSeguimientos
     * const recoleccionSeguimientos = await prisma.recoleccionSeguimiento.findMany()
     * 
     * // Get first 10 RecoleccionSeguimientos
     * const recoleccionSeguimientos = await prisma.recoleccionSeguimiento.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const recoleccionSeguimientoWithIdOnly = await prisma.recoleccionSeguimiento.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RecoleccionSeguimientoFindManyArgs>(args?: SelectSubset<T, RecoleccionSeguimientoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RecoleccionSeguimiento.
     * @param {RecoleccionSeguimientoCreateArgs} args - Arguments to create a RecoleccionSeguimiento.
     * @example
     * // Create one RecoleccionSeguimiento
     * const RecoleccionSeguimiento = await prisma.recoleccionSeguimiento.create({
     *   data: {
     *     // ... data to create a RecoleccionSeguimiento
     *   }
     * })
     * 
     */
    create<T extends RecoleccionSeguimientoCreateArgs>(args: SelectSubset<T, RecoleccionSeguimientoCreateArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RecoleccionSeguimientos.
     * @param {RecoleccionSeguimientoCreateManyArgs} args - Arguments to create many RecoleccionSeguimientos.
     * @example
     * // Create many RecoleccionSeguimientos
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RecoleccionSeguimientoCreateManyArgs>(args?: SelectSubset<T, RecoleccionSeguimientoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RecoleccionSeguimientos and returns the data saved in the database.
     * @param {RecoleccionSeguimientoCreateManyAndReturnArgs} args - Arguments to create many RecoleccionSeguimientos.
     * @example
     * // Create many RecoleccionSeguimientos
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RecoleccionSeguimientos and only return the `id`
     * const recoleccionSeguimientoWithIdOnly = await prisma.recoleccionSeguimiento.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RecoleccionSeguimientoCreateManyAndReturnArgs>(args?: SelectSubset<T, RecoleccionSeguimientoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RecoleccionSeguimiento.
     * @param {RecoleccionSeguimientoDeleteArgs} args - Arguments to delete one RecoleccionSeguimiento.
     * @example
     * // Delete one RecoleccionSeguimiento
     * const RecoleccionSeguimiento = await prisma.recoleccionSeguimiento.delete({
     *   where: {
     *     // ... filter to delete one RecoleccionSeguimiento
     *   }
     * })
     * 
     */
    delete<T extends RecoleccionSeguimientoDeleteArgs>(args: SelectSubset<T, RecoleccionSeguimientoDeleteArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RecoleccionSeguimiento.
     * @param {RecoleccionSeguimientoUpdateArgs} args - Arguments to update one RecoleccionSeguimiento.
     * @example
     * // Update one RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RecoleccionSeguimientoUpdateArgs>(args: SelectSubset<T, RecoleccionSeguimientoUpdateArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RecoleccionSeguimientos.
     * @param {RecoleccionSeguimientoDeleteManyArgs} args - Arguments to filter RecoleccionSeguimientos to delete.
     * @example
     * // Delete a few RecoleccionSeguimientos
     * const { count } = await prisma.recoleccionSeguimiento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RecoleccionSeguimientoDeleteManyArgs>(args?: SelectSubset<T, RecoleccionSeguimientoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RecoleccionSeguimientos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RecoleccionSeguimientos
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RecoleccionSeguimientoUpdateManyArgs>(args: SelectSubset<T, RecoleccionSeguimientoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RecoleccionSeguimiento.
     * @param {RecoleccionSeguimientoUpsertArgs} args - Arguments to update or create a RecoleccionSeguimiento.
     * @example
     * // Update or create a RecoleccionSeguimiento
     * const recoleccionSeguimiento = await prisma.recoleccionSeguimiento.upsert({
     *   create: {
     *     // ... data to create a RecoleccionSeguimiento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RecoleccionSeguimiento we want to update
     *   }
     * })
     */
    upsert<T extends RecoleccionSeguimientoUpsertArgs>(args: SelectSubset<T, RecoleccionSeguimientoUpsertArgs<ExtArgs>>): Prisma__RecoleccionSeguimientoClient<$Result.GetResult<Prisma.$RecoleccionSeguimientoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RecoleccionSeguimientos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoCountArgs} args - Arguments to filter RecoleccionSeguimientos to count.
     * @example
     * // Count the number of RecoleccionSeguimientos
     * const count = await prisma.recoleccionSeguimiento.count({
     *   where: {
     *     // ... the filter for the RecoleccionSeguimientos we want to count
     *   }
     * })
    **/
    count<T extends RecoleccionSeguimientoCountArgs>(
      args?: Subset<T, RecoleccionSeguimientoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RecoleccionSeguimientoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RecoleccionSeguimiento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RecoleccionSeguimientoAggregateArgs>(args: Subset<T, RecoleccionSeguimientoAggregateArgs>): Prisma.PrismaPromise<GetRecoleccionSeguimientoAggregateType<T>>

    /**
     * Group by RecoleccionSeguimiento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RecoleccionSeguimientoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RecoleccionSeguimientoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RecoleccionSeguimientoGroupByArgs['orderBy'] }
        : { orderBy?: RecoleccionSeguimientoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RecoleccionSeguimientoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRecoleccionSeguimientoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RecoleccionSeguimiento model
   */
  readonly fields: RecoleccionSeguimientoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RecoleccionSeguimiento.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RecoleccionSeguimientoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RecoleccionSeguimiento model
   */ 
  interface RecoleccionSeguimientoFieldRefs {
    readonly id: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly origen: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly destino: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly etaCarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly llegadaCarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly ingresoCarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly horaCarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly salidaCarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly etaDescarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly llegadaDescarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly ingresoDescarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly horaDescarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly salidaDescarga: FieldRef<"RecoleccionSeguimiento", 'String'>
    readonly viajeId: FieldRef<"RecoleccionSeguimiento", 'String'>
  }
    

  // Custom InputTypes
  /**
   * RecoleccionSeguimiento findUnique
   */
  export type RecoleccionSeguimientoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter, which RecoleccionSeguimiento to fetch.
     */
    where: RecoleccionSeguimientoWhereUniqueInput
  }

  /**
   * RecoleccionSeguimiento findUniqueOrThrow
   */
  export type RecoleccionSeguimientoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter, which RecoleccionSeguimiento to fetch.
     */
    where: RecoleccionSeguimientoWhereUniqueInput
  }

  /**
   * RecoleccionSeguimiento findFirst
   */
  export type RecoleccionSeguimientoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter, which RecoleccionSeguimiento to fetch.
     */
    where?: RecoleccionSeguimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecoleccionSeguimientos to fetch.
     */
    orderBy?: RecoleccionSeguimientoOrderByWithRelationInput | RecoleccionSeguimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecoleccionSeguimientos.
     */
    cursor?: RecoleccionSeguimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecoleccionSeguimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecoleccionSeguimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecoleccionSeguimientos.
     */
    distinct?: RecoleccionSeguimientoScalarFieldEnum | RecoleccionSeguimientoScalarFieldEnum[]
  }

  /**
   * RecoleccionSeguimiento findFirstOrThrow
   */
  export type RecoleccionSeguimientoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter, which RecoleccionSeguimiento to fetch.
     */
    where?: RecoleccionSeguimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecoleccionSeguimientos to fetch.
     */
    orderBy?: RecoleccionSeguimientoOrderByWithRelationInput | RecoleccionSeguimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RecoleccionSeguimientos.
     */
    cursor?: RecoleccionSeguimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecoleccionSeguimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecoleccionSeguimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RecoleccionSeguimientos.
     */
    distinct?: RecoleccionSeguimientoScalarFieldEnum | RecoleccionSeguimientoScalarFieldEnum[]
  }

  /**
   * RecoleccionSeguimiento findMany
   */
  export type RecoleccionSeguimientoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter, which RecoleccionSeguimientos to fetch.
     */
    where?: RecoleccionSeguimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RecoleccionSeguimientos to fetch.
     */
    orderBy?: RecoleccionSeguimientoOrderByWithRelationInput | RecoleccionSeguimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RecoleccionSeguimientos.
     */
    cursor?: RecoleccionSeguimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RecoleccionSeguimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RecoleccionSeguimientos.
     */
    skip?: number
    distinct?: RecoleccionSeguimientoScalarFieldEnum | RecoleccionSeguimientoScalarFieldEnum[]
  }

  /**
   * RecoleccionSeguimiento create
   */
  export type RecoleccionSeguimientoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * The data needed to create a RecoleccionSeguimiento.
     */
    data: XOR<RecoleccionSeguimientoCreateInput, RecoleccionSeguimientoUncheckedCreateInput>
  }

  /**
   * RecoleccionSeguimiento createMany
   */
  export type RecoleccionSeguimientoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RecoleccionSeguimientos.
     */
    data: RecoleccionSeguimientoCreateManyInput | RecoleccionSeguimientoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RecoleccionSeguimiento createManyAndReturn
   */
  export type RecoleccionSeguimientoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RecoleccionSeguimientos.
     */
    data: RecoleccionSeguimientoCreateManyInput | RecoleccionSeguimientoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RecoleccionSeguimiento update
   */
  export type RecoleccionSeguimientoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * The data needed to update a RecoleccionSeguimiento.
     */
    data: XOR<RecoleccionSeguimientoUpdateInput, RecoleccionSeguimientoUncheckedUpdateInput>
    /**
     * Choose, which RecoleccionSeguimiento to update.
     */
    where: RecoleccionSeguimientoWhereUniqueInput
  }

  /**
   * RecoleccionSeguimiento updateMany
   */
  export type RecoleccionSeguimientoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RecoleccionSeguimientos.
     */
    data: XOR<RecoleccionSeguimientoUpdateManyMutationInput, RecoleccionSeguimientoUncheckedUpdateManyInput>
    /**
     * Filter which RecoleccionSeguimientos to update
     */
    where?: RecoleccionSeguimientoWhereInput
  }

  /**
   * RecoleccionSeguimiento upsert
   */
  export type RecoleccionSeguimientoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * The filter to search for the RecoleccionSeguimiento to update in case it exists.
     */
    where: RecoleccionSeguimientoWhereUniqueInput
    /**
     * In case the RecoleccionSeguimiento found by the `where` argument doesn't exist, create a new RecoleccionSeguimiento with this data.
     */
    create: XOR<RecoleccionSeguimientoCreateInput, RecoleccionSeguimientoUncheckedCreateInput>
    /**
     * In case the RecoleccionSeguimiento was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RecoleccionSeguimientoUpdateInput, RecoleccionSeguimientoUncheckedUpdateInput>
  }

  /**
   * RecoleccionSeguimiento delete
   */
  export type RecoleccionSeguimientoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
    /**
     * Filter which RecoleccionSeguimiento to delete.
     */
    where: RecoleccionSeguimientoWhereUniqueInput
  }

  /**
   * RecoleccionSeguimiento deleteMany
   */
  export type RecoleccionSeguimientoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RecoleccionSeguimientos to delete
     */
    where?: RecoleccionSeguimientoWhereInput
  }

  /**
   * RecoleccionSeguimiento without action
   */
  export type RecoleccionSeguimientoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RecoleccionSeguimiento
     */
    select?: RecoleccionSeguimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RecoleccionSeguimientoInclude<ExtArgs> | null
  }


  /**
   * Model ComentarioViaje
   */

  export type AggregateComentarioViaje = {
    _count: ComentarioViajeCountAggregateOutputType | null
    _min: ComentarioViajeMinAggregateOutputType | null
    _max: ComentarioViajeMaxAggregateOutputType | null
  }

  export type ComentarioViajeMinAggregateOutputType = {
    id: string | null
    mensaje: string | null
    fechaIso: Date | null
    autorId: string | null
    viajeId: string | null
  }

  export type ComentarioViajeMaxAggregateOutputType = {
    id: string | null
    mensaje: string | null
    fechaIso: Date | null
    autorId: string | null
    viajeId: string | null
  }

  export type ComentarioViajeCountAggregateOutputType = {
    id: number
    mensaje: number
    fechaIso: number
    autorId: number
    viajeId: number
    _all: number
  }


  export type ComentarioViajeMinAggregateInputType = {
    id?: true
    mensaje?: true
    fechaIso?: true
    autorId?: true
    viajeId?: true
  }

  export type ComentarioViajeMaxAggregateInputType = {
    id?: true
    mensaje?: true
    fechaIso?: true
    autorId?: true
    viajeId?: true
  }

  export type ComentarioViajeCountAggregateInputType = {
    id?: true
    mensaje?: true
    fechaIso?: true
    autorId?: true
    viajeId?: true
    _all?: true
  }

  export type ComentarioViajeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ComentarioViaje to aggregate.
     */
    where?: ComentarioViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ComentarioViajes to fetch.
     */
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ComentarioViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ComentarioViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ComentarioViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ComentarioViajes
    **/
    _count?: true | ComentarioViajeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ComentarioViajeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ComentarioViajeMaxAggregateInputType
  }

  export type GetComentarioViajeAggregateType<T extends ComentarioViajeAggregateArgs> = {
        [P in keyof T & keyof AggregateComentarioViaje]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateComentarioViaje[P]>
      : GetScalarType<T[P], AggregateComentarioViaje[P]>
  }




  export type ComentarioViajeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ComentarioViajeWhereInput
    orderBy?: ComentarioViajeOrderByWithAggregationInput | ComentarioViajeOrderByWithAggregationInput[]
    by: ComentarioViajeScalarFieldEnum[] | ComentarioViajeScalarFieldEnum
    having?: ComentarioViajeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ComentarioViajeCountAggregateInputType | true
    _min?: ComentarioViajeMinAggregateInputType
    _max?: ComentarioViajeMaxAggregateInputType
  }

  export type ComentarioViajeGroupByOutputType = {
    id: string
    mensaje: string
    fechaIso: Date
    autorId: string
    viajeId: string
    _count: ComentarioViajeCountAggregateOutputType | null
    _min: ComentarioViajeMinAggregateOutputType | null
    _max: ComentarioViajeMaxAggregateOutputType | null
  }

  type GetComentarioViajeGroupByPayload<T extends ComentarioViajeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ComentarioViajeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ComentarioViajeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ComentarioViajeGroupByOutputType[P]>
            : GetScalarType<T[P], ComentarioViajeGroupByOutputType[P]>
        }
      >
    >


  export type ComentarioViajeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mensaje?: boolean
    fechaIso?: boolean
    autorId?: boolean
    viajeId?: boolean
    autor?: boolean | UsuarioDefaultArgs<ExtArgs>
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comentarioViaje"]>

  export type ComentarioViajeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mensaje?: boolean
    fechaIso?: boolean
    autorId?: boolean
    viajeId?: boolean
    autor?: boolean | UsuarioDefaultArgs<ExtArgs>
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comentarioViaje"]>

  export type ComentarioViajeSelectScalar = {
    id?: boolean
    mensaje?: boolean
    fechaIso?: boolean
    autorId?: boolean
    viajeId?: boolean
  }

  export type ComentarioViajeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    autor?: boolean | UsuarioDefaultArgs<ExtArgs>
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type ComentarioViajeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    autor?: boolean | UsuarioDefaultArgs<ExtArgs>
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $ComentarioViajePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ComentarioViaje"
    objects: {
      autor: Prisma.$UsuarioPayload<ExtArgs>
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      mensaje: string
      fechaIso: Date
      autorId: string
      viajeId: string
    }, ExtArgs["result"]["comentarioViaje"]>
    composites: {}
  }

  type ComentarioViajeGetPayload<S extends boolean | null | undefined | ComentarioViajeDefaultArgs> = $Result.GetResult<Prisma.$ComentarioViajePayload, S>

  type ComentarioViajeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ComentarioViajeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ComentarioViajeCountAggregateInputType | true
    }

  export interface ComentarioViajeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ComentarioViaje'], meta: { name: 'ComentarioViaje' } }
    /**
     * Find zero or one ComentarioViaje that matches the filter.
     * @param {ComentarioViajeFindUniqueArgs} args - Arguments to find a ComentarioViaje
     * @example
     * // Get one ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ComentarioViajeFindUniqueArgs>(args: SelectSubset<T, ComentarioViajeFindUniqueArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ComentarioViaje that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ComentarioViajeFindUniqueOrThrowArgs} args - Arguments to find a ComentarioViaje
     * @example
     * // Get one ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ComentarioViajeFindUniqueOrThrowArgs>(args: SelectSubset<T, ComentarioViajeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ComentarioViaje that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeFindFirstArgs} args - Arguments to find a ComentarioViaje
     * @example
     * // Get one ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ComentarioViajeFindFirstArgs>(args?: SelectSubset<T, ComentarioViajeFindFirstArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ComentarioViaje that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeFindFirstOrThrowArgs} args - Arguments to find a ComentarioViaje
     * @example
     * // Get one ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ComentarioViajeFindFirstOrThrowArgs>(args?: SelectSubset<T, ComentarioViajeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ComentarioViajes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ComentarioViajes
     * const comentarioViajes = await prisma.comentarioViaje.findMany()
     * 
     * // Get first 10 ComentarioViajes
     * const comentarioViajes = await prisma.comentarioViaje.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const comentarioViajeWithIdOnly = await prisma.comentarioViaje.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ComentarioViajeFindManyArgs>(args?: SelectSubset<T, ComentarioViajeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ComentarioViaje.
     * @param {ComentarioViajeCreateArgs} args - Arguments to create a ComentarioViaje.
     * @example
     * // Create one ComentarioViaje
     * const ComentarioViaje = await prisma.comentarioViaje.create({
     *   data: {
     *     // ... data to create a ComentarioViaje
     *   }
     * })
     * 
     */
    create<T extends ComentarioViajeCreateArgs>(args: SelectSubset<T, ComentarioViajeCreateArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ComentarioViajes.
     * @param {ComentarioViajeCreateManyArgs} args - Arguments to create many ComentarioViajes.
     * @example
     * // Create many ComentarioViajes
     * const comentarioViaje = await prisma.comentarioViaje.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ComentarioViajeCreateManyArgs>(args?: SelectSubset<T, ComentarioViajeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ComentarioViajes and returns the data saved in the database.
     * @param {ComentarioViajeCreateManyAndReturnArgs} args - Arguments to create many ComentarioViajes.
     * @example
     * // Create many ComentarioViajes
     * const comentarioViaje = await prisma.comentarioViaje.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ComentarioViajes and only return the `id`
     * const comentarioViajeWithIdOnly = await prisma.comentarioViaje.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ComentarioViajeCreateManyAndReturnArgs>(args?: SelectSubset<T, ComentarioViajeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ComentarioViaje.
     * @param {ComentarioViajeDeleteArgs} args - Arguments to delete one ComentarioViaje.
     * @example
     * // Delete one ComentarioViaje
     * const ComentarioViaje = await prisma.comentarioViaje.delete({
     *   where: {
     *     // ... filter to delete one ComentarioViaje
     *   }
     * })
     * 
     */
    delete<T extends ComentarioViajeDeleteArgs>(args: SelectSubset<T, ComentarioViajeDeleteArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ComentarioViaje.
     * @param {ComentarioViajeUpdateArgs} args - Arguments to update one ComentarioViaje.
     * @example
     * // Update one ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ComentarioViajeUpdateArgs>(args: SelectSubset<T, ComentarioViajeUpdateArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ComentarioViajes.
     * @param {ComentarioViajeDeleteManyArgs} args - Arguments to filter ComentarioViajes to delete.
     * @example
     * // Delete a few ComentarioViajes
     * const { count } = await prisma.comentarioViaje.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ComentarioViajeDeleteManyArgs>(args?: SelectSubset<T, ComentarioViajeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ComentarioViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ComentarioViajes
     * const comentarioViaje = await prisma.comentarioViaje.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ComentarioViajeUpdateManyArgs>(args: SelectSubset<T, ComentarioViajeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ComentarioViaje.
     * @param {ComentarioViajeUpsertArgs} args - Arguments to update or create a ComentarioViaje.
     * @example
     * // Update or create a ComentarioViaje
     * const comentarioViaje = await prisma.comentarioViaje.upsert({
     *   create: {
     *     // ... data to create a ComentarioViaje
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ComentarioViaje we want to update
     *   }
     * })
     */
    upsert<T extends ComentarioViajeUpsertArgs>(args: SelectSubset<T, ComentarioViajeUpsertArgs<ExtArgs>>): Prisma__ComentarioViajeClient<$Result.GetResult<Prisma.$ComentarioViajePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ComentarioViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeCountArgs} args - Arguments to filter ComentarioViajes to count.
     * @example
     * // Count the number of ComentarioViajes
     * const count = await prisma.comentarioViaje.count({
     *   where: {
     *     // ... the filter for the ComentarioViajes we want to count
     *   }
     * })
    **/
    count<T extends ComentarioViajeCountArgs>(
      args?: Subset<T, ComentarioViajeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ComentarioViajeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ComentarioViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ComentarioViajeAggregateArgs>(args: Subset<T, ComentarioViajeAggregateArgs>): Prisma.PrismaPromise<GetComentarioViajeAggregateType<T>>

    /**
     * Group by ComentarioViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ComentarioViajeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ComentarioViajeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ComentarioViajeGroupByArgs['orderBy'] }
        : { orderBy?: ComentarioViajeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ComentarioViajeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetComentarioViajeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ComentarioViaje model
   */
  readonly fields: ComentarioViajeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ComentarioViaje.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ComentarioViajeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    autor<T extends UsuarioDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UsuarioDefaultArgs<ExtArgs>>): Prisma__UsuarioClient<$Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ComentarioViaje model
   */ 
  interface ComentarioViajeFieldRefs {
    readonly id: FieldRef<"ComentarioViaje", 'String'>
    readonly mensaje: FieldRef<"ComentarioViaje", 'String'>
    readonly fechaIso: FieldRef<"ComentarioViaje", 'DateTime'>
    readonly autorId: FieldRef<"ComentarioViaje", 'String'>
    readonly viajeId: FieldRef<"ComentarioViaje", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ComentarioViaje findUnique
   */
  export type ComentarioViajeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter, which ComentarioViaje to fetch.
     */
    where: ComentarioViajeWhereUniqueInput
  }

  /**
   * ComentarioViaje findUniqueOrThrow
   */
  export type ComentarioViajeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter, which ComentarioViaje to fetch.
     */
    where: ComentarioViajeWhereUniqueInput
  }

  /**
   * ComentarioViaje findFirst
   */
  export type ComentarioViajeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter, which ComentarioViaje to fetch.
     */
    where?: ComentarioViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ComentarioViajes to fetch.
     */
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ComentarioViajes.
     */
    cursor?: ComentarioViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ComentarioViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ComentarioViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ComentarioViajes.
     */
    distinct?: ComentarioViajeScalarFieldEnum | ComentarioViajeScalarFieldEnum[]
  }

  /**
   * ComentarioViaje findFirstOrThrow
   */
  export type ComentarioViajeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter, which ComentarioViaje to fetch.
     */
    where?: ComentarioViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ComentarioViajes to fetch.
     */
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ComentarioViajes.
     */
    cursor?: ComentarioViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ComentarioViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ComentarioViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ComentarioViajes.
     */
    distinct?: ComentarioViajeScalarFieldEnum | ComentarioViajeScalarFieldEnum[]
  }

  /**
   * ComentarioViaje findMany
   */
  export type ComentarioViajeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter, which ComentarioViajes to fetch.
     */
    where?: ComentarioViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ComentarioViajes to fetch.
     */
    orderBy?: ComentarioViajeOrderByWithRelationInput | ComentarioViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ComentarioViajes.
     */
    cursor?: ComentarioViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ComentarioViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ComentarioViajes.
     */
    skip?: number
    distinct?: ComentarioViajeScalarFieldEnum | ComentarioViajeScalarFieldEnum[]
  }

  /**
   * ComentarioViaje create
   */
  export type ComentarioViajeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * The data needed to create a ComentarioViaje.
     */
    data: XOR<ComentarioViajeCreateInput, ComentarioViajeUncheckedCreateInput>
  }

  /**
   * ComentarioViaje createMany
   */
  export type ComentarioViajeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ComentarioViajes.
     */
    data: ComentarioViajeCreateManyInput | ComentarioViajeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ComentarioViaje createManyAndReturn
   */
  export type ComentarioViajeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ComentarioViajes.
     */
    data: ComentarioViajeCreateManyInput | ComentarioViajeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ComentarioViaje update
   */
  export type ComentarioViajeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * The data needed to update a ComentarioViaje.
     */
    data: XOR<ComentarioViajeUpdateInput, ComentarioViajeUncheckedUpdateInput>
    /**
     * Choose, which ComentarioViaje to update.
     */
    where: ComentarioViajeWhereUniqueInput
  }

  /**
   * ComentarioViaje updateMany
   */
  export type ComentarioViajeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ComentarioViajes.
     */
    data: XOR<ComentarioViajeUpdateManyMutationInput, ComentarioViajeUncheckedUpdateManyInput>
    /**
     * Filter which ComentarioViajes to update
     */
    where?: ComentarioViajeWhereInput
  }

  /**
   * ComentarioViaje upsert
   */
  export type ComentarioViajeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * The filter to search for the ComentarioViaje to update in case it exists.
     */
    where: ComentarioViajeWhereUniqueInput
    /**
     * In case the ComentarioViaje found by the `where` argument doesn't exist, create a new ComentarioViaje with this data.
     */
    create: XOR<ComentarioViajeCreateInput, ComentarioViajeUncheckedCreateInput>
    /**
     * In case the ComentarioViaje was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ComentarioViajeUpdateInput, ComentarioViajeUncheckedUpdateInput>
  }

  /**
   * ComentarioViaje delete
   */
  export type ComentarioViajeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
    /**
     * Filter which ComentarioViaje to delete.
     */
    where: ComentarioViajeWhereUniqueInput
  }

  /**
   * ComentarioViaje deleteMany
   */
  export type ComentarioViajeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ComentarioViajes to delete
     */
    where?: ComentarioViajeWhereInput
  }

  /**
   * ComentarioViaje without action
   */
  export type ComentarioViajeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ComentarioViaje
     */
    select?: ComentarioViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ComentarioViajeInclude<ExtArgs> | null
  }


  /**
   * Model ArchivoViaje
   */

  export type AggregateArchivoViaje = {
    _count: ArchivoViajeCountAggregateOutputType | null
    _min: ArchivoViajeMinAggregateOutputType | null
    _max: ArchivoViajeMaxAggregateOutputType | null
  }

  export type ArchivoViajeMinAggregateOutputType = {
    id: string | null
    nombre: string | null
    mime: string | null
    base64: string | null
    categoria: string | null
    viajeId: string | null
  }

  export type ArchivoViajeMaxAggregateOutputType = {
    id: string | null
    nombre: string | null
    mime: string | null
    base64: string | null
    categoria: string | null
    viajeId: string | null
  }

  export type ArchivoViajeCountAggregateOutputType = {
    id: number
    nombre: number
    mime: number
    base64: number
    categoria: number
    viajeId: number
    _all: number
  }


  export type ArchivoViajeMinAggregateInputType = {
    id?: true
    nombre?: true
    mime?: true
    base64?: true
    categoria?: true
    viajeId?: true
  }

  export type ArchivoViajeMaxAggregateInputType = {
    id?: true
    nombre?: true
    mime?: true
    base64?: true
    categoria?: true
    viajeId?: true
  }

  export type ArchivoViajeCountAggregateInputType = {
    id?: true
    nombre?: true
    mime?: true
    base64?: true
    categoria?: true
    viajeId?: true
    _all?: true
  }

  export type ArchivoViajeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivoViaje to aggregate.
     */
    where?: ArchivoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivoViajes to fetch.
     */
    orderBy?: ArchivoViajeOrderByWithRelationInput | ArchivoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArchivoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArchivoViajes
    **/
    _count?: true | ArchivoViajeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArchivoViajeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArchivoViajeMaxAggregateInputType
  }

  export type GetArchivoViajeAggregateType<T extends ArchivoViajeAggregateArgs> = {
        [P in keyof T & keyof AggregateArchivoViaje]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArchivoViaje[P]>
      : GetScalarType<T[P], AggregateArchivoViaje[P]>
  }




  export type ArchivoViajeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivoViajeWhereInput
    orderBy?: ArchivoViajeOrderByWithAggregationInput | ArchivoViajeOrderByWithAggregationInput[]
    by: ArchivoViajeScalarFieldEnum[] | ArchivoViajeScalarFieldEnum
    having?: ArchivoViajeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArchivoViajeCountAggregateInputType | true
    _min?: ArchivoViajeMinAggregateInputType
    _max?: ArchivoViajeMaxAggregateInputType
  }

  export type ArchivoViajeGroupByOutputType = {
    id: string
    nombre: string
    mime: string
    base64: string
    categoria: string
    viajeId: string
    _count: ArchivoViajeCountAggregateOutputType | null
    _min: ArchivoViajeMinAggregateOutputType | null
    _max: ArchivoViajeMaxAggregateOutputType | null
  }

  type GetArchivoViajeGroupByPayload<T extends ArchivoViajeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArchivoViajeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArchivoViajeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArchivoViajeGroupByOutputType[P]>
            : GetScalarType<T[P], ArchivoViajeGroupByOutputType[P]>
        }
      >
    >


  export type ArchivoViajeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    mime?: boolean
    base64?: boolean
    categoria?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["archivoViaje"]>

  export type ArchivoViajeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    mime?: boolean
    base64?: boolean
    categoria?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["archivoViaje"]>

  export type ArchivoViajeSelectScalar = {
    id?: boolean
    nombre?: boolean
    mime?: boolean
    base64?: boolean
    categoria?: boolean
    viajeId?: boolean
  }

  export type ArchivoViajeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type ArchivoViajeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $ArchivoViajePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArchivoViaje"
    objects: {
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombre: string
      mime: string
      base64: string
      categoria: string
      viajeId: string
    }, ExtArgs["result"]["archivoViaje"]>
    composites: {}
  }

  type ArchivoViajeGetPayload<S extends boolean | null | undefined | ArchivoViajeDefaultArgs> = $Result.GetResult<Prisma.$ArchivoViajePayload, S>

  type ArchivoViajeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ArchivoViajeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ArchivoViajeCountAggregateInputType | true
    }

  export interface ArchivoViajeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArchivoViaje'], meta: { name: 'ArchivoViaje' } }
    /**
     * Find zero or one ArchivoViaje that matches the filter.
     * @param {ArchivoViajeFindUniqueArgs} args - Arguments to find a ArchivoViaje
     * @example
     * // Get one ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArchivoViajeFindUniqueArgs>(args: SelectSubset<T, ArchivoViajeFindUniqueArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ArchivoViaje that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ArchivoViajeFindUniqueOrThrowArgs} args - Arguments to find a ArchivoViaje
     * @example
     * // Get one ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArchivoViajeFindUniqueOrThrowArgs>(args: SelectSubset<T, ArchivoViajeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ArchivoViaje that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeFindFirstArgs} args - Arguments to find a ArchivoViaje
     * @example
     * // Get one ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArchivoViajeFindFirstArgs>(args?: SelectSubset<T, ArchivoViajeFindFirstArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ArchivoViaje that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeFindFirstOrThrowArgs} args - Arguments to find a ArchivoViaje
     * @example
     * // Get one ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArchivoViajeFindFirstOrThrowArgs>(args?: SelectSubset<T, ArchivoViajeFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ArchivoViajes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArchivoViajes
     * const archivoViajes = await prisma.archivoViaje.findMany()
     * 
     * // Get first 10 ArchivoViajes
     * const archivoViajes = await prisma.archivoViaje.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const archivoViajeWithIdOnly = await prisma.archivoViaje.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArchivoViajeFindManyArgs>(args?: SelectSubset<T, ArchivoViajeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ArchivoViaje.
     * @param {ArchivoViajeCreateArgs} args - Arguments to create a ArchivoViaje.
     * @example
     * // Create one ArchivoViaje
     * const ArchivoViaje = await prisma.archivoViaje.create({
     *   data: {
     *     // ... data to create a ArchivoViaje
     *   }
     * })
     * 
     */
    create<T extends ArchivoViajeCreateArgs>(args: SelectSubset<T, ArchivoViajeCreateArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ArchivoViajes.
     * @param {ArchivoViajeCreateManyArgs} args - Arguments to create many ArchivoViajes.
     * @example
     * // Create many ArchivoViajes
     * const archivoViaje = await prisma.archivoViaje.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArchivoViajeCreateManyArgs>(args?: SelectSubset<T, ArchivoViajeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ArchivoViajes and returns the data saved in the database.
     * @param {ArchivoViajeCreateManyAndReturnArgs} args - Arguments to create many ArchivoViajes.
     * @example
     * // Create many ArchivoViajes
     * const archivoViaje = await prisma.archivoViaje.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ArchivoViajes and only return the `id`
     * const archivoViajeWithIdOnly = await prisma.archivoViaje.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArchivoViajeCreateManyAndReturnArgs>(args?: SelectSubset<T, ArchivoViajeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ArchivoViaje.
     * @param {ArchivoViajeDeleteArgs} args - Arguments to delete one ArchivoViaje.
     * @example
     * // Delete one ArchivoViaje
     * const ArchivoViaje = await prisma.archivoViaje.delete({
     *   where: {
     *     // ... filter to delete one ArchivoViaje
     *   }
     * })
     * 
     */
    delete<T extends ArchivoViajeDeleteArgs>(args: SelectSubset<T, ArchivoViajeDeleteArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ArchivoViaje.
     * @param {ArchivoViajeUpdateArgs} args - Arguments to update one ArchivoViaje.
     * @example
     * // Update one ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArchivoViajeUpdateArgs>(args: SelectSubset<T, ArchivoViajeUpdateArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ArchivoViajes.
     * @param {ArchivoViajeDeleteManyArgs} args - Arguments to filter ArchivoViajes to delete.
     * @example
     * // Delete a few ArchivoViajes
     * const { count } = await prisma.archivoViaje.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArchivoViajeDeleteManyArgs>(args?: SelectSubset<T, ArchivoViajeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchivoViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArchivoViajes
     * const archivoViaje = await prisma.archivoViaje.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArchivoViajeUpdateManyArgs>(args: SelectSubset<T, ArchivoViajeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArchivoViaje.
     * @param {ArchivoViajeUpsertArgs} args - Arguments to update or create a ArchivoViaje.
     * @example
     * // Update or create a ArchivoViaje
     * const archivoViaje = await prisma.archivoViaje.upsert({
     *   create: {
     *     // ... data to create a ArchivoViaje
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArchivoViaje we want to update
     *   }
     * })
     */
    upsert<T extends ArchivoViajeUpsertArgs>(args: SelectSubset<T, ArchivoViajeUpsertArgs<ExtArgs>>): Prisma__ArchivoViajeClient<$Result.GetResult<Prisma.$ArchivoViajePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ArchivoViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeCountArgs} args - Arguments to filter ArchivoViajes to count.
     * @example
     * // Count the number of ArchivoViajes
     * const count = await prisma.archivoViaje.count({
     *   where: {
     *     // ... the filter for the ArchivoViajes we want to count
     *   }
     * })
    **/
    count<T extends ArchivoViajeCountArgs>(
      args?: Subset<T, ArchivoViajeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArchivoViajeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArchivoViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArchivoViajeAggregateArgs>(args: Subset<T, ArchivoViajeAggregateArgs>): Prisma.PrismaPromise<GetArchivoViajeAggregateType<T>>

    /**
     * Group by ArchivoViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivoViajeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArchivoViajeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArchivoViajeGroupByArgs['orderBy'] }
        : { orderBy?: ArchivoViajeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArchivoViajeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArchivoViajeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArchivoViaje model
   */
  readonly fields: ArchivoViajeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArchivoViaje.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArchivoViajeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArchivoViaje model
   */ 
  interface ArchivoViajeFieldRefs {
    readonly id: FieldRef<"ArchivoViaje", 'String'>
    readonly nombre: FieldRef<"ArchivoViaje", 'String'>
    readonly mime: FieldRef<"ArchivoViaje", 'String'>
    readonly base64: FieldRef<"ArchivoViaje", 'String'>
    readonly categoria: FieldRef<"ArchivoViaje", 'String'>
    readonly viajeId: FieldRef<"ArchivoViaje", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ArchivoViaje findUnique
   */
  export type ArchivoViajeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter, which ArchivoViaje to fetch.
     */
    where: ArchivoViajeWhereUniqueInput
  }

  /**
   * ArchivoViaje findUniqueOrThrow
   */
  export type ArchivoViajeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter, which ArchivoViaje to fetch.
     */
    where: ArchivoViajeWhereUniqueInput
  }

  /**
   * ArchivoViaje findFirst
   */
  export type ArchivoViajeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter, which ArchivoViaje to fetch.
     */
    where?: ArchivoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivoViajes to fetch.
     */
    orderBy?: ArchivoViajeOrderByWithRelationInput | ArchivoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivoViajes.
     */
    cursor?: ArchivoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivoViajes.
     */
    distinct?: ArchivoViajeScalarFieldEnum | ArchivoViajeScalarFieldEnum[]
  }

  /**
   * ArchivoViaje findFirstOrThrow
   */
  export type ArchivoViajeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter, which ArchivoViaje to fetch.
     */
    where?: ArchivoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivoViajes to fetch.
     */
    orderBy?: ArchivoViajeOrderByWithRelationInput | ArchivoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivoViajes.
     */
    cursor?: ArchivoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivoViajes.
     */
    distinct?: ArchivoViajeScalarFieldEnum | ArchivoViajeScalarFieldEnum[]
  }

  /**
   * ArchivoViaje findMany
   */
  export type ArchivoViajeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter, which ArchivoViajes to fetch.
     */
    where?: ArchivoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivoViajes to fetch.
     */
    orderBy?: ArchivoViajeOrderByWithRelationInput | ArchivoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArchivoViajes.
     */
    cursor?: ArchivoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivoViajes.
     */
    skip?: number
    distinct?: ArchivoViajeScalarFieldEnum | ArchivoViajeScalarFieldEnum[]
  }

  /**
   * ArchivoViaje create
   */
  export type ArchivoViajeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * The data needed to create a ArchivoViaje.
     */
    data: XOR<ArchivoViajeCreateInput, ArchivoViajeUncheckedCreateInput>
  }

  /**
   * ArchivoViaje createMany
   */
  export type ArchivoViajeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArchivoViajes.
     */
    data: ArchivoViajeCreateManyInput | ArchivoViajeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchivoViaje createManyAndReturn
   */
  export type ArchivoViajeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ArchivoViajes.
     */
    data: ArchivoViajeCreateManyInput | ArchivoViajeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ArchivoViaje update
   */
  export type ArchivoViajeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * The data needed to update a ArchivoViaje.
     */
    data: XOR<ArchivoViajeUpdateInput, ArchivoViajeUncheckedUpdateInput>
    /**
     * Choose, which ArchivoViaje to update.
     */
    where: ArchivoViajeWhereUniqueInput
  }

  /**
   * ArchivoViaje updateMany
   */
  export type ArchivoViajeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArchivoViajes.
     */
    data: XOR<ArchivoViajeUpdateManyMutationInput, ArchivoViajeUncheckedUpdateManyInput>
    /**
     * Filter which ArchivoViajes to update
     */
    where?: ArchivoViajeWhereInput
  }

  /**
   * ArchivoViaje upsert
   */
  export type ArchivoViajeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * The filter to search for the ArchivoViaje to update in case it exists.
     */
    where: ArchivoViajeWhereUniqueInput
    /**
     * In case the ArchivoViaje found by the `where` argument doesn't exist, create a new ArchivoViaje with this data.
     */
    create: XOR<ArchivoViajeCreateInput, ArchivoViajeUncheckedCreateInput>
    /**
     * In case the ArchivoViaje was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArchivoViajeUpdateInput, ArchivoViajeUncheckedUpdateInput>
  }

  /**
   * ArchivoViaje delete
   */
  export type ArchivoViajeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
    /**
     * Filter which ArchivoViaje to delete.
     */
    where: ArchivoViajeWhereUniqueInput
  }

  /**
   * ArchivoViaje deleteMany
   */
  export type ArchivoViajeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivoViajes to delete
     */
    where?: ArchivoViajeWhereInput
  }

  /**
   * ArchivoViaje without action
   */
  export type ArchivoViajeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivoViaje
     */
    select?: ArchivoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivoViajeInclude<ExtArgs> | null
  }


  /**
   * Model FacturaDatos
   */

  export type AggregateFacturaDatos = {
    _count: FacturaDatosCountAggregateOutputType | null
    _avg: FacturaDatosAvgAggregateOutputType | null
    _sum: FacturaDatosSumAggregateOutputType | null
    _min: FacturaDatosMinAggregateOutputType | null
    _max: FacturaDatosMaxAggregateOutputType | null
  }

  export type FacturaDatosAvgAggregateOutputType = {
    subtotal: number | null
    iva: number | null
    retencionIsr: number | null
    retencionIva: number | null
    total: number | null
  }

  export type FacturaDatosSumAggregateOutputType = {
    subtotal: number | null
    iva: number | null
    retencionIsr: number | null
    retencionIva: number | null
    total: number | null
  }

  export type FacturaDatosMinAggregateOutputType = {
    id: string | null
    requiereCartaPorte: boolean | null
    folio: string | null
    uuid: string | null
    subtotal: number | null
    iva: number | null
    retencionIsr: number | null
    retencionIva: number | null
    total: number | null
    fechaEmision: string | null
    fechaPago: string | null
    metodoPago: string | null
    formaPago: string | null
    estatusFactura: string | null
    observaciones: string | null
    viajeId: string | null
  }

  export type FacturaDatosMaxAggregateOutputType = {
    id: string | null
    requiereCartaPorte: boolean | null
    folio: string | null
    uuid: string | null
    subtotal: number | null
    iva: number | null
    retencionIsr: number | null
    retencionIva: number | null
    total: number | null
    fechaEmision: string | null
    fechaPago: string | null
    metodoPago: string | null
    formaPago: string | null
    estatusFactura: string | null
    observaciones: string | null
    viajeId: string | null
  }

  export type FacturaDatosCountAggregateOutputType = {
    id: number
    requiereCartaPorte: number
    folio: number
    uuid: number
    subtotal: number
    iva: number
    retencionIsr: number
    retencionIva: number
    total: number
    fechaEmision: number
    fechaPago: number
    metodoPago: number
    formaPago: number
    estatusFactura: number
    observaciones: number
    viajeId: number
    _all: number
  }


  export type FacturaDatosAvgAggregateInputType = {
    subtotal?: true
    iva?: true
    retencionIsr?: true
    retencionIva?: true
    total?: true
  }

  export type FacturaDatosSumAggregateInputType = {
    subtotal?: true
    iva?: true
    retencionIsr?: true
    retencionIva?: true
    total?: true
  }

  export type FacturaDatosMinAggregateInputType = {
    id?: true
    requiereCartaPorte?: true
    folio?: true
    uuid?: true
    subtotal?: true
    iva?: true
    retencionIsr?: true
    retencionIva?: true
    total?: true
    fechaEmision?: true
    fechaPago?: true
    metodoPago?: true
    formaPago?: true
    estatusFactura?: true
    observaciones?: true
    viajeId?: true
  }

  export type FacturaDatosMaxAggregateInputType = {
    id?: true
    requiereCartaPorte?: true
    folio?: true
    uuid?: true
    subtotal?: true
    iva?: true
    retencionIsr?: true
    retencionIva?: true
    total?: true
    fechaEmision?: true
    fechaPago?: true
    metodoPago?: true
    formaPago?: true
    estatusFactura?: true
    observaciones?: true
    viajeId?: true
  }

  export type FacturaDatosCountAggregateInputType = {
    id?: true
    requiereCartaPorte?: true
    folio?: true
    uuid?: true
    subtotal?: true
    iva?: true
    retencionIsr?: true
    retencionIva?: true
    total?: true
    fechaEmision?: true
    fechaPago?: true
    metodoPago?: true
    formaPago?: true
    estatusFactura?: true
    observaciones?: true
    viajeId?: true
    _all?: true
  }

  export type FacturaDatosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FacturaDatos to aggregate.
     */
    where?: FacturaDatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FacturaDatos to fetch.
     */
    orderBy?: FacturaDatosOrderByWithRelationInput | FacturaDatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FacturaDatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FacturaDatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FacturaDatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FacturaDatos
    **/
    _count?: true | FacturaDatosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FacturaDatosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FacturaDatosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FacturaDatosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FacturaDatosMaxAggregateInputType
  }

  export type GetFacturaDatosAggregateType<T extends FacturaDatosAggregateArgs> = {
        [P in keyof T & keyof AggregateFacturaDatos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFacturaDatos[P]>
      : GetScalarType<T[P], AggregateFacturaDatos[P]>
  }




  export type FacturaDatosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FacturaDatosWhereInput
    orderBy?: FacturaDatosOrderByWithAggregationInput | FacturaDatosOrderByWithAggregationInput[]
    by: FacturaDatosScalarFieldEnum[] | FacturaDatosScalarFieldEnum
    having?: FacturaDatosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FacturaDatosCountAggregateInputType | true
    _avg?: FacturaDatosAvgAggregateInputType
    _sum?: FacturaDatosSumAggregateInputType
    _min?: FacturaDatosMinAggregateInputType
    _max?: FacturaDatosMaxAggregateInputType
  }

  export type FacturaDatosGroupByOutputType = {
    id: string
    requiereCartaPorte: boolean
    folio: string | null
    uuid: string | null
    subtotal: number | null
    iva: number | null
    retencionIsr: number | null
    retencionIva: number | null
    total: number | null
    fechaEmision: string | null
    fechaPago: string | null
    metodoPago: string | null
    formaPago: string | null
    estatusFactura: string
    observaciones: string | null
    viajeId: string
    _count: FacturaDatosCountAggregateOutputType | null
    _avg: FacturaDatosAvgAggregateOutputType | null
    _sum: FacturaDatosSumAggregateOutputType | null
    _min: FacturaDatosMinAggregateOutputType | null
    _max: FacturaDatosMaxAggregateOutputType | null
  }

  type GetFacturaDatosGroupByPayload<T extends FacturaDatosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FacturaDatosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FacturaDatosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FacturaDatosGroupByOutputType[P]>
            : GetScalarType<T[P], FacturaDatosGroupByOutputType[P]>
        }
      >
    >


  export type FacturaDatosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requiereCartaPorte?: boolean
    folio?: boolean
    uuid?: boolean
    subtotal?: boolean
    iva?: boolean
    retencionIsr?: boolean
    retencionIva?: boolean
    total?: boolean
    fechaEmision?: boolean
    fechaPago?: boolean
    metodoPago?: boolean
    formaPago?: boolean
    estatusFactura?: boolean
    observaciones?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["facturaDatos"]>

  export type FacturaDatosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requiereCartaPorte?: boolean
    folio?: boolean
    uuid?: boolean
    subtotal?: boolean
    iva?: boolean
    retencionIsr?: boolean
    retencionIva?: boolean
    total?: boolean
    fechaEmision?: boolean
    fechaPago?: boolean
    metodoPago?: boolean
    formaPago?: boolean
    estatusFactura?: boolean
    observaciones?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["facturaDatos"]>

  export type FacturaDatosSelectScalar = {
    id?: boolean
    requiereCartaPorte?: boolean
    folio?: boolean
    uuid?: boolean
    subtotal?: boolean
    iva?: boolean
    retencionIsr?: boolean
    retencionIva?: boolean
    total?: boolean
    fechaEmision?: boolean
    fechaPago?: boolean
    metodoPago?: boolean
    formaPago?: boolean
    estatusFactura?: boolean
    observaciones?: boolean
    viajeId?: boolean
  }

  export type FacturaDatosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type FacturaDatosIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $FacturaDatosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FacturaDatos"
    objects: {
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      requiereCartaPorte: boolean
      folio: string | null
      uuid: string | null
      subtotal: number | null
      iva: number | null
      retencionIsr: number | null
      retencionIva: number | null
      total: number | null
      fechaEmision: string | null
      fechaPago: string | null
      metodoPago: string | null
      formaPago: string | null
      estatusFactura: string
      observaciones: string | null
      viajeId: string
    }, ExtArgs["result"]["facturaDatos"]>
    composites: {}
  }

  type FacturaDatosGetPayload<S extends boolean | null | undefined | FacturaDatosDefaultArgs> = $Result.GetResult<Prisma.$FacturaDatosPayload, S>

  type FacturaDatosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FacturaDatosFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FacturaDatosCountAggregateInputType | true
    }

  export interface FacturaDatosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FacturaDatos'], meta: { name: 'FacturaDatos' } }
    /**
     * Find zero or one FacturaDatos that matches the filter.
     * @param {FacturaDatosFindUniqueArgs} args - Arguments to find a FacturaDatos
     * @example
     * // Get one FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FacturaDatosFindUniqueArgs>(args: SelectSubset<T, FacturaDatosFindUniqueArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FacturaDatos that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FacturaDatosFindUniqueOrThrowArgs} args - Arguments to find a FacturaDatos
     * @example
     * // Get one FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FacturaDatosFindUniqueOrThrowArgs>(args: SelectSubset<T, FacturaDatosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FacturaDatos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosFindFirstArgs} args - Arguments to find a FacturaDatos
     * @example
     * // Get one FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FacturaDatosFindFirstArgs>(args?: SelectSubset<T, FacturaDatosFindFirstArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FacturaDatos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosFindFirstOrThrowArgs} args - Arguments to find a FacturaDatos
     * @example
     * // Get one FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FacturaDatosFindFirstOrThrowArgs>(args?: SelectSubset<T, FacturaDatosFindFirstOrThrowArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FacturaDatos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findMany()
     * 
     * // Get first 10 FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const facturaDatosWithIdOnly = await prisma.facturaDatos.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FacturaDatosFindManyArgs>(args?: SelectSubset<T, FacturaDatosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FacturaDatos.
     * @param {FacturaDatosCreateArgs} args - Arguments to create a FacturaDatos.
     * @example
     * // Create one FacturaDatos
     * const FacturaDatos = await prisma.facturaDatos.create({
     *   data: {
     *     // ... data to create a FacturaDatos
     *   }
     * })
     * 
     */
    create<T extends FacturaDatosCreateArgs>(args: SelectSubset<T, FacturaDatosCreateArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FacturaDatos.
     * @param {FacturaDatosCreateManyArgs} args - Arguments to create many FacturaDatos.
     * @example
     * // Create many FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FacturaDatosCreateManyArgs>(args?: SelectSubset<T, FacturaDatosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FacturaDatos and returns the data saved in the database.
     * @param {FacturaDatosCreateManyAndReturnArgs} args - Arguments to create many FacturaDatos.
     * @example
     * // Create many FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FacturaDatos and only return the `id`
     * const facturaDatosWithIdOnly = await prisma.facturaDatos.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FacturaDatosCreateManyAndReturnArgs>(args?: SelectSubset<T, FacturaDatosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FacturaDatos.
     * @param {FacturaDatosDeleteArgs} args - Arguments to delete one FacturaDatos.
     * @example
     * // Delete one FacturaDatos
     * const FacturaDatos = await prisma.facturaDatos.delete({
     *   where: {
     *     // ... filter to delete one FacturaDatos
     *   }
     * })
     * 
     */
    delete<T extends FacturaDatosDeleteArgs>(args: SelectSubset<T, FacturaDatosDeleteArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FacturaDatos.
     * @param {FacturaDatosUpdateArgs} args - Arguments to update one FacturaDatos.
     * @example
     * // Update one FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FacturaDatosUpdateArgs>(args: SelectSubset<T, FacturaDatosUpdateArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FacturaDatos.
     * @param {FacturaDatosDeleteManyArgs} args - Arguments to filter FacturaDatos to delete.
     * @example
     * // Delete a few FacturaDatos
     * const { count } = await prisma.facturaDatos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FacturaDatosDeleteManyArgs>(args?: SelectSubset<T, FacturaDatosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FacturaDatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FacturaDatosUpdateManyArgs>(args: SelectSubset<T, FacturaDatosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FacturaDatos.
     * @param {FacturaDatosUpsertArgs} args - Arguments to update or create a FacturaDatos.
     * @example
     * // Update or create a FacturaDatos
     * const facturaDatos = await prisma.facturaDatos.upsert({
     *   create: {
     *     // ... data to create a FacturaDatos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FacturaDatos we want to update
     *   }
     * })
     */
    upsert<T extends FacturaDatosUpsertArgs>(args: SelectSubset<T, FacturaDatosUpsertArgs<ExtArgs>>): Prisma__FacturaDatosClient<$Result.GetResult<Prisma.$FacturaDatosPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FacturaDatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosCountArgs} args - Arguments to filter FacturaDatos to count.
     * @example
     * // Count the number of FacturaDatos
     * const count = await prisma.facturaDatos.count({
     *   where: {
     *     // ... the filter for the FacturaDatos we want to count
     *   }
     * })
    **/
    count<T extends FacturaDatosCountArgs>(
      args?: Subset<T, FacturaDatosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FacturaDatosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FacturaDatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FacturaDatosAggregateArgs>(args: Subset<T, FacturaDatosAggregateArgs>): Prisma.PrismaPromise<GetFacturaDatosAggregateType<T>>

    /**
     * Group by FacturaDatos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FacturaDatosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FacturaDatosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FacturaDatosGroupByArgs['orderBy'] }
        : { orderBy?: FacturaDatosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FacturaDatosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFacturaDatosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FacturaDatos model
   */
  readonly fields: FacturaDatosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FacturaDatos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FacturaDatosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FacturaDatos model
   */ 
  interface FacturaDatosFieldRefs {
    readonly id: FieldRef<"FacturaDatos", 'String'>
    readonly requiereCartaPorte: FieldRef<"FacturaDatos", 'Boolean'>
    readonly folio: FieldRef<"FacturaDatos", 'String'>
    readonly uuid: FieldRef<"FacturaDatos", 'String'>
    readonly subtotal: FieldRef<"FacturaDatos", 'Float'>
    readonly iva: FieldRef<"FacturaDatos", 'Float'>
    readonly retencionIsr: FieldRef<"FacturaDatos", 'Float'>
    readonly retencionIva: FieldRef<"FacturaDatos", 'Float'>
    readonly total: FieldRef<"FacturaDatos", 'Float'>
    readonly fechaEmision: FieldRef<"FacturaDatos", 'String'>
    readonly fechaPago: FieldRef<"FacturaDatos", 'String'>
    readonly metodoPago: FieldRef<"FacturaDatos", 'String'>
    readonly formaPago: FieldRef<"FacturaDatos", 'String'>
    readonly estatusFactura: FieldRef<"FacturaDatos", 'String'>
    readonly observaciones: FieldRef<"FacturaDatos", 'String'>
    readonly viajeId: FieldRef<"FacturaDatos", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FacturaDatos findUnique
   */
  export type FacturaDatosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter, which FacturaDatos to fetch.
     */
    where: FacturaDatosWhereUniqueInput
  }

  /**
   * FacturaDatos findUniqueOrThrow
   */
  export type FacturaDatosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter, which FacturaDatos to fetch.
     */
    where: FacturaDatosWhereUniqueInput
  }

  /**
   * FacturaDatos findFirst
   */
  export type FacturaDatosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter, which FacturaDatos to fetch.
     */
    where?: FacturaDatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FacturaDatos to fetch.
     */
    orderBy?: FacturaDatosOrderByWithRelationInput | FacturaDatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FacturaDatos.
     */
    cursor?: FacturaDatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FacturaDatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FacturaDatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FacturaDatos.
     */
    distinct?: FacturaDatosScalarFieldEnum | FacturaDatosScalarFieldEnum[]
  }

  /**
   * FacturaDatos findFirstOrThrow
   */
  export type FacturaDatosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter, which FacturaDatos to fetch.
     */
    where?: FacturaDatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FacturaDatos to fetch.
     */
    orderBy?: FacturaDatosOrderByWithRelationInput | FacturaDatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FacturaDatos.
     */
    cursor?: FacturaDatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FacturaDatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FacturaDatos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FacturaDatos.
     */
    distinct?: FacturaDatosScalarFieldEnum | FacturaDatosScalarFieldEnum[]
  }

  /**
   * FacturaDatos findMany
   */
  export type FacturaDatosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter, which FacturaDatos to fetch.
     */
    where?: FacturaDatosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FacturaDatos to fetch.
     */
    orderBy?: FacturaDatosOrderByWithRelationInput | FacturaDatosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FacturaDatos.
     */
    cursor?: FacturaDatosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FacturaDatos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FacturaDatos.
     */
    skip?: number
    distinct?: FacturaDatosScalarFieldEnum | FacturaDatosScalarFieldEnum[]
  }

  /**
   * FacturaDatos create
   */
  export type FacturaDatosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * The data needed to create a FacturaDatos.
     */
    data: XOR<FacturaDatosCreateInput, FacturaDatosUncheckedCreateInput>
  }

  /**
   * FacturaDatos createMany
   */
  export type FacturaDatosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FacturaDatos.
     */
    data: FacturaDatosCreateManyInput | FacturaDatosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FacturaDatos createManyAndReturn
   */
  export type FacturaDatosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FacturaDatos.
     */
    data: FacturaDatosCreateManyInput | FacturaDatosCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FacturaDatos update
   */
  export type FacturaDatosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * The data needed to update a FacturaDatos.
     */
    data: XOR<FacturaDatosUpdateInput, FacturaDatosUncheckedUpdateInput>
    /**
     * Choose, which FacturaDatos to update.
     */
    where: FacturaDatosWhereUniqueInput
  }

  /**
   * FacturaDatos updateMany
   */
  export type FacturaDatosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FacturaDatos.
     */
    data: XOR<FacturaDatosUpdateManyMutationInput, FacturaDatosUncheckedUpdateManyInput>
    /**
     * Filter which FacturaDatos to update
     */
    where?: FacturaDatosWhereInput
  }

  /**
   * FacturaDatos upsert
   */
  export type FacturaDatosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * The filter to search for the FacturaDatos to update in case it exists.
     */
    where: FacturaDatosWhereUniqueInput
    /**
     * In case the FacturaDatos found by the `where` argument doesn't exist, create a new FacturaDatos with this data.
     */
    create: XOR<FacturaDatosCreateInput, FacturaDatosUncheckedCreateInput>
    /**
     * In case the FacturaDatos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FacturaDatosUpdateInput, FacturaDatosUncheckedUpdateInput>
  }

  /**
   * FacturaDatos delete
   */
  export type FacturaDatosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
    /**
     * Filter which FacturaDatos to delete.
     */
    where: FacturaDatosWhereUniqueInput
  }

  /**
   * FacturaDatos deleteMany
   */
  export type FacturaDatosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FacturaDatos to delete
     */
    where?: FacturaDatosWhereInput
  }

  /**
   * FacturaDatos without action
   */
  export type FacturaDatosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FacturaDatos
     */
    select?: FacturaDatosSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FacturaDatosInclude<ExtArgs> | null
  }


  /**
   * Model CobranzaPago
   */

  export type AggregateCobranzaPago = {
    _count: CobranzaPagoCountAggregateOutputType | null
    _min: CobranzaPagoMinAggregateOutputType | null
    _max: CobranzaPagoMaxAggregateOutputType | null
  }

  export type CobranzaPagoMinAggregateOutputType = {
    id: string | null
    metodoPago: string | null
    fechaPago: string | null
    referencia: string | null
    viajeId: string | null
  }

  export type CobranzaPagoMaxAggregateOutputType = {
    id: string | null
    metodoPago: string | null
    fechaPago: string | null
    referencia: string | null
    viajeId: string | null
  }

  export type CobranzaPagoCountAggregateOutputType = {
    id: number
    metodoPago: number
    fechaPago: number
    referencia: number
    viajeId: number
    _all: number
  }


  export type CobranzaPagoMinAggregateInputType = {
    id?: true
    metodoPago?: true
    fechaPago?: true
    referencia?: true
    viajeId?: true
  }

  export type CobranzaPagoMaxAggregateInputType = {
    id?: true
    metodoPago?: true
    fechaPago?: true
    referencia?: true
    viajeId?: true
  }

  export type CobranzaPagoCountAggregateInputType = {
    id?: true
    metodoPago?: true
    fechaPago?: true
    referencia?: true
    viajeId?: true
    _all?: true
  }

  export type CobranzaPagoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CobranzaPago to aggregate.
     */
    where?: CobranzaPagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CobranzaPagos to fetch.
     */
    orderBy?: CobranzaPagoOrderByWithRelationInput | CobranzaPagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CobranzaPagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CobranzaPagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CobranzaPagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CobranzaPagos
    **/
    _count?: true | CobranzaPagoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CobranzaPagoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CobranzaPagoMaxAggregateInputType
  }

  export type GetCobranzaPagoAggregateType<T extends CobranzaPagoAggregateArgs> = {
        [P in keyof T & keyof AggregateCobranzaPago]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCobranzaPago[P]>
      : GetScalarType<T[P], AggregateCobranzaPago[P]>
  }




  export type CobranzaPagoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CobranzaPagoWhereInput
    orderBy?: CobranzaPagoOrderByWithAggregationInput | CobranzaPagoOrderByWithAggregationInput[]
    by: CobranzaPagoScalarFieldEnum[] | CobranzaPagoScalarFieldEnum
    having?: CobranzaPagoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CobranzaPagoCountAggregateInputType | true
    _min?: CobranzaPagoMinAggregateInputType
    _max?: CobranzaPagoMaxAggregateInputType
  }

  export type CobranzaPagoGroupByOutputType = {
    id: string
    metodoPago: string | null
    fechaPago: string | null
    referencia: string | null
    viajeId: string
    _count: CobranzaPagoCountAggregateOutputType | null
    _min: CobranzaPagoMinAggregateOutputType | null
    _max: CobranzaPagoMaxAggregateOutputType | null
  }

  type GetCobranzaPagoGroupByPayload<T extends CobranzaPagoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CobranzaPagoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CobranzaPagoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CobranzaPagoGroupByOutputType[P]>
            : GetScalarType<T[P], CobranzaPagoGroupByOutputType[P]>
        }
      >
    >


  export type CobranzaPagoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metodoPago?: boolean
    fechaPago?: boolean
    referencia?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cobranzaPago"]>

  export type CobranzaPagoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    metodoPago?: boolean
    fechaPago?: boolean
    referencia?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cobranzaPago"]>

  export type CobranzaPagoSelectScalar = {
    id?: boolean
    metodoPago?: boolean
    fechaPago?: boolean
    referencia?: boolean
    viajeId?: boolean
  }

  export type CobranzaPagoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type CobranzaPagoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $CobranzaPagoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CobranzaPago"
    objects: {
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      metodoPago: string | null
      fechaPago: string | null
      referencia: string | null
      viajeId: string
    }, ExtArgs["result"]["cobranzaPago"]>
    composites: {}
  }

  type CobranzaPagoGetPayload<S extends boolean | null | undefined | CobranzaPagoDefaultArgs> = $Result.GetResult<Prisma.$CobranzaPagoPayload, S>

  type CobranzaPagoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CobranzaPagoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CobranzaPagoCountAggregateInputType | true
    }

  export interface CobranzaPagoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CobranzaPago'], meta: { name: 'CobranzaPago' } }
    /**
     * Find zero or one CobranzaPago that matches the filter.
     * @param {CobranzaPagoFindUniqueArgs} args - Arguments to find a CobranzaPago
     * @example
     * // Get one CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CobranzaPagoFindUniqueArgs>(args: SelectSubset<T, CobranzaPagoFindUniqueArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CobranzaPago that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CobranzaPagoFindUniqueOrThrowArgs} args - Arguments to find a CobranzaPago
     * @example
     * // Get one CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CobranzaPagoFindUniqueOrThrowArgs>(args: SelectSubset<T, CobranzaPagoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CobranzaPago that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoFindFirstArgs} args - Arguments to find a CobranzaPago
     * @example
     * // Get one CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CobranzaPagoFindFirstArgs>(args?: SelectSubset<T, CobranzaPagoFindFirstArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CobranzaPago that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoFindFirstOrThrowArgs} args - Arguments to find a CobranzaPago
     * @example
     * // Get one CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CobranzaPagoFindFirstOrThrowArgs>(args?: SelectSubset<T, CobranzaPagoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CobranzaPagos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CobranzaPagos
     * const cobranzaPagos = await prisma.cobranzaPago.findMany()
     * 
     * // Get first 10 CobranzaPagos
     * const cobranzaPagos = await prisma.cobranzaPago.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cobranzaPagoWithIdOnly = await prisma.cobranzaPago.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CobranzaPagoFindManyArgs>(args?: SelectSubset<T, CobranzaPagoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CobranzaPago.
     * @param {CobranzaPagoCreateArgs} args - Arguments to create a CobranzaPago.
     * @example
     * // Create one CobranzaPago
     * const CobranzaPago = await prisma.cobranzaPago.create({
     *   data: {
     *     // ... data to create a CobranzaPago
     *   }
     * })
     * 
     */
    create<T extends CobranzaPagoCreateArgs>(args: SelectSubset<T, CobranzaPagoCreateArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CobranzaPagos.
     * @param {CobranzaPagoCreateManyArgs} args - Arguments to create many CobranzaPagos.
     * @example
     * // Create many CobranzaPagos
     * const cobranzaPago = await prisma.cobranzaPago.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CobranzaPagoCreateManyArgs>(args?: SelectSubset<T, CobranzaPagoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CobranzaPagos and returns the data saved in the database.
     * @param {CobranzaPagoCreateManyAndReturnArgs} args - Arguments to create many CobranzaPagos.
     * @example
     * // Create many CobranzaPagos
     * const cobranzaPago = await prisma.cobranzaPago.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CobranzaPagos and only return the `id`
     * const cobranzaPagoWithIdOnly = await prisma.cobranzaPago.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CobranzaPagoCreateManyAndReturnArgs>(args?: SelectSubset<T, CobranzaPagoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CobranzaPago.
     * @param {CobranzaPagoDeleteArgs} args - Arguments to delete one CobranzaPago.
     * @example
     * // Delete one CobranzaPago
     * const CobranzaPago = await prisma.cobranzaPago.delete({
     *   where: {
     *     // ... filter to delete one CobranzaPago
     *   }
     * })
     * 
     */
    delete<T extends CobranzaPagoDeleteArgs>(args: SelectSubset<T, CobranzaPagoDeleteArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CobranzaPago.
     * @param {CobranzaPagoUpdateArgs} args - Arguments to update one CobranzaPago.
     * @example
     * // Update one CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CobranzaPagoUpdateArgs>(args: SelectSubset<T, CobranzaPagoUpdateArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CobranzaPagos.
     * @param {CobranzaPagoDeleteManyArgs} args - Arguments to filter CobranzaPagos to delete.
     * @example
     * // Delete a few CobranzaPagos
     * const { count } = await prisma.cobranzaPago.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CobranzaPagoDeleteManyArgs>(args?: SelectSubset<T, CobranzaPagoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CobranzaPagos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CobranzaPagos
     * const cobranzaPago = await prisma.cobranzaPago.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CobranzaPagoUpdateManyArgs>(args: SelectSubset<T, CobranzaPagoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CobranzaPago.
     * @param {CobranzaPagoUpsertArgs} args - Arguments to update or create a CobranzaPago.
     * @example
     * // Update or create a CobranzaPago
     * const cobranzaPago = await prisma.cobranzaPago.upsert({
     *   create: {
     *     // ... data to create a CobranzaPago
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CobranzaPago we want to update
     *   }
     * })
     */
    upsert<T extends CobranzaPagoUpsertArgs>(args: SelectSubset<T, CobranzaPagoUpsertArgs<ExtArgs>>): Prisma__CobranzaPagoClient<$Result.GetResult<Prisma.$CobranzaPagoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CobranzaPagos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoCountArgs} args - Arguments to filter CobranzaPagos to count.
     * @example
     * // Count the number of CobranzaPagos
     * const count = await prisma.cobranzaPago.count({
     *   where: {
     *     // ... the filter for the CobranzaPagos we want to count
     *   }
     * })
    **/
    count<T extends CobranzaPagoCountArgs>(
      args?: Subset<T, CobranzaPagoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CobranzaPagoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CobranzaPago.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CobranzaPagoAggregateArgs>(args: Subset<T, CobranzaPagoAggregateArgs>): Prisma.PrismaPromise<GetCobranzaPagoAggregateType<T>>

    /**
     * Group by CobranzaPago.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CobranzaPagoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CobranzaPagoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CobranzaPagoGroupByArgs['orderBy'] }
        : { orderBy?: CobranzaPagoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CobranzaPagoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCobranzaPagoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CobranzaPago model
   */
  readonly fields: CobranzaPagoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CobranzaPago.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CobranzaPagoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CobranzaPago model
   */ 
  interface CobranzaPagoFieldRefs {
    readonly id: FieldRef<"CobranzaPago", 'String'>
    readonly metodoPago: FieldRef<"CobranzaPago", 'String'>
    readonly fechaPago: FieldRef<"CobranzaPago", 'String'>
    readonly referencia: FieldRef<"CobranzaPago", 'String'>
    readonly viajeId: FieldRef<"CobranzaPago", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CobranzaPago findUnique
   */
  export type CobranzaPagoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter, which CobranzaPago to fetch.
     */
    where: CobranzaPagoWhereUniqueInput
  }

  /**
   * CobranzaPago findUniqueOrThrow
   */
  export type CobranzaPagoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter, which CobranzaPago to fetch.
     */
    where: CobranzaPagoWhereUniqueInput
  }

  /**
   * CobranzaPago findFirst
   */
  export type CobranzaPagoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter, which CobranzaPago to fetch.
     */
    where?: CobranzaPagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CobranzaPagos to fetch.
     */
    orderBy?: CobranzaPagoOrderByWithRelationInput | CobranzaPagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CobranzaPagos.
     */
    cursor?: CobranzaPagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CobranzaPagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CobranzaPagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CobranzaPagos.
     */
    distinct?: CobranzaPagoScalarFieldEnum | CobranzaPagoScalarFieldEnum[]
  }

  /**
   * CobranzaPago findFirstOrThrow
   */
  export type CobranzaPagoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter, which CobranzaPago to fetch.
     */
    where?: CobranzaPagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CobranzaPagos to fetch.
     */
    orderBy?: CobranzaPagoOrderByWithRelationInput | CobranzaPagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CobranzaPagos.
     */
    cursor?: CobranzaPagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CobranzaPagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CobranzaPagos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CobranzaPagos.
     */
    distinct?: CobranzaPagoScalarFieldEnum | CobranzaPagoScalarFieldEnum[]
  }

  /**
   * CobranzaPago findMany
   */
  export type CobranzaPagoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter, which CobranzaPagos to fetch.
     */
    where?: CobranzaPagoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CobranzaPagos to fetch.
     */
    orderBy?: CobranzaPagoOrderByWithRelationInput | CobranzaPagoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CobranzaPagos.
     */
    cursor?: CobranzaPagoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CobranzaPagos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CobranzaPagos.
     */
    skip?: number
    distinct?: CobranzaPagoScalarFieldEnum | CobranzaPagoScalarFieldEnum[]
  }

  /**
   * CobranzaPago create
   */
  export type CobranzaPagoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * The data needed to create a CobranzaPago.
     */
    data: XOR<CobranzaPagoCreateInput, CobranzaPagoUncheckedCreateInput>
  }

  /**
   * CobranzaPago createMany
   */
  export type CobranzaPagoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CobranzaPagos.
     */
    data: CobranzaPagoCreateManyInput | CobranzaPagoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CobranzaPago createManyAndReturn
   */
  export type CobranzaPagoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CobranzaPagos.
     */
    data: CobranzaPagoCreateManyInput | CobranzaPagoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CobranzaPago update
   */
  export type CobranzaPagoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * The data needed to update a CobranzaPago.
     */
    data: XOR<CobranzaPagoUpdateInput, CobranzaPagoUncheckedUpdateInput>
    /**
     * Choose, which CobranzaPago to update.
     */
    where: CobranzaPagoWhereUniqueInput
  }

  /**
   * CobranzaPago updateMany
   */
  export type CobranzaPagoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CobranzaPagos.
     */
    data: XOR<CobranzaPagoUpdateManyMutationInput, CobranzaPagoUncheckedUpdateManyInput>
    /**
     * Filter which CobranzaPagos to update
     */
    where?: CobranzaPagoWhereInput
  }

  /**
   * CobranzaPago upsert
   */
  export type CobranzaPagoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * The filter to search for the CobranzaPago to update in case it exists.
     */
    where: CobranzaPagoWhereUniqueInput
    /**
     * In case the CobranzaPago found by the `where` argument doesn't exist, create a new CobranzaPago with this data.
     */
    create: XOR<CobranzaPagoCreateInput, CobranzaPagoUncheckedCreateInput>
    /**
     * In case the CobranzaPago was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CobranzaPagoUpdateInput, CobranzaPagoUncheckedUpdateInput>
  }

  /**
   * CobranzaPago delete
   */
  export type CobranzaPagoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
    /**
     * Filter which CobranzaPago to delete.
     */
    where: CobranzaPagoWhereUniqueInput
  }

  /**
   * CobranzaPago deleteMany
   */
  export type CobranzaPagoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CobranzaPagos to delete
     */
    where?: CobranzaPagoWhereInput
  }

  /**
   * CobranzaPago without action
   */
  export type CobranzaPagoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CobranzaPago
     */
    select?: CobranzaPagoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CobranzaPagoInclude<ExtArgs> | null
  }


  /**
   * Model GastoViaje
   */

  export type AggregateGastoViaje = {
    _count: GastoViajeCountAggregateOutputType | null
    _avg: GastoViajeAvgAggregateOutputType | null
    _sum: GastoViajeSumAggregateOutputType | null
    _min: GastoViajeMinAggregateOutputType | null
    _max: GastoViajeMaxAggregateOutputType | null
  }

  export type GastoViajeAvgAggregateOutputType = {
    monto: number | null
  }

  export type GastoViajeSumAggregateOutputType = {
    monto: number | null
  }

  export type GastoViajeMinAggregateOutputType = {
    id: string | null
    concepto: string | null
    monto: number | null
    fechaIso: Date | null
    createdAt: Date | null
    viajeId: string | null
  }

  export type GastoViajeMaxAggregateOutputType = {
    id: string | null
    concepto: string | null
    monto: number | null
    fechaIso: Date | null
    createdAt: Date | null
    viajeId: string | null
  }

  export type GastoViajeCountAggregateOutputType = {
    id: number
    concepto: number
    monto: number
    fechaIso: number
    createdAt: number
    viajeId: number
    _all: number
  }


  export type GastoViajeAvgAggregateInputType = {
    monto?: true
  }

  export type GastoViajeSumAggregateInputType = {
    monto?: true
  }

  export type GastoViajeMinAggregateInputType = {
    id?: true
    concepto?: true
    monto?: true
    fechaIso?: true
    createdAt?: true
    viajeId?: true
  }

  export type GastoViajeMaxAggregateInputType = {
    id?: true
    concepto?: true
    monto?: true
    fechaIso?: true
    createdAt?: true
    viajeId?: true
  }

  export type GastoViajeCountAggregateInputType = {
    id?: true
    concepto?: true
    monto?: true
    fechaIso?: true
    createdAt?: true
    viajeId?: true
    _all?: true
  }

  export type GastoViajeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GastoViaje to aggregate.
     */
    where?: GastoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GastoViajes to fetch.
     */
    orderBy?: GastoViajeOrderByWithRelationInput | GastoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GastoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GastoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GastoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GastoViajes
    **/
    _count?: true | GastoViajeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GastoViajeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GastoViajeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GastoViajeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GastoViajeMaxAggregateInputType
  }

  export type GetGastoViajeAggregateType<T extends GastoViajeAggregateArgs> = {
        [P in keyof T & keyof AggregateGastoViaje]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGastoViaje[P]>
      : GetScalarType<T[P], AggregateGastoViaje[P]>
  }




  export type GastoViajeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GastoViajeWhereInput
    orderBy?: GastoViajeOrderByWithAggregationInput | GastoViajeOrderByWithAggregationInput[]
    by: GastoViajeScalarFieldEnum[] | GastoViajeScalarFieldEnum
    having?: GastoViajeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GastoViajeCountAggregateInputType | true
    _avg?: GastoViajeAvgAggregateInputType
    _sum?: GastoViajeSumAggregateInputType
    _min?: GastoViajeMinAggregateInputType
    _max?: GastoViajeMaxAggregateInputType
  }

  export type GastoViajeGroupByOutputType = {
    id: string
    concepto: string
    monto: number
    fechaIso: Date
    createdAt: Date
    viajeId: string
    _count: GastoViajeCountAggregateOutputType | null
    _avg: GastoViajeAvgAggregateOutputType | null
    _sum: GastoViajeSumAggregateOutputType | null
    _min: GastoViajeMinAggregateOutputType | null
    _max: GastoViajeMaxAggregateOutputType | null
  }

  type GetGastoViajeGroupByPayload<T extends GastoViajeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GastoViajeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GastoViajeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GastoViajeGroupByOutputType[P]>
            : GetScalarType<T[P], GastoViajeGroupByOutputType[P]>
        }
      >
    >


  export type GastoViajeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    concepto?: boolean
    monto?: boolean
    fechaIso?: boolean
    createdAt?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gastoViaje"]>

  export type GastoViajeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    concepto?: boolean
    monto?: boolean
    fechaIso?: boolean
    createdAt?: boolean
    viajeId?: boolean
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gastoViaje"]>

  export type GastoViajeSelectScalar = {
    id?: boolean
    concepto?: boolean
    monto?: boolean
    fechaIso?: boolean
    createdAt?: boolean
    viajeId?: boolean
  }

  export type GastoViajeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }
  export type GastoViajeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    viaje?: boolean | ViajeDefaultArgs<ExtArgs>
  }

  export type $GastoViajePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GastoViaje"
    objects: {
      viaje: Prisma.$ViajePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      concepto: string
      monto: number
      fechaIso: Date
      createdAt: Date
      viajeId: string
    }, ExtArgs["result"]["gastoViaje"]>
    composites: {}
  }

  type GastoViajeGetPayload<S extends boolean | null | undefined | GastoViajeDefaultArgs> = $Result.GetResult<Prisma.$GastoViajePayload, S>

  type GastoViajeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<GastoViajeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: GastoViajeCountAggregateInputType | true
    }

  export interface GastoViajeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GastoViaje'], meta: { name: 'GastoViaje' } }
    /**
     * Find zero or one GastoViaje that matches the filter.
     * @param {GastoViajeFindUniqueArgs} args - Arguments to find a GastoViaje
     * @example
     * // Get one GastoViaje
     * const gastoViaje = await prisma.gastoViaje.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GastoViajeFindUniqueArgs>(args: SelectSubset<T, GastoViajeFindUniqueArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one GastoViaje that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {GastoViajeFindUniqueOrThrowArgs} args - Arguments to find a GastoViaje
     * @example
     * // Get one GastoViaje
     * const gastoViaje = await prisma.gastoViaje.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GastoViajeFindUniqueOrThrowArgs>(args: SelectSubset<T, GastoViajeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first GastoViaje that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeFindFirstArgs} args - Arguments to find a GastoViaje
     * @example
     * // Get one GastoViaje
     * const gastoViaje = await prisma.gastoViaje.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GastoViajeFindFirstArgs>(args?: SelectSubset<T, GastoViajeFindFirstArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first GastoViaje that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeFindFirstOrThrowArgs} args - Arguments to find a GastoViaje
     * @example
     * // Get one GastoViaje
     * const gastoViaje = await prisma.gastoViaje.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GastoViajeFindFirstOrThrowArgs>(args?: SelectSubset<T, GastoViajeFindFirstOrThrowArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more GastoViajes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GastoViajes
     * const gastoViajes = await prisma.gastoViaje.findMany()
     * 
     * // Get first 10 GastoViajes
     * const gastoViajes = await prisma.gastoViaje.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gastoViajeWithIdOnly = await prisma.gastoViaje.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GastoViajeFindManyArgs>(args?: SelectSubset<T, GastoViajeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a GastoViaje.
     * @param {GastoViajeCreateArgs} args - Arguments to create a GastoViaje.
     * @example
     * // Create one GastoViaje
     * const GastoViaje = await prisma.gastoViaje.create({
     *   data: {
     *     // ... data to create a GastoViaje
     *   }
     * })
     * 
     */
    create<T extends GastoViajeCreateArgs>(args: SelectSubset<T, GastoViajeCreateArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many GastoViajes.
     * @param {GastoViajeCreateManyArgs} args - Arguments to create many GastoViajes.
     * @example
     * // Create many GastoViajes
     * const gastoViaje = await prisma.gastoViaje.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GastoViajeCreateManyArgs>(args?: SelectSubset<T, GastoViajeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GastoViajes and returns the data saved in the database.
     * @param {GastoViajeCreateManyAndReturnArgs} args - Arguments to create many GastoViajes.
     * @example
     * // Create many GastoViajes
     * const gastoViaje = await prisma.gastoViaje.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GastoViajes and only return the `id`
     * const gastoViajeWithIdOnly = await prisma.gastoViaje.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GastoViajeCreateManyAndReturnArgs>(args?: SelectSubset<T, GastoViajeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a GastoViaje.
     * @param {GastoViajeDeleteArgs} args - Arguments to delete one GastoViaje.
     * @example
     * // Delete one GastoViaje
     * const GastoViaje = await prisma.gastoViaje.delete({
     *   where: {
     *     // ... filter to delete one GastoViaje
     *   }
     * })
     * 
     */
    delete<T extends GastoViajeDeleteArgs>(args: SelectSubset<T, GastoViajeDeleteArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one GastoViaje.
     * @param {GastoViajeUpdateArgs} args - Arguments to update one GastoViaje.
     * @example
     * // Update one GastoViaje
     * const gastoViaje = await prisma.gastoViaje.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GastoViajeUpdateArgs>(args: SelectSubset<T, GastoViajeUpdateArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more GastoViajes.
     * @param {GastoViajeDeleteManyArgs} args - Arguments to filter GastoViajes to delete.
     * @example
     * // Delete a few GastoViajes
     * const { count } = await prisma.gastoViaje.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GastoViajeDeleteManyArgs>(args?: SelectSubset<T, GastoViajeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GastoViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GastoViajes
     * const gastoViaje = await prisma.gastoViaje.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GastoViajeUpdateManyArgs>(args: SelectSubset<T, GastoViajeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one GastoViaje.
     * @param {GastoViajeUpsertArgs} args - Arguments to update or create a GastoViaje.
     * @example
     * // Update or create a GastoViaje
     * const gastoViaje = await prisma.gastoViaje.upsert({
     *   create: {
     *     // ... data to create a GastoViaje
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GastoViaje we want to update
     *   }
     * })
     */
    upsert<T extends GastoViajeUpsertArgs>(args: SelectSubset<T, GastoViajeUpsertArgs<ExtArgs>>): Prisma__GastoViajeClient<$Result.GetResult<Prisma.$GastoViajePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of GastoViajes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeCountArgs} args - Arguments to filter GastoViajes to count.
     * @example
     * // Count the number of GastoViajes
     * const count = await prisma.gastoViaje.count({
     *   where: {
     *     // ... the filter for the GastoViajes we want to count
     *   }
     * })
    **/
    count<T extends GastoViajeCountArgs>(
      args?: Subset<T, GastoViajeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GastoViajeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GastoViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GastoViajeAggregateArgs>(args: Subset<T, GastoViajeAggregateArgs>): Prisma.PrismaPromise<GetGastoViajeAggregateType<T>>

    /**
     * Group by GastoViaje.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GastoViajeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GastoViajeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GastoViajeGroupByArgs['orderBy'] }
        : { orderBy?: GastoViajeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GastoViajeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGastoViajeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GastoViaje model
   */
  readonly fields: GastoViajeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GastoViaje.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GastoViajeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    viaje<T extends ViajeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ViajeDefaultArgs<ExtArgs>>): Prisma__ViajeClient<$Result.GetResult<Prisma.$ViajePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GastoViaje model
   */ 
  interface GastoViajeFieldRefs {
    readonly id: FieldRef<"GastoViaje", 'String'>
    readonly concepto: FieldRef<"GastoViaje", 'String'>
    readonly monto: FieldRef<"GastoViaje", 'Float'>
    readonly fechaIso: FieldRef<"GastoViaje", 'DateTime'>
    readonly createdAt: FieldRef<"GastoViaje", 'DateTime'>
    readonly viajeId: FieldRef<"GastoViaje", 'String'>
  }
    

  // Custom InputTypes
  /**
   * GastoViaje findUnique
   */
  export type GastoViajeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter, which GastoViaje to fetch.
     */
    where: GastoViajeWhereUniqueInput
  }

  /**
   * GastoViaje findUniqueOrThrow
   */
  export type GastoViajeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter, which GastoViaje to fetch.
     */
    where: GastoViajeWhereUniqueInput
  }

  /**
   * GastoViaje findFirst
   */
  export type GastoViajeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter, which GastoViaje to fetch.
     */
    where?: GastoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GastoViajes to fetch.
     */
    orderBy?: GastoViajeOrderByWithRelationInput | GastoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GastoViajes.
     */
    cursor?: GastoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GastoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GastoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GastoViajes.
     */
    distinct?: GastoViajeScalarFieldEnum | GastoViajeScalarFieldEnum[]
  }

  /**
   * GastoViaje findFirstOrThrow
   */
  export type GastoViajeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter, which GastoViaje to fetch.
     */
    where?: GastoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GastoViajes to fetch.
     */
    orderBy?: GastoViajeOrderByWithRelationInput | GastoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GastoViajes.
     */
    cursor?: GastoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GastoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GastoViajes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GastoViajes.
     */
    distinct?: GastoViajeScalarFieldEnum | GastoViajeScalarFieldEnum[]
  }

  /**
   * GastoViaje findMany
   */
  export type GastoViajeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter, which GastoViajes to fetch.
     */
    where?: GastoViajeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GastoViajes to fetch.
     */
    orderBy?: GastoViajeOrderByWithRelationInput | GastoViajeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GastoViajes.
     */
    cursor?: GastoViajeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GastoViajes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GastoViajes.
     */
    skip?: number
    distinct?: GastoViajeScalarFieldEnum | GastoViajeScalarFieldEnum[]
  }

  /**
   * GastoViaje create
   */
  export type GastoViajeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * The data needed to create a GastoViaje.
     */
    data: XOR<GastoViajeCreateInput, GastoViajeUncheckedCreateInput>
  }

  /**
   * GastoViaje createMany
   */
  export type GastoViajeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GastoViajes.
     */
    data: GastoViajeCreateManyInput | GastoViajeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GastoViaje createManyAndReturn
   */
  export type GastoViajeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many GastoViajes.
     */
    data: GastoViajeCreateManyInput | GastoViajeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GastoViaje update
   */
  export type GastoViajeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * The data needed to update a GastoViaje.
     */
    data: XOR<GastoViajeUpdateInput, GastoViajeUncheckedUpdateInput>
    /**
     * Choose, which GastoViaje to update.
     */
    where: GastoViajeWhereUniqueInput
  }

  /**
   * GastoViaje updateMany
   */
  export type GastoViajeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GastoViajes.
     */
    data: XOR<GastoViajeUpdateManyMutationInput, GastoViajeUncheckedUpdateManyInput>
    /**
     * Filter which GastoViajes to update
     */
    where?: GastoViajeWhereInput
  }

  /**
   * GastoViaje upsert
   */
  export type GastoViajeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * The filter to search for the GastoViaje to update in case it exists.
     */
    where: GastoViajeWhereUniqueInput
    /**
     * In case the GastoViaje found by the `where` argument doesn't exist, create a new GastoViaje with this data.
     */
    create: XOR<GastoViajeCreateInput, GastoViajeUncheckedCreateInput>
    /**
     * In case the GastoViaje was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GastoViajeUpdateInput, GastoViajeUncheckedUpdateInput>
  }

  /**
   * GastoViaje delete
   */
  export type GastoViajeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
    /**
     * Filter which GastoViaje to delete.
     */
    where: GastoViajeWhereUniqueInput
  }

  /**
   * GastoViaje deleteMany
   */
  export type GastoViajeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GastoViajes to delete
     */
    where?: GastoViajeWhereInput
  }

  /**
   * GastoViaje without action
   */
  export type GastoViajeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GastoViaje
     */
    select?: GastoViajeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GastoViajeInclude<ExtArgs> | null
  }


  /**
   * Model Mantenimiento
   */

  export type AggregateMantenimiento = {
    _count: MantenimientoCountAggregateOutputType | null
    _avg: MantenimientoAvgAggregateOutputType | null
    _sum: MantenimientoSumAggregateOutputType | null
    _min: MantenimientoMinAggregateOutputType | null
    _max: MantenimientoMaxAggregateOutputType | null
  }

  export type MantenimientoAvgAggregateOutputType = {
    costo: number | null
  }

  export type MantenimientoSumAggregateOutputType = {
    costo: number | null
  }

  export type MantenimientoMinAggregateOutputType = {
    id: string | null
    fecha: string | null
    descripcion: string | null
    costo: number | null
    createdAt: Date | null
    vehiculoId: string | null
  }

  export type MantenimientoMaxAggregateOutputType = {
    id: string | null
    fecha: string | null
    descripcion: string | null
    costo: number | null
    createdAt: Date | null
    vehiculoId: string | null
  }

  export type MantenimientoCountAggregateOutputType = {
    id: number
    fecha: number
    descripcion: number
    costo: number
    createdAt: number
    vehiculoId: number
    _all: number
  }


  export type MantenimientoAvgAggregateInputType = {
    costo?: true
  }

  export type MantenimientoSumAggregateInputType = {
    costo?: true
  }

  export type MantenimientoMinAggregateInputType = {
    id?: true
    fecha?: true
    descripcion?: true
    costo?: true
    createdAt?: true
    vehiculoId?: true
  }

  export type MantenimientoMaxAggregateInputType = {
    id?: true
    fecha?: true
    descripcion?: true
    costo?: true
    createdAt?: true
    vehiculoId?: true
  }

  export type MantenimientoCountAggregateInputType = {
    id?: true
    fecha?: true
    descripcion?: true
    costo?: true
    createdAt?: true
    vehiculoId?: true
    _all?: true
  }

  export type MantenimientoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mantenimiento to aggregate.
     */
    where?: MantenimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mantenimientos to fetch.
     */
    orderBy?: MantenimientoOrderByWithRelationInput | MantenimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MantenimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mantenimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mantenimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Mantenimientos
    **/
    _count?: true | MantenimientoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MantenimientoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MantenimientoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MantenimientoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MantenimientoMaxAggregateInputType
  }

  export type GetMantenimientoAggregateType<T extends MantenimientoAggregateArgs> = {
        [P in keyof T & keyof AggregateMantenimiento]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMantenimiento[P]>
      : GetScalarType<T[P], AggregateMantenimiento[P]>
  }




  export type MantenimientoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MantenimientoWhereInput
    orderBy?: MantenimientoOrderByWithAggregationInput | MantenimientoOrderByWithAggregationInput[]
    by: MantenimientoScalarFieldEnum[] | MantenimientoScalarFieldEnum
    having?: MantenimientoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MantenimientoCountAggregateInputType | true
    _avg?: MantenimientoAvgAggregateInputType
    _sum?: MantenimientoSumAggregateInputType
    _min?: MantenimientoMinAggregateInputType
    _max?: MantenimientoMaxAggregateInputType
  }

  export type MantenimientoGroupByOutputType = {
    id: string
    fecha: string
    descripcion: string
    costo: number
    createdAt: Date
    vehiculoId: string
    _count: MantenimientoCountAggregateOutputType | null
    _avg: MantenimientoAvgAggregateOutputType | null
    _sum: MantenimientoSumAggregateOutputType | null
    _min: MantenimientoMinAggregateOutputType | null
    _max: MantenimientoMaxAggregateOutputType | null
  }

  type GetMantenimientoGroupByPayload<T extends MantenimientoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MantenimientoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MantenimientoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MantenimientoGroupByOutputType[P]>
            : GetScalarType<T[P], MantenimientoGroupByOutputType[P]>
        }
      >
    >


  export type MantenimientoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    descripcion?: boolean
    costo?: boolean
    createdAt?: boolean
    vehiculoId?: boolean
    vehiculo?: boolean | VehiculoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mantenimiento"]>

  export type MantenimientoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fecha?: boolean
    descripcion?: boolean
    costo?: boolean
    createdAt?: boolean
    vehiculoId?: boolean
    vehiculo?: boolean | VehiculoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mantenimiento"]>

  export type MantenimientoSelectScalar = {
    id?: boolean
    fecha?: boolean
    descripcion?: boolean
    costo?: boolean
    createdAt?: boolean
    vehiculoId?: boolean
  }

  export type MantenimientoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehiculo?: boolean | VehiculoDefaultArgs<ExtArgs>
  }
  export type MantenimientoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vehiculo?: boolean | VehiculoDefaultArgs<ExtArgs>
  }

  export type $MantenimientoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Mantenimiento"
    objects: {
      vehiculo: Prisma.$VehiculoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fecha: string
      descripcion: string
      costo: number
      createdAt: Date
      vehiculoId: string
    }, ExtArgs["result"]["mantenimiento"]>
    composites: {}
  }

  type MantenimientoGetPayload<S extends boolean | null | undefined | MantenimientoDefaultArgs> = $Result.GetResult<Prisma.$MantenimientoPayload, S>

  type MantenimientoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MantenimientoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MantenimientoCountAggregateInputType | true
    }

  export interface MantenimientoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Mantenimiento'], meta: { name: 'Mantenimiento' } }
    /**
     * Find zero or one Mantenimiento that matches the filter.
     * @param {MantenimientoFindUniqueArgs} args - Arguments to find a Mantenimiento
     * @example
     * // Get one Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MantenimientoFindUniqueArgs>(args: SelectSubset<T, MantenimientoFindUniqueArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Mantenimiento that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MantenimientoFindUniqueOrThrowArgs} args - Arguments to find a Mantenimiento
     * @example
     * // Get one Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MantenimientoFindUniqueOrThrowArgs>(args: SelectSubset<T, MantenimientoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Mantenimiento that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoFindFirstArgs} args - Arguments to find a Mantenimiento
     * @example
     * // Get one Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MantenimientoFindFirstArgs>(args?: SelectSubset<T, MantenimientoFindFirstArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Mantenimiento that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoFindFirstOrThrowArgs} args - Arguments to find a Mantenimiento
     * @example
     * // Get one Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MantenimientoFindFirstOrThrowArgs>(args?: SelectSubset<T, MantenimientoFindFirstOrThrowArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Mantenimientos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Mantenimientos
     * const mantenimientos = await prisma.mantenimiento.findMany()
     * 
     * // Get first 10 Mantenimientos
     * const mantenimientos = await prisma.mantenimiento.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mantenimientoWithIdOnly = await prisma.mantenimiento.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MantenimientoFindManyArgs>(args?: SelectSubset<T, MantenimientoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Mantenimiento.
     * @param {MantenimientoCreateArgs} args - Arguments to create a Mantenimiento.
     * @example
     * // Create one Mantenimiento
     * const Mantenimiento = await prisma.mantenimiento.create({
     *   data: {
     *     // ... data to create a Mantenimiento
     *   }
     * })
     * 
     */
    create<T extends MantenimientoCreateArgs>(args: SelectSubset<T, MantenimientoCreateArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Mantenimientos.
     * @param {MantenimientoCreateManyArgs} args - Arguments to create many Mantenimientos.
     * @example
     * // Create many Mantenimientos
     * const mantenimiento = await prisma.mantenimiento.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MantenimientoCreateManyArgs>(args?: SelectSubset<T, MantenimientoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Mantenimientos and returns the data saved in the database.
     * @param {MantenimientoCreateManyAndReturnArgs} args - Arguments to create many Mantenimientos.
     * @example
     * // Create many Mantenimientos
     * const mantenimiento = await prisma.mantenimiento.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Mantenimientos and only return the `id`
     * const mantenimientoWithIdOnly = await prisma.mantenimiento.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MantenimientoCreateManyAndReturnArgs>(args?: SelectSubset<T, MantenimientoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Mantenimiento.
     * @param {MantenimientoDeleteArgs} args - Arguments to delete one Mantenimiento.
     * @example
     * // Delete one Mantenimiento
     * const Mantenimiento = await prisma.mantenimiento.delete({
     *   where: {
     *     // ... filter to delete one Mantenimiento
     *   }
     * })
     * 
     */
    delete<T extends MantenimientoDeleteArgs>(args: SelectSubset<T, MantenimientoDeleteArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Mantenimiento.
     * @param {MantenimientoUpdateArgs} args - Arguments to update one Mantenimiento.
     * @example
     * // Update one Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MantenimientoUpdateArgs>(args: SelectSubset<T, MantenimientoUpdateArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Mantenimientos.
     * @param {MantenimientoDeleteManyArgs} args - Arguments to filter Mantenimientos to delete.
     * @example
     * // Delete a few Mantenimientos
     * const { count } = await prisma.mantenimiento.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MantenimientoDeleteManyArgs>(args?: SelectSubset<T, MantenimientoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mantenimientos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Mantenimientos
     * const mantenimiento = await prisma.mantenimiento.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MantenimientoUpdateManyArgs>(args: SelectSubset<T, MantenimientoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Mantenimiento.
     * @param {MantenimientoUpsertArgs} args - Arguments to update or create a Mantenimiento.
     * @example
     * // Update or create a Mantenimiento
     * const mantenimiento = await prisma.mantenimiento.upsert({
     *   create: {
     *     // ... data to create a Mantenimiento
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Mantenimiento we want to update
     *   }
     * })
     */
    upsert<T extends MantenimientoUpsertArgs>(args: SelectSubset<T, MantenimientoUpsertArgs<ExtArgs>>): Prisma__MantenimientoClient<$Result.GetResult<Prisma.$MantenimientoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Mantenimientos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoCountArgs} args - Arguments to filter Mantenimientos to count.
     * @example
     * // Count the number of Mantenimientos
     * const count = await prisma.mantenimiento.count({
     *   where: {
     *     // ... the filter for the Mantenimientos we want to count
     *   }
     * })
    **/
    count<T extends MantenimientoCountArgs>(
      args?: Subset<T, MantenimientoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MantenimientoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Mantenimiento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MantenimientoAggregateArgs>(args: Subset<T, MantenimientoAggregateArgs>): Prisma.PrismaPromise<GetMantenimientoAggregateType<T>>

    /**
     * Group by Mantenimiento.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MantenimientoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MantenimientoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MantenimientoGroupByArgs['orderBy'] }
        : { orderBy?: MantenimientoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MantenimientoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMantenimientoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Mantenimiento model
   */
  readonly fields: MantenimientoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Mantenimiento.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MantenimientoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vehiculo<T extends VehiculoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VehiculoDefaultArgs<ExtArgs>>): Prisma__VehiculoClient<$Result.GetResult<Prisma.$VehiculoPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Mantenimiento model
   */ 
  interface MantenimientoFieldRefs {
    readonly id: FieldRef<"Mantenimiento", 'String'>
    readonly fecha: FieldRef<"Mantenimiento", 'String'>
    readonly descripcion: FieldRef<"Mantenimiento", 'String'>
    readonly costo: FieldRef<"Mantenimiento", 'Float'>
    readonly createdAt: FieldRef<"Mantenimiento", 'DateTime'>
    readonly vehiculoId: FieldRef<"Mantenimiento", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Mantenimiento findUnique
   */
  export type MantenimientoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter, which Mantenimiento to fetch.
     */
    where: MantenimientoWhereUniqueInput
  }

  /**
   * Mantenimiento findUniqueOrThrow
   */
  export type MantenimientoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter, which Mantenimiento to fetch.
     */
    where: MantenimientoWhereUniqueInput
  }

  /**
   * Mantenimiento findFirst
   */
  export type MantenimientoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter, which Mantenimiento to fetch.
     */
    where?: MantenimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mantenimientos to fetch.
     */
    orderBy?: MantenimientoOrderByWithRelationInput | MantenimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mantenimientos.
     */
    cursor?: MantenimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mantenimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mantenimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mantenimientos.
     */
    distinct?: MantenimientoScalarFieldEnum | MantenimientoScalarFieldEnum[]
  }

  /**
   * Mantenimiento findFirstOrThrow
   */
  export type MantenimientoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter, which Mantenimiento to fetch.
     */
    where?: MantenimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mantenimientos to fetch.
     */
    orderBy?: MantenimientoOrderByWithRelationInput | MantenimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mantenimientos.
     */
    cursor?: MantenimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mantenimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mantenimientos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mantenimientos.
     */
    distinct?: MantenimientoScalarFieldEnum | MantenimientoScalarFieldEnum[]
  }

  /**
   * Mantenimiento findMany
   */
  export type MantenimientoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter, which Mantenimientos to fetch.
     */
    where?: MantenimientoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mantenimientos to fetch.
     */
    orderBy?: MantenimientoOrderByWithRelationInput | MantenimientoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Mantenimientos.
     */
    cursor?: MantenimientoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mantenimientos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mantenimientos.
     */
    skip?: number
    distinct?: MantenimientoScalarFieldEnum | MantenimientoScalarFieldEnum[]
  }

  /**
   * Mantenimiento create
   */
  export type MantenimientoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * The data needed to create a Mantenimiento.
     */
    data: XOR<MantenimientoCreateInput, MantenimientoUncheckedCreateInput>
  }

  /**
   * Mantenimiento createMany
   */
  export type MantenimientoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Mantenimientos.
     */
    data: MantenimientoCreateManyInput | MantenimientoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mantenimiento createManyAndReturn
   */
  export type MantenimientoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Mantenimientos.
     */
    data: MantenimientoCreateManyInput | MantenimientoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Mantenimiento update
   */
  export type MantenimientoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * The data needed to update a Mantenimiento.
     */
    data: XOR<MantenimientoUpdateInput, MantenimientoUncheckedUpdateInput>
    /**
     * Choose, which Mantenimiento to update.
     */
    where: MantenimientoWhereUniqueInput
  }

  /**
   * Mantenimiento updateMany
   */
  export type MantenimientoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Mantenimientos.
     */
    data: XOR<MantenimientoUpdateManyMutationInput, MantenimientoUncheckedUpdateManyInput>
    /**
     * Filter which Mantenimientos to update
     */
    where?: MantenimientoWhereInput
  }

  /**
   * Mantenimiento upsert
   */
  export type MantenimientoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * The filter to search for the Mantenimiento to update in case it exists.
     */
    where: MantenimientoWhereUniqueInput
    /**
     * In case the Mantenimiento found by the `where` argument doesn't exist, create a new Mantenimiento with this data.
     */
    create: XOR<MantenimientoCreateInput, MantenimientoUncheckedCreateInput>
    /**
     * In case the Mantenimiento was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MantenimientoUpdateInput, MantenimientoUncheckedUpdateInput>
  }

  /**
   * Mantenimiento delete
   */
  export type MantenimientoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
    /**
     * Filter which Mantenimiento to delete.
     */
    where: MantenimientoWhereUniqueInput
  }

  /**
   * Mantenimiento deleteMany
   */
  export type MantenimientoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mantenimientos to delete
     */
    where?: MantenimientoWhereInput
  }

  /**
   * Mantenimiento without action
   */
  export type MantenimientoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mantenimiento
     */
    select?: MantenimientoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MantenimientoInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UsuarioScalarFieldEnum: {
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

  export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


  export const VehiculoScalarFieldEnum: {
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

  export type VehiculoScalarFieldEnum = (typeof VehiculoScalarFieldEnum)[keyof typeof VehiculoScalarFieldEnum]


  export const OperadorScalarFieldEnum: {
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

  export type OperadorScalarFieldEnum = (typeof OperadorScalarFieldEnum)[keyof typeof OperadorScalarFieldEnum]


  export const ClienteScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    rfc: 'rfc',
    direccionFiscal: 'direccionFiscal',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ClienteScalarFieldEnum = (typeof ClienteScalarFieldEnum)[keyof typeof ClienteScalarFieldEnum]


  export const ViajeScalarFieldEnum: {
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

  export type ViajeScalarFieldEnum = (typeof ViajeScalarFieldEnum)[keyof typeof ViajeScalarFieldEnum]


  export const RecoleccionSeguimientoScalarFieldEnum: {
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

  export type RecoleccionSeguimientoScalarFieldEnum = (typeof RecoleccionSeguimientoScalarFieldEnum)[keyof typeof RecoleccionSeguimientoScalarFieldEnum]


  export const ComentarioViajeScalarFieldEnum: {
    id: 'id',
    mensaje: 'mensaje',
    fechaIso: 'fechaIso',
    autorId: 'autorId',
    viajeId: 'viajeId'
  };

  export type ComentarioViajeScalarFieldEnum = (typeof ComentarioViajeScalarFieldEnum)[keyof typeof ComentarioViajeScalarFieldEnum]


  export const ArchivoViajeScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    mime: 'mime',
    base64: 'base64',
    categoria: 'categoria',
    viajeId: 'viajeId'
  };

  export type ArchivoViajeScalarFieldEnum = (typeof ArchivoViajeScalarFieldEnum)[keyof typeof ArchivoViajeScalarFieldEnum]


  export const FacturaDatosScalarFieldEnum: {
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

  export type FacturaDatosScalarFieldEnum = (typeof FacturaDatosScalarFieldEnum)[keyof typeof FacturaDatosScalarFieldEnum]


  export const CobranzaPagoScalarFieldEnum: {
    id: 'id',
    metodoPago: 'metodoPago',
    fechaPago: 'fechaPago',
    referencia: 'referencia',
    viajeId: 'viajeId'
  };

  export type CobranzaPagoScalarFieldEnum = (typeof CobranzaPagoScalarFieldEnum)[keyof typeof CobranzaPagoScalarFieldEnum]


  export const GastoViajeScalarFieldEnum: {
    id: 'id',
    concepto: 'concepto',
    monto: 'monto',
    fechaIso: 'fechaIso',
    createdAt: 'createdAt',
    viajeId: 'viajeId'
  };

  export type GastoViajeScalarFieldEnum = (typeof GastoViajeScalarFieldEnum)[keyof typeof GastoViajeScalarFieldEnum]


  export const MantenimientoScalarFieldEnum: {
    id: 'id',
    fecha: 'fecha',
    descripcion: 'descripcion',
    costo: 'costo',
    createdAt: 'createdAt',
    vehiculoId: 'vehiculoId'
  };

  export type MantenimientoScalarFieldEnum = (typeof MantenimientoScalarFieldEnum)[keyof typeof MantenimientoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type UsuarioWhereInput = {
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    id?: StringFilter<"Usuario"> | string
    email?: StringFilter<"Usuario"> | string
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    puesto?: StringNullableFilter<"Usuario"> | string | null
    activo?: BoolFilter<"Usuario"> | boolean
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    viajesCreados?: ViajeListRelationFilter
    comentarios?: ComentarioViajeListRelationFilter
  }

  export type UsuarioOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    password?: SortOrder
    puesto?: SortOrderInput | SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    viajesCreados?: ViajeOrderByRelationAggregateInput
    comentarios?: ComentarioViajeOrderByRelationAggregateInput
  }

  export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UsuarioWhereInput | UsuarioWhereInput[]
    OR?: UsuarioWhereInput[]
    NOT?: UsuarioWhereInput | UsuarioWhereInput[]
    nombre?: StringFilter<"Usuario"> | string
    apellido?: StringFilter<"Usuario"> | string
    password?: StringFilter<"Usuario"> | string
    puesto?: StringNullableFilter<"Usuario"> | string | null
    activo?: BoolFilter<"Usuario"> | boolean
    createdAt?: DateTimeFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeFilter<"Usuario"> | Date | string
    viajesCreados?: ViajeListRelationFilter
    comentarios?: ComentarioViajeListRelationFilter
  }, "id" | "email">

  export type UsuarioOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    password?: SortOrder
    puesto?: SortOrderInput | SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UsuarioCountOrderByAggregateInput
    _max?: UsuarioMaxOrderByAggregateInput
    _min?: UsuarioMinOrderByAggregateInput
  }

  export type UsuarioScalarWhereWithAggregatesInput = {
    AND?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    OR?: UsuarioScalarWhereWithAggregatesInput[]
    NOT?: UsuarioScalarWhereWithAggregatesInput | UsuarioScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Usuario"> | string
    email?: StringWithAggregatesFilter<"Usuario"> | string
    nombre?: StringWithAggregatesFilter<"Usuario"> | string
    apellido?: StringWithAggregatesFilter<"Usuario"> | string
    password?: StringWithAggregatesFilter<"Usuario"> | string
    puesto?: StringNullableWithAggregatesFilter<"Usuario"> | string | null
    activo?: BoolWithAggregatesFilter<"Usuario"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Usuario"> | Date | string
  }

  export type VehiculoWhereInput = {
    AND?: VehiculoWhereInput | VehiculoWhereInput[]
    OR?: VehiculoWhereInput[]
    NOT?: VehiculoWhereInput | VehiculoWhereInput[]
    id?: StringFilter<"Vehiculo"> | string
    numeroEconomico?: StringFilter<"Vehiculo"> | string
    placas?: StringFilter<"Vehiculo"> | string
    tipo?: StringFilter<"Vehiculo"> | string
    tipoCaja?: StringNullableFilter<"Vehiculo"> | string | null
    vencimientoSeguro?: StringNullableFilter<"Vehiculo"> | string | null
    aseguradora?: StringNullableFilter<"Vehiculo"> | string | null
    polizaSeguro?: StringNullableFilter<"Vehiculo"> | string | null
    folioVerificacion?: StringNullableFilter<"Vehiculo"> | string | null
    vencimientoVerificacion?: StringNullableFilter<"Vehiculo"> | string | null
    createdAt?: DateTimeFilter<"Vehiculo"> | Date | string
    updatedAt?: DateTimeFilter<"Vehiculo"> | Date | string
    mantenimientos?: MantenimientoListRelationFilter
  }

  export type VehiculoOrderByWithRelationInput = {
    id?: SortOrder
    numeroEconomico?: SortOrder
    placas?: SortOrder
    tipo?: SortOrder
    tipoCaja?: SortOrderInput | SortOrder
    vencimientoSeguro?: SortOrderInput | SortOrder
    aseguradora?: SortOrderInput | SortOrder
    polizaSeguro?: SortOrderInput | SortOrder
    folioVerificacion?: SortOrderInput | SortOrder
    vencimientoVerificacion?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    mantenimientos?: MantenimientoOrderByRelationAggregateInput
  }

  export type VehiculoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    numeroEconomico?: string
    placas?: string
    AND?: VehiculoWhereInput | VehiculoWhereInput[]
    OR?: VehiculoWhereInput[]
    NOT?: VehiculoWhereInput | VehiculoWhereInput[]
    tipo?: StringFilter<"Vehiculo"> | string
    tipoCaja?: StringNullableFilter<"Vehiculo"> | string | null
    vencimientoSeguro?: StringNullableFilter<"Vehiculo"> | string | null
    aseguradora?: StringNullableFilter<"Vehiculo"> | string | null
    polizaSeguro?: StringNullableFilter<"Vehiculo"> | string | null
    folioVerificacion?: StringNullableFilter<"Vehiculo"> | string | null
    vencimientoVerificacion?: StringNullableFilter<"Vehiculo"> | string | null
    createdAt?: DateTimeFilter<"Vehiculo"> | Date | string
    updatedAt?: DateTimeFilter<"Vehiculo"> | Date | string
    mantenimientos?: MantenimientoListRelationFilter
  }, "id" | "numeroEconomico" | "placas">

  export type VehiculoOrderByWithAggregationInput = {
    id?: SortOrder
    numeroEconomico?: SortOrder
    placas?: SortOrder
    tipo?: SortOrder
    tipoCaja?: SortOrderInput | SortOrder
    vencimientoSeguro?: SortOrderInput | SortOrder
    aseguradora?: SortOrderInput | SortOrder
    polizaSeguro?: SortOrderInput | SortOrder
    folioVerificacion?: SortOrderInput | SortOrder
    vencimientoVerificacion?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VehiculoCountOrderByAggregateInput
    _max?: VehiculoMaxOrderByAggregateInput
    _min?: VehiculoMinOrderByAggregateInput
  }

  export type VehiculoScalarWhereWithAggregatesInput = {
    AND?: VehiculoScalarWhereWithAggregatesInput | VehiculoScalarWhereWithAggregatesInput[]
    OR?: VehiculoScalarWhereWithAggregatesInput[]
    NOT?: VehiculoScalarWhereWithAggregatesInput | VehiculoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Vehiculo"> | string
    numeroEconomico?: StringWithAggregatesFilter<"Vehiculo"> | string
    placas?: StringWithAggregatesFilter<"Vehiculo"> | string
    tipo?: StringWithAggregatesFilter<"Vehiculo"> | string
    tipoCaja?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    vencimientoSeguro?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    aseguradora?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    polizaSeguro?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    folioVerificacion?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    vencimientoVerificacion?: StringNullableWithAggregatesFilter<"Vehiculo"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Vehiculo"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Vehiculo"> | Date | string
  }

  export type OperadorWhereInput = {
    AND?: OperadorWhereInput | OperadorWhereInput[]
    OR?: OperadorWhereInput[]
    NOT?: OperadorWhereInput | OperadorWhereInput[]
    id?: StringFilter<"Operador"> | string
    nombre?: StringFilter<"Operador"> | string
    apellidoPaterno?: StringFilter<"Operador"> | string
    apellidoMaterno?: StringFilter<"Operador"> | string
    rfc?: StringFilter<"Operador"> | string
    curp?: StringFilter<"Operador"> | string
    nss?: StringFilter<"Operador"> | string
    infonavit?: StringNullableFilter<"Operador"> | string | null
    fechaIngreso?: StringFilter<"Operador"> | string
    salarioDiario?: FloatFilter<"Operador"> | number
    tipoContrato?: StringFilter<"Operador"> | string
    rol?: StringFilter<"Operador"> | string
    estatus?: StringFilter<"Operador"> | string
    folioAptoMedico?: StringNullableFilter<"Operador"> | string | null
    vencimientoAptoMedico?: StringNullableFilter<"Operador"> | string | null
    folioLicencia?: StringNullableFilter<"Operador"> | string | null
    vencimientoLicencia?: StringNullableFilter<"Operador"> | string | null
    createdAt?: DateTimeFilter<"Operador"> | Date | string
    updatedAt?: DateTimeFilter<"Operador"> | Date | string
  }

  export type OperadorOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellidoPaterno?: SortOrder
    apellidoMaterno?: SortOrder
    rfc?: SortOrder
    curp?: SortOrder
    nss?: SortOrder
    infonavit?: SortOrderInput | SortOrder
    fechaIngreso?: SortOrder
    salarioDiario?: SortOrder
    tipoContrato?: SortOrder
    rol?: SortOrder
    estatus?: SortOrder
    folioAptoMedico?: SortOrderInput | SortOrder
    vencimientoAptoMedico?: SortOrderInput | SortOrder
    folioLicencia?: SortOrderInput | SortOrder
    vencimientoLicencia?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OperadorWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    rfc?: string
    curp?: string
    AND?: OperadorWhereInput | OperadorWhereInput[]
    OR?: OperadorWhereInput[]
    NOT?: OperadorWhereInput | OperadorWhereInput[]
    nombre?: StringFilter<"Operador"> | string
    apellidoPaterno?: StringFilter<"Operador"> | string
    apellidoMaterno?: StringFilter<"Operador"> | string
    nss?: StringFilter<"Operador"> | string
    infonavit?: StringNullableFilter<"Operador"> | string | null
    fechaIngreso?: StringFilter<"Operador"> | string
    salarioDiario?: FloatFilter<"Operador"> | number
    tipoContrato?: StringFilter<"Operador"> | string
    rol?: StringFilter<"Operador"> | string
    estatus?: StringFilter<"Operador"> | string
    folioAptoMedico?: StringNullableFilter<"Operador"> | string | null
    vencimientoAptoMedico?: StringNullableFilter<"Operador"> | string | null
    folioLicencia?: StringNullableFilter<"Operador"> | string | null
    vencimientoLicencia?: StringNullableFilter<"Operador"> | string | null
    createdAt?: DateTimeFilter<"Operador"> | Date | string
    updatedAt?: DateTimeFilter<"Operador"> | Date | string
  }, "id" | "rfc" | "curp">

  export type OperadorOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellidoPaterno?: SortOrder
    apellidoMaterno?: SortOrder
    rfc?: SortOrder
    curp?: SortOrder
    nss?: SortOrder
    infonavit?: SortOrderInput | SortOrder
    fechaIngreso?: SortOrder
    salarioDiario?: SortOrder
    tipoContrato?: SortOrder
    rol?: SortOrder
    estatus?: SortOrder
    folioAptoMedico?: SortOrderInput | SortOrder
    vencimientoAptoMedico?: SortOrderInput | SortOrder
    folioLicencia?: SortOrderInput | SortOrder
    vencimientoLicencia?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OperadorCountOrderByAggregateInput
    _avg?: OperadorAvgOrderByAggregateInput
    _max?: OperadorMaxOrderByAggregateInput
    _min?: OperadorMinOrderByAggregateInput
    _sum?: OperadorSumOrderByAggregateInput
  }

  export type OperadorScalarWhereWithAggregatesInput = {
    AND?: OperadorScalarWhereWithAggregatesInput | OperadorScalarWhereWithAggregatesInput[]
    OR?: OperadorScalarWhereWithAggregatesInput[]
    NOT?: OperadorScalarWhereWithAggregatesInput | OperadorScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Operador"> | string
    nombre?: StringWithAggregatesFilter<"Operador"> | string
    apellidoPaterno?: StringWithAggregatesFilter<"Operador"> | string
    apellidoMaterno?: StringWithAggregatesFilter<"Operador"> | string
    rfc?: StringWithAggregatesFilter<"Operador"> | string
    curp?: StringWithAggregatesFilter<"Operador"> | string
    nss?: StringWithAggregatesFilter<"Operador"> | string
    infonavit?: StringNullableWithAggregatesFilter<"Operador"> | string | null
    fechaIngreso?: StringWithAggregatesFilter<"Operador"> | string
    salarioDiario?: FloatWithAggregatesFilter<"Operador"> | number
    tipoContrato?: StringWithAggregatesFilter<"Operador"> | string
    rol?: StringWithAggregatesFilter<"Operador"> | string
    estatus?: StringWithAggregatesFilter<"Operador"> | string
    folioAptoMedico?: StringNullableWithAggregatesFilter<"Operador"> | string | null
    vencimientoAptoMedico?: StringNullableWithAggregatesFilter<"Operador"> | string | null
    folioLicencia?: StringNullableWithAggregatesFilter<"Operador"> | string | null
    vencimientoLicencia?: StringNullableWithAggregatesFilter<"Operador"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Operador"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Operador"> | Date | string
  }

  export type ClienteWhereInput = {
    AND?: ClienteWhereInput | ClienteWhereInput[]
    OR?: ClienteWhereInput[]
    NOT?: ClienteWhereInput | ClienteWhereInput[]
    id?: StringFilter<"Cliente"> | string
    nombre?: StringFilter<"Cliente"> | string
    rfc?: StringNullableFilter<"Cliente"> | string | null
    direccionFiscal?: StringNullableFilter<"Cliente"> | string | null
    createdAt?: DateTimeFilter<"Cliente"> | Date | string
    updatedAt?: DateTimeFilter<"Cliente"> | Date | string
    viajes?: ViajeListRelationFilter
  }

  export type ClienteOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    rfc?: SortOrderInput | SortOrder
    direccionFiscal?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    viajes?: ViajeOrderByRelationAggregateInput
  }

  export type ClienteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nombre?: string
    AND?: ClienteWhereInput | ClienteWhereInput[]
    OR?: ClienteWhereInput[]
    NOT?: ClienteWhereInput | ClienteWhereInput[]
    rfc?: StringNullableFilter<"Cliente"> | string | null
    direccionFiscal?: StringNullableFilter<"Cliente"> | string | null
    createdAt?: DateTimeFilter<"Cliente"> | Date | string
    updatedAt?: DateTimeFilter<"Cliente"> | Date | string
    viajes?: ViajeListRelationFilter
  }, "id" | "nombre">

  export type ClienteOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    rfc?: SortOrderInput | SortOrder
    direccionFiscal?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ClienteCountOrderByAggregateInput
    _max?: ClienteMaxOrderByAggregateInput
    _min?: ClienteMinOrderByAggregateInput
  }

  export type ClienteScalarWhereWithAggregatesInput = {
    AND?: ClienteScalarWhereWithAggregatesInput | ClienteScalarWhereWithAggregatesInput[]
    OR?: ClienteScalarWhereWithAggregatesInput[]
    NOT?: ClienteScalarWhereWithAggregatesInput | ClienteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Cliente"> | string
    nombre?: StringWithAggregatesFilter<"Cliente"> | string
    rfc?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    direccionFiscal?: StringNullableWithAggregatesFilter<"Cliente"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Cliente"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Cliente"> | Date | string
  }

  export type ViajeWhereInput = {
    AND?: ViajeWhereInput | ViajeWhereInput[]
    OR?: ViajeWhereInput[]
    NOT?: ViajeWhereInput | ViajeWhereInput[]
    id?: StringFilter<"Viaje"> | string
    nombre?: StringFilter<"Viaje"> | string
    unidad?: StringFilter<"Viaje"> | string
    operador?: StringFilter<"Viaje"> | string
    servicio?: StringFilter<"Viaje"> | string
    ruta?: StringFilter<"Viaje"> | string
    nota?: StringNullableFilter<"Viaje"> | string | null
    estatus?: StringFilter<"Viaje"> | string
    createdAt?: DateTimeFilter<"Viaje"> | Date | string
    updatedAt?: DateTimeFilter<"Viaje"> | Date | string
    etaCarga?: StringFilter<"Viaje"> | string
    llegadaCarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoCarga?: StringNullableFilter<"Viaje"> | string | null
    horaCarga?: StringNullableFilter<"Viaje"> | string | null
    salidaCarga?: StringNullableFilter<"Viaje"> | string | null
    etaDescarga?: StringNullableFilter<"Viaje"> | string | null
    llegadaDescarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoDescarga?: StringNullableFilter<"Viaje"> | string | null
    horaDescarga?: StringNullableFilter<"Viaje"> | string | null
    salidaDescarga?: StringNullableFilter<"Viaje"> | string | null
    referencia?: StringNullableFilter<"Viaje"> | string | null
    observaciones?: StringNullableFilter<"Viaje"> | string | null
    cliente?: StringNullableFilter<"Viaje"> | string | null
    clienteId?: StringNullableFilter<"Viaje"> | string | null
    costoServicio?: FloatFilter<"Viaje"> | number
    cobranzaTerminada?: BoolFilter<"Viaje"> | boolean
    creadorId?: StringFilter<"Viaje"> | string
    creador?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    clienteRel?: XOR<ClienteNullableRelationFilter, ClienteWhereInput> | null
    seguimientos?: RecoleccionSeguimientoListRelationFilter
    comentarios?: ComentarioViajeListRelationFilter
    archivos?: ArchivoViajeListRelationFilter
    gastosViaje?: GastoViajeListRelationFilter
    facturaDatos?: XOR<FacturaDatosNullableRelationFilter, FacturaDatosWhereInput> | null
    cobranzaPago?: XOR<CobranzaPagoNullableRelationFilter, CobranzaPagoWhereInput> | null
  }

  export type ViajeOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    unidad?: SortOrder
    operador?: SortOrder
    servicio?: SortOrder
    ruta?: SortOrder
    nota?: SortOrderInput | SortOrder
    estatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrderInput | SortOrder
    ingresoCarga?: SortOrderInput | SortOrder
    horaCarga?: SortOrderInput | SortOrder
    salidaCarga?: SortOrderInput | SortOrder
    etaDescarga?: SortOrderInput | SortOrder
    llegadaDescarga?: SortOrderInput | SortOrder
    ingresoDescarga?: SortOrderInput | SortOrder
    horaDescarga?: SortOrderInput | SortOrder
    salidaDescarga?: SortOrderInput | SortOrder
    referencia?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    cliente?: SortOrderInput | SortOrder
    clienteId?: SortOrderInput | SortOrder
    costoServicio?: SortOrder
    cobranzaTerminada?: SortOrder
    creadorId?: SortOrder
    creador?: UsuarioOrderByWithRelationInput
    clienteRel?: ClienteOrderByWithRelationInput
    seguimientos?: RecoleccionSeguimientoOrderByRelationAggregateInput
    comentarios?: ComentarioViajeOrderByRelationAggregateInput
    archivos?: ArchivoViajeOrderByRelationAggregateInput
    gastosViaje?: GastoViajeOrderByRelationAggregateInput
    facturaDatos?: FacturaDatosOrderByWithRelationInput
    cobranzaPago?: CobranzaPagoOrderByWithRelationInput
  }

  export type ViajeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ViajeWhereInput | ViajeWhereInput[]
    OR?: ViajeWhereInput[]
    NOT?: ViajeWhereInput | ViajeWhereInput[]
    nombre?: StringFilter<"Viaje"> | string
    unidad?: StringFilter<"Viaje"> | string
    operador?: StringFilter<"Viaje"> | string
    servicio?: StringFilter<"Viaje"> | string
    ruta?: StringFilter<"Viaje"> | string
    nota?: StringNullableFilter<"Viaje"> | string | null
    estatus?: StringFilter<"Viaje"> | string
    createdAt?: DateTimeFilter<"Viaje"> | Date | string
    updatedAt?: DateTimeFilter<"Viaje"> | Date | string
    etaCarga?: StringFilter<"Viaje"> | string
    llegadaCarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoCarga?: StringNullableFilter<"Viaje"> | string | null
    horaCarga?: StringNullableFilter<"Viaje"> | string | null
    salidaCarga?: StringNullableFilter<"Viaje"> | string | null
    etaDescarga?: StringNullableFilter<"Viaje"> | string | null
    llegadaDescarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoDescarga?: StringNullableFilter<"Viaje"> | string | null
    horaDescarga?: StringNullableFilter<"Viaje"> | string | null
    salidaDescarga?: StringNullableFilter<"Viaje"> | string | null
    referencia?: StringNullableFilter<"Viaje"> | string | null
    observaciones?: StringNullableFilter<"Viaje"> | string | null
    cliente?: StringNullableFilter<"Viaje"> | string | null
    clienteId?: StringNullableFilter<"Viaje"> | string | null
    costoServicio?: FloatFilter<"Viaje"> | number
    cobranzaTerminada?: BoolFilter<"Viaje"> | boolean
    creadorId?: StringFilter<"Viaje"> | string
    creador?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    clienteRel?: XOR<ClienteNullableRelationFilter, ClienteWhereInput> | null
    seguimientos?: RecoleccionSeguimientoListRelationFilter
    comentarios?: ComentarioViajeListRelationFilter
    archivos?: ArchivoViajeListRelationFilter
    gastosViaje?: GastoViajeListRelationFilter
    facturaDatos?: XOR<FacturaDatosNullableRelationFilter, FacturaDatosWhereInput> | null
    cobranzaPago?: XOR<CobranzaPagoNullableRelationFilter, CobranzaPagoWhereInput> | null
  }, "id">

  export type ViajeOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    unidad?: SortOrder
    operador?: SortOrder
    servicio?: SortOrder
    ruta?: SortOrder
    nota?: SortOrderInput | SortOrder
    estatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrderInput | SortOrder
    ingresoCarga?: SortOrderInput | SortOrder
    horaCarga?: SortOrderInput | SortOrder
    salidaCarga?: SortOrderInput | SortOrder
    etaDescarga?: SortOrderInput | SortOrder
    llegadaDescarga?: SortOrderInput | SortOrder
    ingresoDescarga?: SortOrderInput | SortOrder
    horaDescarga?: SortOrderInput | SortOrder
    salidaDescarga?: SortOrderInput | SortOrder
    referencia?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    cliente?: SortOrderInput | SortOrder
    clienteId?: SortOrderInput | SortOrder
    costoServicio?: SortOrder
    cobranzaTerminada?: SortOrder
    creadorId?: SortOrder
    _count?: ViajeCountOrderByAggregateInput
    _avg?: ViajeAvgOrderByAggregateInput
    _max?: ViajeMaxOrderByAggregateInput
    _min?: ViajeMinOrderByAggregateInput
    _sum?: ViajeSumOrderByAggregateInput
  }

  export type ViajeScalarWhereWithAggregatesInput = {
    AND?: ViajeScalarWhereWithAggregatesInput | ViajeScalarWhereWithAggregatesInput[]
    OR?: ViajeScalarWhereWithAggregatesInput[]
    NOT?: ViajeScalarWhereWithAggregatesInput | ViajeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Viaje"> | string
    nombre?: StringWithAggregatesFilter<"Viaje"> | string
    unidad?: StringWithAggregatesFilter<"Viaje"> | string
    operador?: StringWithAggregatesFilter<"Viaje"> | string
    servicio?: StringWithAggregatesFilter<"Viaje"> | string
    ruta?: StringWithAggregatesFilter<"Viaje"> | string
    nota?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    estatus?: StringWithAggregatesFilter<"Viaje"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Viaje"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Viaje"> | Date | string
    etaCarga?: StringWithAggregatesFilter<"Viaje"> | string
    llegadaCarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    ingresoCarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    horaCarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    salidaCarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    etaDescarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    llegadaDescarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    ingresoDescarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    horaDescarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    salidaDescarga?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    referencia?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    observaciones?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    cliente?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    clienteId?: StringNullableWithAggregatesFilter<"Viaje"> | string | null
    costoServicio?: FloatWithAggregatesFilter<"Viaje"> | number
    cobranzaTerminada?: BoolWithAggregatesFilter<"Viaje"> | boolean
    creadorId?: StringWithAggregatesFilter<"Viaje"> | string
  }

  export type RecoleccionSeguimientoWhereInput = {
    AND?: RecoleccionSeguimientoWhereInput | RecoleccionSeguimientoWhereInput[]
    OR?: RecoleccionSeguimientoWhereInput[]
    NOT?: RecoleccionSeguimientoWhereInput | RecoleccionSeguimientoWhereInput[]
    id?: StringFilter<"RecoleccionSeguimiento"> | string
    origen?: StringFilter<"RecoleccionSeguimiento"> | string
    destino?: StringFilter<"RecoleccionSeguimiento"> | string
    etaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    etaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    viajeId?: StringFilter<"RecoleccionSeguimiento"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type RecoleccionSeguimientoOrderByWithRelationInput = {
    id?: SortOrder
    origen?: SortOrder
    destino?: SortOrder
    etaCarga?: SortOrderInput | SortOrder
    llegadaCarga?: SortOrderInput | SortOrder
    ingresoCarga?: SortOrderInput | SortOrder
    horaCarga?: SortOrderInput | SortOrder
    salidaCarga?: SortOrderInput | SortOrder
    etaDescarga?: SortOrderInput | SortOrder
    llegadaDescarga?: SortOrderInput | SortOrder
    ingresoDescarga?: SortOrderInput | SortOrder
    horaDescarga?: SortOrderInput | SortOrder
    salidaDescarga?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    viaje?: ViajeOrderByWithRelationInput
  }

  export type RecoleccionSeguimientoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RecoleccionSeguimientoWhereInput | RecoleccionSeguimientoWhereInput[]
    OR?: RecoleccionSeguimientoWhereInput[]
    NOT?: RecoleccionSeguimientoWhereInput | RecoleccionSeguimientoWhereInput[]
    origen?: StringFilter<"RecoleccionSeguimiento"> | string
    destino?: StringFilter<"RecoleccionSeguimiento"> | string
    etaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    etaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    viajeId?: StringFilter<"RecoleccionSeguimiento"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id">

  export type RecoleccionSeguimientoOrderByWithAggregationInput = {
    id?: SortOrder
    origen?: SortOrder
    destino?: SortOrder
    etaCarga?: SortOrderInput | SortOrder
    llegadaCarga?: SortOrderInput | SortOrder
    ingresoCarga?: SortOrderInput | SortOrder
    horaCarga?: SortOrderInput | SortOrder
    salidaCarga?: SortOrderInput | SortOrder
    etaDescarga?: SortOrderInput | SortOrder
    llegadaDescarga?: SortOrderInput | SortOrder
    ingresoDescarga?: SortOrderInput | SortOrder
    horaDescarga?: SortOrderInput | SortOrder
    salidaDescarga?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    _count?: RecoleccionSeguimientoCountOrderByAggregateInput
    _max?: RecoleccionSeguimientoMaxOrderByAggregateInput
    _min?: RecoleccionSeguimientoMinOrderByAggregateInput
  }

  export type RecoleccionSeguimientoScalarWhereWithAggregatesInput = {
    AND?: RecoleccionSeguimientoScalarWhereWithAggregatesInput | RecoleccionSeguimientoScalarWhereWithAggregatesInput[]
    OR?: RecoleccionSeguimientoScalarWhereWithAggregatesInput[]
    NOT?: RecoleccionSeguimientoScalarWhereWithAggregatesInput | RecoleccionSeguimientoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RecoleccionSeguimiento"> | string
    origen?: StringWithAggregatesFilter<"RecoleccionSeguimiento"> | string
    destino?: StringWithAggregatesFilter<"RecoleccionSeguimiento"> | string
    etaCarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    llegadaCarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    ingresoCarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    horaCarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    salidaCarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    etaDescarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    llegadaDescarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    ingresoDescarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    horaDescarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    salidaDescarga?: StringNullableWithAggregatesFilter<"RecoleccionSeguimiento"> | string | null
    viajeId?: StringWithAggregatesFilter<"RecoleccionSeguimiento"> | string
  }

  export type ComentarioViajeWhereInput = {
    AND?: ComentarioViajeWhereInput | ComentarioViajeWhereInput[]
    OR?: ComentarioViajeWhereInput[]
    NOT?: ComentarioViajeWhereInput | ComentarioViajeWhereInput[]
    id?: StringFilter<"ComentarioViaje"> | string
    mensaje?: StringFilter<"ComentarioViaje"> | string
    fechaIso?: DateTimeFilter<"ComentarioViaje"> | Date | string
    autorId?: StringFilter<"ComentarioViaje"> | string
    viajeId?: StringFilter<"ComentarioViaje"> | string
    autor?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type ComentarioViajeOrderByWithRelationInput = {
    id?: SortOrder
    mensaje?: SortOrder
    fechaIso?: SortOrder
    autorId?: SortOrder
    viajeId?: SortOrder
    autor?: UsuarioOrderByWithRelationInput
    viaje?: ViajeOrderByWithRelationInput
  }

  export type ComentarioViajeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ComentarioViajeWhereInput | ComentarioViajeWhereInput[]
    OR?: ComentarioViajeWhereInput[]
    NOT?: ComentarioViajeWhereInput | ComentarioViajeWhereInput[]
    mensaje?: StringFilter<"ComentarioViaje"> | string
    fechaIso?: DateTimeFilter<"ComentarioViaje"> | Date | string
    autorId?: StringFilter<"ComentarioViaje"> | string
    viajeId?: StringFilter<"ComentarioViaje"> | string
    autor?: XOR<UsuarioRelationFilter, UsuarioWhereInput>
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id">

  export type ComentarioViajeOrderByWithAggregationInput = {
    id?: SortOrder
    mensaje?: SortOrder
    fechaIso?: SortOrder
    autorId?: SortOrder
    viajeId?: SortOrder
    _count?: ComentarioViajeCountOrderByAggregateInput
    _max?: ComentarioViajeMaxOrderByAggregateInput
    _min?: ComentarioViajeMinOrderByAggregateInput
  }

  export type ComentarioViajeScalarWhereWithAggregatesInput = {
    AND?: ComentarioViajeScalarWhereWithAggregatesInput | ComentarioViajeScalarWhereWithAggregatesInput[]
    OR?: ComentarioViajeScalarWhereWithAggregatesInput[]
    NOT?: ComentarioViajeScalarWhereWithAggregatesInput | ComentarioViajeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ComentarioViaje"> | string
    mensaje?: StringWithAggregatesFilter<"ComentarioViaje"> | string
    fechaIso?: DateTimeWithAggregatesFilter<"ComentarioViaje"> | Date | string
    autorId?: StringWithAggregatesFilter<"ComentarioViaje"> | string
    viajeId?: StringWithAggregatesFilter<"ComentarioViaje"> | string
  }

  export type ArchivoViajeWhereInput = {
    AND?: ArchivoViajeWhereInput | ArchivoViajeWhereInput[]
    OR?: ArchivoViajeWhereInput[]
    NOT?: ArchivoViajeWhereInput | ArchivoViajeWhereInput[]
    id?: StringFilter<"ArchivoViaje"> | string
    nombre?: StringFilter<"ArchivoViaje"> | string
    mime?: StringFilter<"ArchivoViaje"> | string
    base64?: StringFilter<"ArchivoViaje"> | string
    categoria?: StringFilter<"ArchivoViaje"> | string
    viajeId?: StringFilter<"ArchivoViaje"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type ArchivoViajeOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    mime?: SortOrder
    base64?: SortOrder
    categoria?: SortOrder
    viajeId?: SortOrder
    viaje?: ViajeOrderByWithRelationInput
  }

  export type ArchivoViajeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArchivoViajeWhereInput | ArchivoViajeWhereInput[]
    OR?: ArchivoViajeWhereInput[]
    NOT?: ArchivoViajeWhereInput | ArchivoViajeWhereInput[]
    nombre?: StringFilter<"ArchivoViaje"> | string
    mime?: StringFilter<"ArchivoViaje"> | string
    base64?: StringFilter<"ArchivoViaje"> | string
    categoria?: StringFilter<"ArchivoViaje"> | string
    viajeId?: StringFilter<"ArchivoViaje"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id">

  export type ArchivoViajeOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    mime?: SortOrder
    base64?: SortOrder
    categoria?: SortOrder
    viajeId?: SortOrder
    _count?: ArchivoViajeCountOrderByAggregateInput
    _max?: ArchivoViajeMaxOrderByAggregateInput
    _min?: ArchivoViajeMinOrderByAggregateInput
  }

  export type ArchivoViajeScalarWhereWithAggregatesInput = {
    AND?: ArchivoViajeScalarWhereWithAggregatesInput | ArchivoViajeScalarWhereWithAggregatesInput[]
    OR?: ArchivoViajeScalarWhereWithAggregatesInput[]
    NOT?: ArchivoViajeScalarWhereWithAggregatesInput | ArchivoViajeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ArchivoViaje"> | string
    nombre?: StringWithAggregatesFilter<"ArchivoViaje"> | string
    mime?: StringWithAggregatesFilter<"ArchivoViaje"> | string
    base64?: StringWithAggregatesFilter<"ArchivoViaje"> | string
    categoria?: StringWithAggregatesFilter<"ArchivoViaje"> | string
    viajeId?: StringWithAggregatesFilter<"ArchivoViaje"> | string
  }

  export type FacturaDatosWhereInput = {
    AND?: FacturaDatosWhereInput | FacturaDatosWhereInput[]
    OR?: FacturaDatosWhereInput[]
    NOT?: FacturaDatosWhereInput | FacturaDatosWhereInput[]
    id?: StringFilter<"FacturaDatos"> | string
    requiereCartaPorte?: BoolFilter<"FacturaDatos"> | boolean
    folio?: StringNullableFilter<"FacturaDatos"> | string | null
    uuid?: StringNullableFilter<"FacturaDatos"> | string | null
    subtotal?: FloatNullableFilter<"FacturaDatos"> | number | null
    iva?: FloatNullableFilter<"FacturaDatos"> | number | null
    retencionIsr?: FloatNullableFilter<"FacturaDatos"> | number | null
    retencionIva?: FloatNullableFilter<"FacturaDatos"> | number | null
    total?: FloatNullableFilter<"FacturaDatos"> | number | null
    fechaEmision?: StringNullableFilter<"FacturaDatos"> | string | null
    fechaPago?: StringNullableFilter<"FacturaDatos"> | string | null
    metodoPago?: StringNullableFilter<"FacturaDatos"> | string | null
    formaPago?: StringNullableFilter<"FacturaDatos"> | string | null
    estatusFactura?: StringFilter<"FacturaDatos"> | string
    observaciones?: StringNullableFilter<"FacturaDatos"> | string | null
    viajeId?: StringFilter<"FacturaDatos"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type FacturaDatosOrderByWithRelationInput = {
    id?: SortOrder
    requiereCartaPorte?: SortOrder
    folio?: SortOrderInput | SortOrder
    uuid?: SortOrderInput | SortOrder
    subtotal?: SortOrderInput | SortOrder
    iva?: SortOrderInput | SortOrder
    retencionIsr?: SortOrderInput | SortOrder
    retencionIva?: SortOrderInput | SortOrder
    total?: SortOrderInput | SortOrder
    fechaEmision?: SortOrderInput | SortOrder
    fechaPago?: SortOrderInput | SortOrder
    metodoPago?: SortOrderInput | SortOrder
    formaPago?: SortOrderInput | SortOrder
    estatusFactura?: SortOrder
    observaciones?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    viaje?: ViajeOrderByWithRelationInput
  }

  export type FacturaDatosWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    viajeId?: string
    AND?: FacturaDatosWhereInput | FacturaDatosWhereInput[]
    OR?: FacturaDatosWhereInput[]
    NOT?: FacturaDatosWhereInput | FacturaDatosWhereInput[]
    requiereCartaPorte?: BoolFilter<"FacturaDatos"> | boolean
    folio?: StringNullableFilter<"FacturaDatos"> | string | null
    uuid?: StringNullableFilter<"FacturaDatos"> | string | null
    subtotal?: FloatNullableFilter<"FacturaDatos"> | number | null
    iva?: FloatNullableFilter<"FacturaDatos"> | number | null
    retencionIsr?: FloatNullableFilter<"FacturaDatos"> | number | null
    retencionIva?: FloatNullableFilter<"FacturaDatos"> | number | null
    total?: FloatNullableFilter<"FacturaDatos"> | number | null
    fechaEmision?: StringNullableFilter<"FacturaDatos"> | string | null
    fechaPago?: StringNullableFilter<"FacturaDatos"> | string | null
    metodoPago?: StringNullableFilter<"FacturaDatos"> | string | null
    formaPago?: StringNullableFilter<"FacturaDatos"> | string | null
    estatusFactura?: StringFilter<"FacturaDatos"> | string
    observaciones?: StringNullableFilter<"FacturaDatos"> | string | null
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id" | "viajeId">

  export type FacturaDatosOrderByWithAggregationInput = {
    id?: SortOrder
    requiereCartaPorte?: SortOrder
    folio?: SortOrderInput | SortOrder
    uuid?: SortOrderInput | SortOrder
    subtotal?: SortOrderInput | SortOrder
    iva?: SortOrderInput | SortOrder
    retencionIsr?: SortOrderInput | SortOrder
    retencionIva?: SortOrderInput | SortOrder
    total?: SortOrderInput | SortOrder
    fechaEmision?: SortOrderInput | SortOrder
    fechaPago?: SortOrderInput | SortOrder
    metodoPago?: SortOrderInput | SortOrder
    formaPago?: SortOrderInput | SortOrder
    estatusFactura?: SortOrder
    observaciones?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    _count?: FacturaDatosCountOrderByAggregateInput
    _avg?: FacturaDatosAvgOrderByAggregateInput
    _max?: FacturaDatosMaxOrderByAggregateInput
    _min?: FacturaDatosMinOrderByAggregateInput
    _sum?: FacturaDatosSumOrderByAggregateInput
  }

  export type FacturaDatosScalarWhereWithAggregatesInput = {
    AND?: FacturaDatosScalarWhereWithAggregatesInput | FacturaDatosScalarWhereWithAggregatesInput[]
    OR?: FacturaDatosScalarWhereWithAggregatesInput[]
    NOT?: FacturaDatosScalarWhereWithAggregatesInput | FacturaDatosScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FacturaDatos"> | string
    requiereCartaPorte?: BoolWithAggregatesFilter<"FacturaDatos"> | boolean
    folio?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    uuid?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    subtotal?: FloatNullableWithAggregatesFilter<"FacturaDatos"> | number | null
    iva?: FloatNullableWithAggregatesFilter<"FacturaDatos"> | number | null
    retencionIsr?: FloatNullableWithAggregatesFilter<"FacturaDatos"> | number | null
    retencionIva?: FloatNullableWithAggregatesFilter<"FacturaDatos"> | number | null
    total?: FloatNullableWithAggregatesFilter<"FacturaDatos"> | number | null
    fechaEmision?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    fechaPago?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    metodoPago?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    formaPago?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    estatusFactura?: StringWithAggregatesFilter<"FacturaDatos"> | string
    observaciones?: StringNullableWithAggregatesFilter<"FacturaDatos"> | string | null
    viajeId?: StringWithAggregatesFilter<"FacturaDatos"> | string
  }

  export type CobranzaPagoWhereInput = {
    AND?: CobranzaPagoWhereInput | CobranzaPagoWhereInput[]
    OR?: CobranzaPagoWhereInput[]
    NOT?: CobranzaPagoWhereInput | CobranzaPagoWhereInput[]
    id?: StringFilter<"CobranzaPago"> | string
    metodoPago?: StringNullableFilter<"CobranzaPago"> | string | null
    fechaPago?: StringNullableFilter<"CobranzaPago"> | string | null
    referencia?: StringNullableFilter<"CobranzaPago"> | string | null
    viajeId?: StringFilter<"CobranzaPago"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type CobranzaPagoOrderByWithRelationInput = {
    id?: SortOrder
    metodoPago?: SortOrderInput | SortOrder
    fechaPago?: SortOrderInput | SortOrder
    referencia?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    viaje?: ViajeOrderByWithRelationInput
  }

  export type CobranzaPagoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    viajeId?: string
    AND?: CobranzaPagoWhereInput | CobranzaPagoWhereInput[]
    OR?: CobranzaPagoWhereInput[]
    NOT?: CobranzaPagoWhereInput | CobranzaPagoWhereInput[]
    metodoPago?: StringNullableFilter<"CobranzaPago"> | string | null
    fechaPago?: StringNullableFilter<"CobranzaPago"> | string | null
    referencia?: StringNullableFilter<"CobranzaPago"> | string | null
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id" | "viajeId">

  export type CobranzaPagoOrderByWithAggregationInput = {
    id?: SortOrder
    metodoPago?: SortOrderInput | SortOrder
    fechaPago?: SortOrderInput | SortOrder
    referencia?: SortOrderInput | SortOrder
    viajeId?: SortOrder
    _count?: CobranzaPagoCountOrderByAggregateInput
    _max?: CobranzaPagoMaxOrderByAggregateInput
    _min?: CobranzaPagoMinOrderByAggregateInput
  }

  export type CobranzaPagoScalarWhereWithAggregatesInput = {
    AND?: CobranzaPagoScalarWhereWithAggregatesInput | CobranzaPagoScalarWhereWithAggregatesInput[]
    OR?: CobranzaPagoScalarWhereWithAggregatesInput[]
    NOT?: CobranzaPagoScalarWhereWithAggregatesInput | CobranzaPagoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CobranzaPago"> | string
    metodoPago?: StringNullableWithAggregatesFilter<"CobranzaPago"> | string | null
    fechaPago?: StringNullableWithAggregatesFilter<"CobranzaPago"> | string | null
    referencia?: StringNullableWithAggregatesFilter<"CobranzaPago"> | string | null
    viajeId?: StringWithAggregatesFilter<"CobranzaPago"> | string
  }

  export type GastoViajeWhereInput = {
    AND?: GastoViajeWhereInput | GastoViajeWhereInput[]
    OR?: GastoViajeWhereInput[]
    NOT?: GastoViajeWhereInput | GastoViajeWhereInput[]
    id?: StringFilter<"GastoViaje"> | string
    concepto?: StringFilter<"GastoViaje"> | string
    monto?: FloatFilter<"GastoViaje"> | number
    fechaIso?: DateTimeFilter<"GastoViaje"> | Date | string
    createdAt?: DateTimeFilter<"GastoViaje"> | Date | string
    viajeId?: StringFilter<"GastoViaje"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }

  export type GastoViajeOrderByWithRelationInput = {
    id?: SortOrder
    concepto?: SortOrder
    monto?: SortOrder
    fechaIso?: SortOrder
    createdAt?: SortOrder
    viajeId?: SortOrder
    viaje?: ViajeOrderByWithRelationInput
  }

  export type GastoViajeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: GastoViajeWhereInput | GastoViajeWhereInput[]
    OR?: GastoViajeWhereInput[]
    NOT?: GastoViajeWhereInput | GastoViajeWhereInput[]
    concepto?: StringFilter<"GastoViaje"> | string
    monto?: FloatFilter<"GastoViaje"> | number
    fechaIso?: DateTimeFilter<"GastoViaje"> | Date | string
    createdAt?: DateTimeFilter<"GastoViaje"> | Date | string
    viajeId?: StringFilter<"GastoViaje"> | string
    viaje?: XOR<ViajeRelationFilter, ViajeWhereInput>
  }, "id">

  export type GastoViajeOrderByWithAggregationInput = {
    id?: SortOrder
    concepto?: SortOrder
    monto?: SortOrder
    fechaIso?: SortOrder
    createdAt?: SortOrder
    viajeId?: SortOrder
    _count?: GastoViajeCountOrderByAggregateInput
    _avg?: GastoViajeAvgOrderByAggregateInput
    _max?: GastoViajeMaxOrderByAggregateInput
    _min?: GastoViajeMinOrderByAggregateInput
    _sum?: GastoViajeSumOrderByAggregateInput
  }

  export type GastoViajeScalarWhereWithAggregatesInput = {
    AND?: GastoViajeScalarWhereWithAggregatesInput | GastoViajeScalarWhereWithAggregatesInput[]
    OR?: GastoViajeScalarWhereWithAggregatesInput[]
    NOT?: GastoViajeScalarWhereWithAggregatesInput | GastoViajeScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GastoViaje"> | string
    concepto?: StringWithAggregatesFilter<"GastoViaje"> | string
    monto?: FloatWithAggregatesFilter<"GastoViaje"> | number
    fechaIso?: DateTimeWithAggregatesFilter<"GastoViaje"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"GastoViaje"> | Date | string
    viajeId?: StringWithAggregatesFilter<"GastoViaje"> | string
  }

  export type MantenimientoWhereInput = {
    AND?: MantenimientoWhereInput | MantenimientoWhereInput[]
    OR?: MantenimientoWhereInput[]
    NOT?: MantenimientoWhereInput | MantenimientoWhereInput[]
    id?: StringFilter<"Mantenimiento"> | string
    fecha?: StringFilter<"Mantenimiento"> | string
    descripcion?: StringFilter<"Mantenimiento"> | string
    costo?: FloatFilter<"Mantenimiento"> | number
    createdAt?: DateTimeFilter<"Mantenimiento"> | Date | string
    vehiculoId?: StringFilter<"Mantenimiento"> | string
    vehiculo?: XOR<VehiculoRelationFilter, VehiculoWhereInput>
  }

  export type MantenimientoOrderByWithRelationInput = {
    id?: SortOrder
    fecha?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    createdAt?: SortOrder
    vehiculoId?: SortOrder
    vehiculo?: VehiculoOrderByWithRelationInput
  }

  export type MantenimientoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MantenimientoWhereInput | MantenimientoWhereInput[]
    OR?: MantenimientoWhereInput[]
    NOT?: MantenimientoWhereInput | MantenimientoWhereInput[]
    fecha?: StringFilter<"Mantenimiento"> | string
    descripcion?: StringFilter<"Mantenimiento"> | string
    costo?: FloatFilter<"Mantenimiento"> | number
    createdAt?: DateTimeFilter<"Mantenimiento"> | Date | string
    vehiculoId?: StringFilter<"Mantenimiento"> | string
    vehiculo?: XOR<VehiculoRelationFilter, VehiculoWhereInput>
  }, "id">

  export type MantenimientoOrderByWithAggregationInput = {
    id?: SortOrder
    fecha?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    createdAt?: SortOrder
    vehiculoId?: SortOrder
    _count?: MantenimientoCountOrderByAggregateInput
    _avg?: MantenimientoAvgOrderByAggregateInput
    _max?: MantenimientoMaxOrderByAggregateInput
    _min?: MantenimientoMinOrderByAggregateInput
    _sum?: MantenimientoSumOrderByAggregateInput
  }

  export type MantenimientoScalarWhereWithAggregatesInput = {
    AND?: MantenimientoScalarWhereWithAggregatesInput | MantenimientoScalarWhereWithAggregatesInput[]
    OR?: MantenimientoScalarWhereWithAggregatesInput[]
    NOT?: MantenimientoScalarWhereWithAggregatesInput | MantenimientoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Mantenimiento"> | string
    fecha?: StringWithAggregatesFilter<"Mantenimiento"> | string
    descripcion?: StringWithAggregatesFilter<"Mantenimiento"> | string
    costo?: FloatWithAggregatesFilter<"Mantenimiento"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Mantenimiento"> | Date | string
    vehiculoId?: StringWithAggregatesFilter<"Mantenimiento"> | string
  }

  export type UsuarioCreateInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    viajesCreados?: ViajeCreateNestedManyWithoutCreadorInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutAutorInput
  }

  export type UsuarioUncheckedCreateInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    viajesCreados?: ViajeUncheckedCreateNestedManyWithoutCreadorInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutAutorInput
  }

  export type UsuarioUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajesCreados?: ViajeUpdateManyWithoutCreadorNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutAutorNestedInput
  }

  export type UsuarioUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajesCreados?: ViajeUncheckedUpdateManyWithoutCreadorNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutAutorNestedInput
  }

  export type UsuarioCreateManyInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UsuarioUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UsuarioUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehiculoCreateInput = {
    id?: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja?: string | null
    vencimientoSeguro?: string | null
    aseguradora?: string | null
    polizaSeguro?: string | null
    folioVerificacion?: string | null
    vencimientoVerificacion?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mantenimientos?: MantenimientoCreateNestedManyWithoutVehiculoInput
  }

  export type VehiculoUncheckedCreateInput = {
    id?: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja?: string | null
    vencimientoSeguro?: string | null
    aseguradora?: string | null
    polizaSeguro?: string | null
    folioVerificacion?: string | null
    vencimientoVerificacion?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    mantenimientos?: MantenimientoUncheckedCreateNestedManyWithoutVehiculoInput
  }

  export type VehiculoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mantenimientos?: MantenimientoUpdateManyWithoutVehiculoNestedInput
  }

  export type VehiculoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    mantenimientos?: MantenimientoUncheckedUpdateManyWithoutVehiculoNestedInput
  }

  export type VehiculoCreateManyInput = {
    id?: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja?: string | null
    vencimientoSeguro?: string | null
    aseguradora?: string | null
    polizaSeguro?: string | null
    folioVerificacion?: string | null
    vencimientoVerificacion?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VehiculoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehiculoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OperadorCreateInput = {
    id?: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    rfc: string
    curp: string
    nss: string
    infonavit?: string | null
    fechaIngreso: string
    salarioDiario: number
    tipoContrato: string
    rol?: string
    estatus?: string
    folioAptoMedico?: string | null
    vencimientoAptoMedico?: string | null
    folioLicencia?: string | null
    vencimientoLicencia?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OperadorUncheckedCreateInput = {
    id?: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    rfc: string
    curp: string
    nss: string
    infonavit?: string | null
    fechaIngreso: string
    salarioDiario: number
    tipoContrato: string
    rol?: string
    estatus?: string
    folioAptoMedico?: string | null
    vencimientoAptoMedico?: string | null
    folioLicencia?: string | null
    vencimientoLicencia?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OperadorUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellidoPaterno?: StringFieldUpdateOperationsInput | string
    apellidoMaterno?: StringFieldUpdateOperationsInput | string
    rfc?: StringFieldUpdateOperationsInput | string
    curp?: StringFieldUpdateOperationsInput | string
    nss?: StringFieldUpdateOperationsInput | string
    infonavit?: NullableStringFieldUpdateOperationsInput | string | null
    fechaIngreso?: StringFieldUpdateOperationsInput | string
    salarioDiario?: FloatFieldUpdateOperationsInput | number
    tipoContrato?: StringFieldUpdateOperationsInput | string
    rol?: StringFieldUpdateOperationsInput | string
    estatus?: StringFieldUpdateOperationsInput | string
    folioAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    folioLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OperadorUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellidoPaterno?: StringFieldUpdateOperationsInput | string
    apellidoMaterno?: StringFieldUpdateOperationsInput | string
    rfc?: StringFieldUpdateOperationsInput | string
    curp?: StringFieldUpdateOperationsInput | string
    nss?: StringFieldUpdateOperationsInput | string
    infonavit?: NullableStringFieldUpdateOperationsInput | string | null
    fechaIngreso?: StringFieldUpdateOperationsInput | string
    salarioDiario?: FloatFieldUpdateOperationsInput | number
    tipoContrato?: StringFieldUpdateOperationsInput | string
    rol?: StringFieldUpdateOperationsInput | string
    estatus?: StringFieldUpdateOperationsInput | string
    folioAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    folioLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OperadorCreateManyInput = {
    id?: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    rfc: string
    curp: string
    nss: string
    infonavit?: string | null
    fechaIngreso: string
    salarioDiario: number
    tipoContrato: string
    rol?: string
    estatus?: string
    folioAptoMedico?: string | null
    vencimientoAptoMedico?: string | null
    folioLicencia?: string | null
    vencimientoLicencia?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OperadorUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellidoPaterno?: StringFieldUpdateOperationsInput | string
    apellidoMaterno?: StringFieldUpdateOperationsInput | string
    rfc?: StringFieldUpdateOperationsInput | string
    curp?: StringFieldUpdateOperationsInput | string
    nss?: StringFieldUpdateOperationsInput | string
    infonavit?: NullableStringFieldUpdateOperationsInput | string | null
    fechaIngreso?: StringFieldUpdateOperationsInput | string
    salarioDiario?: FloatFieldUpdateOperationsInput | number
    tipoContrato?: StringFieldUpdateOperationsInput | string
    rol?: StringFieldUpdateOperationsInput | string
    estatus?: StringFieldUpdateOperationsInput | string
    folioAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    folioLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OperadorUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellidoPaterno?: StringFieldUpdateOperationsInput | string
    apellidoMaterno?: StringFieldUpdateOperationsInput | string
    rfc?: StringFieldUpdateOperationsInput | string
    curp?: StringFieldUpdateOperationsInput | string
    nss?: StringFieldUpdateOperationsInput | string
    infonavit?: NullableStringFieldUpdateOperationsInput | string | null
    fechaIngreso?: StringFieldUpdateOperationsInput | string
    salarioDiario?: FloatFieldUpdateOperationsInput | number
    tipoContrato?: StringFieldUpdateOperationsInput | string
    rol?: StringFieldUpdateOperationsInput | string
    estatus?: StringFieldUpdateOperationsInput | string
    folioAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoAptoMedico?: NullableStringFieldUpdateOperationsInput | string | null
    folioLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoLicencia?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClienteCreateInput = {
    id?: string
    nombre: string
    rfc?: string | null
    direccionFiscal?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    viajes?: ViajeCreateNestedManyWithoutClienteRelInput
  }

  export type ClienteUncheckedCreateInput = {
    id?: string
    nombre: string
    rfc?: string | null
    direccionFiscal?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    viajes?: ViajeUncheckedCreateNestedManyWithoutClienteRelInput
  }

  export type ClienteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajes?: ViajeUpdateManyWithoutClienteRelNestedInput
  }

  export type ClienteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajes?: ViajeUncheckedUpdateManyWithoutClienteRelNestedInput
  }

  export type ClienteCreateManyInput = {
    id?: string
    nombre: string
    rfc?: string | null
    direccionFiscal?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClienteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClienteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ViajeCreateInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeCreateManyInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
  }

  export type ViajeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ViajeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
  }

  export type RecoleccionSeguimientoCreateInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    viaje: ViajeCreateNestedOneWithoutSeguimientosInput
  }

  export type RecoleccionSeguimientoUncheckedCreateInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    viajeId: string
  }

  export type RecoleccionSeguimientoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    viaje?: ViajeUpdateOneRequiredWithoutSeguimientosNestedInput
  }

  export type RecoleccionSeguimientoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type RecoleccionSeguimientoCreateManyInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    viajeId: string
  }

  export type RecoleccionSeguimientoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RecoleccionSeguimientoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type ComentarioViajeCreateInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autor: UsuarioCreateNestedOneWithoutComentariosInput
    viaje: ViajeCreateNestedOneWithoutComentariosInput
  }

  export type ComentarioViajeUncheckedCreateInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autorId: string
    viajeId: string
  }

  export type ComentarioViajeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autor?: UsuarioUpdateOneRequiredWithoutComentariosNestedInput
    viaje?: ViajeUpdateOneRequiredWithoutComentariosNestedInput
  }

  export type ComentarioViajeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autorId?: StringFieldUpdateOperationsInput | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type ComentarioViajeCreateManyInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autorId: string
    viajeId: string
  }

  export type ComentarioViajeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ComentarioViajeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autorId?: StringFieldUpdateOperationsInput | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeCreateInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
    viaje: ViajeCreateNestedOneWithoutArchivosInput
  }

  export type ArchivoViajeUncheckedCreateInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
    viajeId: string
  }

  export type ArchivoViajeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
    viaje?: ViajeUpdateOneRequiredWithoutArchivosNestedInput
  }

  export type ArchivoViajeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeCreateManyInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
    viajeId: string
  }

  export type ArchivoViajeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type FacturaDatosCreateInput = {
    id?: string
    requiereCartaPorte?: boolean
    folio?: string | null
    uuid?: string | null
    subtotal?: number | null
    iva?: number | null
    retencionIsr?: number | null
    retencionIva?: number | null
    total?: number | null
    fechaEmision?: string | null
    fechaPago?: string | null
    metodoPago?: string | null
    formaPago?: string | null
    estatusFactura?: string
    observaciones?: string | null
    viaje: ViajeCreateNestedOneWithoutFacturaDatosInput
  }

  export type FacturaDatosUncheckedCreateInput = {
    id?: string
    requiereCartaPorte?: boolean
    folio?: string | null
    uuid?: string | null
    subtotal?: number | null
    iva?: number | null
    retencionIsr?: number | null
    retencionIva?: number | null
    total?: number | null
    fechaEmision?: string | null
    fechaPago?: string | null
    metodoPago?: string | null
    formaPago?: string | null
    estatusFactura?: string
    observaciones?: string | null
    viajeId: string
  }

  export type FacturaDatosUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    viaje?: ViajeUpdateOneRequiredWithoutFacturaDatosNestedInput
  }

  export type FacturaDatosUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type FacturaDatosCreateManyInput = {
    id?: string
    requiereCartaPorte?: boolean
    folio?: string | null
    uuid?: string | null
    subtotal?: number | null
    iva?: number | null
    retencionIsr?: number | null
    retencionIva?: number | null
    total?: number | null
    fechaEmision?: string | null
    fechaPago?: string | null
    metodoPago?: string | null
    formaPago?: string | null
    estatusFactura?: string
    observaciones?: string | null
    viajeId: string
  }

  export type FacturaDatosUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FacturaDatosUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type CobranzaPagoCreateInput = {
    id?: string
    metodoPago?: string | null
    fechaPago?: string | null
    referencia?: string | null
    viaje: ViajeCreateNestedOneWithoutCobranzaPagoInput
  }

  export type CobranzaPagoUncheckedCreateInput = {
    id?: string
    metodoPago?: string | null
    fechaPago?: string | null
    referencia?: string | null
    viajeId: string
  }

  export type CobranzaPagoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    viaje?: ViajeUpdateOneRequiredWithoutCobranzaPagoNestedInput
  }

  export type CobranzaPagoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type CobranzaPagoCreateManyInput = {
    id?: string
    metodoPago?: string | null
    fechaPago?: string | null
    referencia?: string | null
    viajeId: string
  }

  export type CobranzaPagoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CobranzaPagoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type GastoViajeCreateInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
    viaje: ViajeCreateNestedOneWithoutGastosViajeInput
  }

  export type GastoViajeUncheckedCreateInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
    viajeId: string
  }

  export type GastoViajeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viaje?: ViajeUpdateOneRequiredWithoutGastosViajeNestedInput
  }

  export type GastoViajeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type GastoViajeCreateManyInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
    viajeId: string
  }

  export type GastoViajeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GastoViajeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type MantenimientoCreateInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
    vehiculo: VehiculoCreateNestedOneWithoutMantenimientosInput
  }

  export type MantenimientoUncheckedCreateInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
    vehiculoId: string
  }

  export type MantenimientoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehiculo?: VehiculoUpdateOneRequiredWithoutMantenimientosNestedInput
  }

  export type MantenimientoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehiculoId?: StringFieldUpdateOperationsInput | string
  }

  export type MantenimientoCreateManyInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
    vehiculoId: string
  }

  export type MantenimientoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MantenimientoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vehiculoId?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ViajeListRelationFilter = {
    every?: ViajeWhereInput
    some?: ViajeWhereInput
    none?: ViajeWhereInput
  }

  export type ComentarioViajeListRelationFilter = {
    every?: ComentarioViajeWhereInput
    some?: ComentarioViajeWhereInput
    none?: ComentarioViajeWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ViajeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ComentarioViajeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UsuarioCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    password?: SortOrder
    puesto?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    password?: SortOrder
    puesto?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nombre?: SortOrder
    apellido?: SortOrder
    password?: SortOrder
    puesto?: SortOrder
    activo?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type MantenimientoListRelationFilter = {
    every?: MantenimientoWhereInput
    some?: MantenimientoWhereInput
    none?: MantenimientoWhereInput
  }

  export type MantenimientoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VehiculoCountOrderByAggregateInput = {
    id?: SortOrder
    numeroEconomico?: SortOrder
    placas?: SortOrder
    tipo?: SortOrder
    tipoCaja?: SortOrder
    vencimientoSeguro?: SortOrder
    aseguradora?: SortOrder
    polizaSeguro?: SortOrder
    folioVerificacion?: SortOrder
    vencimientoVerificacion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VehiculoMaxOrderByAggregateInput = {
    id?: SortOrder
    numeroEconomico?: SortOrder
    placas?: SortOrder
    tipo?: SortOrder
    tipoCaja?: SortOrder
    vencimientoSeguro?: SortOrder
    aseguradora?: SortOrder
    polizaSeguro?: SortOrder
    folioVerificacion?: SortOrder
    vencimientoVerificacion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VehiculoMinOrderByAggregateInput = {
    id?: SortOrder
    numeroEconomico?: SortOrder
    placas?: SortOrder
    tipo?: SortOrder
    tipoCaja?: SortOrder
    vencimientoSeguro?: SortOrder
    aseguradora?: SortOrder
    polizaSeguro?: SortOrder
    folioVerificacion?: SortOrder
    vencimientoVerificacion?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type OperadorCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellidoPaterno?: SortOrder
    apellidoMaterno?: SortOrder
    rfc?: SortOrder
    curp?: SortOrder
    nss?: SortOrder
    infonavit?: SortOrder
    fechaIngreso?: SortOrder
    salarioDiario?: SortOrder
    tipoContrato?: SortOrder
    rol?: SortOrder
    estatus?: SortOrder
    folioAptoMedico?: SortOrder
    vencimientoAptoMedico?: SortOrder
    folioLicencia?: SortOrder
    vencimientoLicencia?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OperadorAvgOrderByAggregateInput = {
    salarioDiario?: SortOrder
  }

  export type OperadorMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellidoPaterno?: SortOrder
    apellidoMaterno?: SortOrder
    rfc?: SortOrder
    curp?: SortOrder
    nss?: SortOrder
    infonavit?: SortOrder
    fechaIngreso?: SortOrder
    salarioDiario?: SortOrder
    tipoContrato?: SortOrder
    rol?: SortOrder
    estatus?: SortOrder
    folioAptoMedico?: SortOrder
    vencimientoAptoMedico?: SortOrder
    folioLicencia?: SortOrder
    vencimientoLicencia?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OperadorMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    apellidoPaterno?: SortOrder
    apellidoMaterno?: SortOrder
    rfc?: SortOrder
    curp?: SortOrder
    nss?: SortOrder
    infonavit?: SortOrder
    fechaIngreso?: SortOrder
    salarioDiario?: SortOrder
    tipoContrato?: SortOrder
    rol?: SortOrder
    estatus?: SortOrder
    folioAptoMedico?: SortOrder
    vencimientoAptoMedico?: SortOrder
    folioLicencia?: SortOrder
    vencimientoLicencia?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OperadorSumOrderByAggregateInput = {
    salarioDiario?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ClienteCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    rfc?: SortOrder
    direccionFiscal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ClienteMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    rfc?: SortOrder
    direccionFiscal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ClienteMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    rfc?: SortOrder
    direccionFiscal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UsuarioRelationFilter = {
    is?: UsuarioWhereInput
    isNot?: UsuarioWhereInput
  }

  export type ClienteNullableRelationFilter = {
    is?: ClienteWhereInput | null
    isNot?: ClienteWhereInput | null
  }

  export type RecoleccionSeguimientoListRelationFilter = {
    every?: RecoleccionSeguimientoWhereInput
    some?: RecoleccionSeguimientoWhereInput
    none?: RecoleccionSeguimientoWhereInput
  }

  export type ArchivoViajeListRelationFilter = {
    every?: ArchivoViajeWhereInput
    some?: ArchivoViajeWhereInput
    none?: ArchivoViajeWhereInput
  }

  export type GastoViajeListRelationFilter = {
    every?: GastoViajeWhereInput
    some?: GastoViajeWhereInput
    none?: GastoViajeWhereInput
  }

  export type FacturaDatosNullableRelationFilter = {
    is?: FacturaDatosWhereInput | null
    isNot?: FacturaDatosWhereInput | null
  }

  export type CobranzaPagoNullableRelationFilter = {
    is?: CobranzaPagoWhereInput | null
    isNot?: CobranzaPagoWhereInput | null
  }

  export type RecoleccionSeguimientoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArchivoViajeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GastoViajeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ViajeCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    unidad?: SortOrder
    operador?: SortOrder
    servicio?: SortOrder
    ruta?: SortOrder
    nota?: SortOrder
    estatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    referencia?: SortOrder
    observaciones?: SortOrder
    cliente?: SortOrder
    clienteId?: SortOrder
    costoServicio?: SortOrder
    cobranzaTerminada?: SortOrder
    creadorId?: SortOrder
  }

  export type ViajeAvgOrderByAggregateInput = {
    costoServicio?: SortOrder
  }

  export type ViajeMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    unidad?: SortOrder
    operador?: SortOrder
    servicio?: SortOrder
    ruta?: SortOrder
    nota?: SortOrder
    estatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    referencia?: SortOrder
    observaciones?: SortOrder
    cliente?: SortOrder
    clienteId?: SortOrder
    costoServicio?: SortOrder
    cobranzaTerminada?: SortOrder
    creadorId?: SortOrder
  }

  export type ViajeMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    unidad?: SortOrder
    operador?: SortOrder
    servicio?: SortOrder
    ruta?: SortOrder
    nota?: SortOrder
    estatus?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    referencia?: SortOrder
    observaciones?: SortOrder
    cliente?: SortOrder
    clienteId?: SortOrder
    costoServicio?: SortOrder
    cobranzaTerminada?: SortOrder
    creadorId?: SortOrder
  }

  export type ViajeSumOrderByAggregateInput = {
    costoServicio?: SortOrder
  }

  export type ViajeRelationFilter = {
    is?: ViajeWhereInput
    isNot?: ViajeWhereInput
  }

  export type RecoleccionSeguimientoCountOrderByAggregateInput = {
    id?: SortOrder
    origen?: SortOrder
    destino?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    viajeId?: SortOrder
  }

  export type RecoleccionSeguimientoMaxOrderByAggregateInput = {
    id?: SortOrder
    origen?: SortOrder
    destino?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    viajeId?: SortOrder
  }

  export type RecoleccionSeguimientoMinOrderByAggregateInput = {
    id?: SortOrder
    origen?: SortOrder
    destino?: SortOrder
    etaCarga?: SortOrder
    llegadaCarga?: SortOrder
    ingresoCarga?: SortOrder
    horaCarga?: SortOrder
    salidaCarga?: SortOrder
    etaDescarga?: SortOrder
    llegadaDescarga?: SortOrder
    ingresoDescarga?: SortOrder
    horaDescarga?: SortOrder
    salidaDescarga?: SortOrder
    viajeId?: SortOrder
  }

  export type ComentarioViajeCountOrderByAggregateInput = {
    id?: SortOrder
    mensaje?: SortOrder
    fechaIso?: SortOrder
    autorId?: SortOrder
    viajeId?: SortOrder
  }

  export type ComentarioViajeMaxOrderByAggregateInput = {
    id?: SortOrder
    mensaje?: SortOrder
    fechaIso?: SortOrder
    autorId?: SortOrder
    viajeId?: SortOrder
  }

  export type ComentarioViajeMinOrderByAggregateInput = {
    id?: SortOrder
    mensaje?: SortOrder
    fechaIso?: SortOrder
    autorId?: SortOrder
    viajeId?: SortOrder
  }

  export type ArchivoViajeCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    mime?: SortOrder
    base64?: SortOrder
    categoria?: SortOrder
    viajeId?: SortOrder
  }

  export type ArchivoViajeMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    mime?: SortOrder
    base64?: SortOrder
    categoria?: SortOrder
    viajeId?: SortOrder
  }

  export type ArchivoViajeMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    mime?: SortOrder
    base64?: SortOrder
    categoria?: SortOrder
    viajeId?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type FacturaDatosCountOrderByAggregateInput = {
    id?: SortOrder
    requiereCartaPorte?: SortOrder
    folio?: SortOrder
    uuid?: SortOrder
    subtotal?: SortOrder
    iva?: SortOrder
    retencionIsr?: SortOrder
    retencionIva?: SortOrder
    total?: SortOrder
    fechaEmision?: SortOrder
    fechaPago?: SortOrder
    metodoPago?: SortOrder
    formaPago?: SortOrder
    estatusFactura?: SortOrder
    observaciones?: SortOrder
    viajeId?: SortOrder
  }

  export type FacturaDatosAvgOrderByAggregateInput = {
    subtotal?: SortOrder
    iva?: SortOrder
    retencionIsr?: SortOrder
    retencionIva?: SortOrder
    total?: SortOrder
  }

  export type FacturaDatosMaxOrderByAggregateInput = {
    id?: SortOrder
    requiereCartaPorte?: SortOrder
    folio?: SortOrder
    uuid?: SortOrder
    subtotal?: SortOrder
    iva?: SortOrder
    retencionIsr?: SortOrder
    retencionIva?: SortOrder
    total?: SortOrder
    fechaEmision?: SortOrder
    fechaPago?: SortOrder
    metodoPago?: SortOrder
    formaPago?: SortOrder
    estatusFactura?: SortOrder
    observaciones?: SortOrder
    viajeId?: SortOrder
  }

  export type FacturaDatosMinOrderByAggregateInput = {
    id?: SortOrder
    requiereCartaPorte?: SortOrder
    folio?: SortOrder
    uuid?: SortOrder
    subtotal?: SortOrder
    iva?: SortOrder
    retencionIsr?: SortOrder
    retencionIva?: SortOrder
    total?: SortOrder
    fechaEmision?: SortOrder
    fechaPago?: SortOrder
    metodoPago?: SortOrder
    formaPago?: SortOrder
    estatusFactura?: SortOrder
    observaciones?: SortOrder
    viajeId?: SortOrder
  }

  export type FacturaDatosSumOrderByAggregateInput = {
    subtotal?: SortOrder
    iva?: SortOrder
    retencionIsr?: SortOrder
    retencionIva?: SortOrder
    total?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type CobranzaPagoCountOrderByAggregateInput = {
    id?: SortOrder
    metodoPago?: SortOrder
    fechaPago?: SortOrder
    referencia?: SortOrder
    viajeId?: SortOrder
  }

  export type CobranzaPagoMaxOrderByAggregateInput = {
    id?: SortOrder
    metodoPago?: SortOrder
    fechaPago?: SortOrder
    referencia?: SortOrder
    viajeId?: SortOrder
  }

  export type CobranzaPagoMinOrderByAggregateInput = {
    id?: SortOrder
    metodoPago?: SortOrder
    fechaPago?: SortOrder
    referencia?: SortOrder
    viajeId?: SortOrder
  }

  export type GastoViajeCountOrderByAggregateInput = {
    id?: SortOrder
    concepto?: SortOrder
    monto?: SortOrder
    fechaIso?: SortOrder
    createdAt?: SortOrder
    viajeId?: SortOrder
  }

  export type GastoViajeAvgOrderByAggregateInput = {
    monto?: SortOrder
  }

  export type GastoViajeMaxOrderByAggregateInput = {
    id?: SortOrder
    concepto?: SortOrder
    monto?: SortOrder
    fechaIso?: SortOrder
    createdAt?: SortOrder
    viajeId?: SortOrder
  }

  export type GastoViajeMinOrderByAggregateInput = {
    id?: SortOrder
    concepto?: SortOrder
    monto?: SortOrder
    fechaIso?: SortOrder
    createdAt?: SortOrder
    viajeId?: SortOrder
  }

  export type GastoViajeSumOrderByAggregateInput = {
    monto?: SortOrder
  }

  export type VehiculoRelationFilter = {
    is?: VehiculoWhereInput
    isNot?: VehiculoWhereInput
  }

  export type MantenimientoCountOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    createdAt?: SortOrder
    vehiculoId?: SortOrder
  }

  export type MantenimientoAvgOrderByAggregateInput = {
    costo?: SortOrder
  }

  export type MantenimientoMaxOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    createdAt?: SortOrder
    vehiculoId?: SortOrder
  }

  export type MantenimientoMinOrderByAggregateInput = {
    id?: SortOrder
    fecha?: SortOrder
    descripcion?: SortOrder
    costo?: SortOrder
    createdAt?: SortOrder
    vehiculoId?: SortOrder
  }

  export type MantenimientoSumOrderByAggregateInput = {
    costo?: SortOrder
  }

  export type ViajeCreateNestedManyWithoutCreadorInput = {
    create?: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput> | ViajeCreateWithoutCreadorInput[] | ViajeUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutCreadorInput | ViajeCreateOrConnectWithoutCreadorInput[]
    createMany?: ViajeCreateManyCreadorInputEnvelope
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
  }

  export type ComentarioViajeCreateNestedManyWithoutAutorInput = {
    create?: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput> | ComentarioViajeCreateWithoutAutorInput[] | ComentarioViajeUncheckedCreateWithoutAutorInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutAutorInput | ComentarioViajeCreateOrConnectWithoutAutorInput[]
    createMany?: ComentarioViajeCreateManyAutorInputEnvelope
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
  }

  export type ViajeUncheckedCreateNestedManyWithoutCreadorInput = {
    create?: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput> | ViajeCreateWithoutCreadorInput[] | ViajeUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutCreadorInput | ViajeCreateOrConnectWithoutCreadorInput[]
    createMany?: ViajeCreateManyCreadorInputEnvelope
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
  }

  export type ComentarioViajeUncheckedCreateNestedManyWithoutAutorInput = {
    create?: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput> | ComentarioViajeCreateWithoutAutorInput[] | ComentarioViajeUncheckedCreateWithoutAutorInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutAutorInput | ComentarioViajeCreateOrConnectWithoutAutorInput[]
    createMany?: ComentarioViajeCreateManyAutorInputEnvelope
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ViajeUpdateManyWithoutCreadorNestedInput = {
    create?: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput> | ViajeCreateWithoutCreadorInput[] | ViajeUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutCreadorInput | ViajeCreateOrConnectWithoutCreadorInput[]
    upsert?: ViajeUpsertWithWhereUniqueWithoutCreadorInput | ViajeUpsertWithWhereUniqueWithoutCreadorInput[]
    createMany?: ViajeCreateManyCreadorInputEnvelope
    set?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    disconnect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    delete?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    update?: ViajeUpdateWithWhereUniqueWithoutCreadorInput | ViajeUpdateWithWhereUniqueWithoutCreadorInput[]
    updateMany?: ViajeUpdateManyWithWhereWithoutCreadorInput | ViajeUpdateManyWithWhereWithoutCreadorInput[]
    deleteMany?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
  }

  export type ComentarioViajeUpdateManyWithoutAutorNestedInput = {
    create?: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput> | ComentarioViajeCreateWithoutAutorInput[] | ComentarioViajeUncheckedCreateWithoutAutorInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutAutorInput | ComentarioViajeCreateOrConnectWithoutAutorInput[]
    upsert?: ComentarioViajeUpsertWithWhereUniqueWithoutAutorInput | ComentarioViajeUpsertWithWhereUniqueWithoutAutorInput[]
    createMany?: ComentarioViajeCreateManyAutorInputEnvelope
    set?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    disconnect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    delete?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    update?: ComentarioViajeUpdateWithWhereUniqueWithoutAutorInput | ComentarioViajeUpdateWithWhereUniqueWithoutAutorInput[]
    updateMany?: ComentarioViajeUpdateManyWithWhereWithoutAutorInput | ComentarioViajeUpdateManyWithWhereWithoutAutorInput[]
    deleteMany?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
  }

  export type ViajeUncheckedUpdateManyWithoutCreadorNestedInput = {
    create?: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput> | ViajeCreateWithoutCreadorInput[] | ViajeUncheckedCreateWithoutCreadorInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutCreadorInput | ViajeCreateOrConnectWithoutCreadorInput[]
    upsert?: ViajeUpsertWithWhereUniqueWithoutCreadorInput | ViajeUpsertWithWhereUniqueWithoutCreadorInput[]
    createMany?: ViajeCreateManyCreadorInputEnvelope
    set?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    disconnect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    delete?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    update?: ViajeUpdateWithWhereUniqueWithoutCreadorInput | ViajeUpdateWithWhereUniqueWithoutCreadorInput[]
    updateMany?: ViajeUpdateManyWithWhereWithoutCreadorInput | ViajeUpdateManyWithWhereWithoutCreadorInput[]
    deleteMany?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
  }

  export type ComentarioViajeUncheckedUpdateManyWithoutAutorNestedInput = {
    create?: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput> | ComentarioViajeCreateWithoutAutorInput[] | ComentarioViajeUncheckedCreateWithoutAutorInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutAutorInput | ComentarioViajeCreateOrConnectWithoutAutorInput[]
    upsert?: ComentarioViajeUpsertWithWhereUniqueWithoutAutorInput | ComentarioViajeUpsertWithWhereUniqueWithoutAutorInput[]
    createMany?: ComentarioViajeCreateManyAutorInputEnvelope
    set?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    disconnect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    delete?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    update?: ComentarioViajeUpdateWithWhereUniqueWithoutAutorInput | ComentarioViajeUpdateWithWhereUniqueWithoutAutorInput[]
    updateMany?: ComentarioViajeUpdateManyWithWhereWithoutAutorInput | ComentarioViajeUpdateManyWithWhereWithoutAutorInput[]
    deleteMany?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
  }

  export type MantenimientoCreateNestedManyWithoutVehiculoInput = {
    create?: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput> | MantenimientoCreateWithoutVehiculoInput[] | MantenimientoUncheckedCreateWithoutVehiculoInput[]
    connectOrCreate?: MantenimientoCreateOrConnectWithoutVehiculoInput | MantenimientoCreateOrConnectWithoutVehiculoInput[]
    createMany?: MantenimientoCreateManyVehiculoInputEnvelope
    connect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
  }

  export type MantenimientoUncheckedCreateNestedManyWithoutVehiculoInput = {
    create?: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput> | MantenimientoCreateWithoutVehiculoInput[] | MantenimientoUncheckedCreateWithoutVehiculoInput[]
    connectOrCreate?: MantenimientoCreateOrConnectWithoutVehiculoInput | MantenimientoCreateOrConnectWithoutVehiculoInput[]
    createMany?: MantenimientoCreateManyVehiculoInputEnvelope
    connect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
  }

  export type MantenimientoUpdateManyWithoutVehiculoNestedInput = {
    create?: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput> | MantenimientoCreateWithoutVehiculoInput[] | MantenimientoUncheckedCreateWithoutVehiculoInput[]
    connectOrCreate?: MantenimientoCreateOrConnectWithoutVehiculoInput | MantenimientoCreateOrConnectWithoutVehiculoInput[]
    upsert?: MantenimientoUpsertWithWhereUniqueWithoutVehiculoInput | MantenimientoUpsertWithWhereUniqueWithoutVehiculoInput[]
    createMany?: MantenimientoCreateManyVehiculoInputEnvelope
    set?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    disconnect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    delete?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    connect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    update?: MantenimientoUpdateWithWhereUniqueWithoutVehiculoInput | MantenimientoUpdateWithWhereUniqueWithoutVehiculoInput[]
    updateMany?: MantenimientoUpdateManyWithWhereWithoutVehiculoInput | MantenimientoUpdateManyWithWhereWithoutVehiculoInput[]
    deleteMany?: MantenimientoScalarWhereInput | MantenimientoScalarWhereInput[]
  }

  export type MantenimientoUncheckedUpdateManyWithoutVehiculoNestedInput = {
    create?: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput> | MantenimientoCreateWithoutVehiculoInput[] | MantenimientoUncheckedCreateWithoutVehiculoInput[]
    connectOrCreate?: MantenimientoCreateOrConnectWithoutVehiculoInput | MantenimientoCreateOrConnectWithoutVehiculoInput[]
    upsert?: MantenimientoUpsertWithWhereUniqueWithoutVehiculoInput | MantenimientoUpsertWithWhereUniqueWithoutVehiculoInput[]
    createMany?: MantenimientoCreateManyVehiculoInputEnvelope
    set?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    disconnect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    delete?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    connect?: MantenimientoWhereUniqueInput | MantenimientoWhereUniqueInput[]
    update?: MantenimientoUpdateWithWhereUniqueWithoutVehiculoInput | MantenimientoUpdateWithWhereUniqueWithoutVehiculoInput[]
    updateMany?: MantenimientoUpdateManyWithWhereWithoutVehiculoInput | MantenimientoUpdateManyWithWhereWithoutVehiculoInput[]
    deleteMany?: MantenimientoScalarWhereInput | MantenimientoScalarWhereInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ViajeCreateNestedManyWithoutClienteRelInput = {
    create?: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput> | ViajeCreateWithoutClienteRelInput[] | ViajeUncheckedCreateWithoutClienteRelInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutClienteRelInput | ViajeCreateOrConnectWithoutClienteRelInput[]
    createMany?: ViajeCreateManyClienteRelInputEnvelope
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
  }

  export type ViajeUncheckedCreateNestedManyWithoutClienteRelInput = {
    create?: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput> | ViajeCreateWithoutClienteRelInput[] | ViajeUncheckedCreateWithoutClienteRelInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutClienteRelInput | ViajeCreateOrConnectWithoutClienteRelInput[]
    createMany?: ViajeCreateManyClienteRelInputEnvelope
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
  }

  export type ViajeUpdateManyWithoutClienteRelNestedInput = {
    create?: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput> | ViajeCreateWithoutClienteRelInput[] | ViajeUncheckedCreateWithoutClienteRelInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutClienteRelInput | ViajeCreateOrConnectWithoutClienteRelInput[]
    upsert?: ViajeUpsertWithWhereUniqueWithoutClienteRelInput | ViajeUpsertWithWhereUniqueWithoutClienteRelInput[]
    createMany?: ViajeCreateManyClienteRelInputEnvelope
    set?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    disconnect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    delete?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    update?: ViajeUpdateWithWhereUniqueWithoutClienteRelInput | ViajeUpdateWithWhereUniqueWithoutClienteRelInput[]
    updateMany?: ViajeUpdateManyWithWhereWithoutClienteRelInput | ViajeUpdateManyWithWhereWithoutClienteRelInput[]
    deleteMany?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
  }

  export type ViajeUncheckedUpdateManyWithoutClienteRelNestedInput = {
    create?: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput> | ViajeCreateWithoutClienteRelInput[] | ViajeUncheckedCreateWithoutClienteRelInput[]
    connectOrCreate?: ViajeCreateOrConnectWithoutClienteRelInput | ViajeCreateOrConnectWithoutClienteRelInput[]
    upsert?: ViajeUpsertWithWhereUniqueWithoutClienteRelInput | ViajeUpsertWithWhereUniqueWithoutClienteRelInput[]
    createMany?: ViajeCreateManyClienteRelInputEnvelope
    set?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    disconnect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    delete?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    connect?: ViajeWhereUniqueInput | ViajeWhereUniqueInput[]
    update?: ViajeUpdateWithWhereUniqueWithoutClienteRelInput | ViajeUpdateWithWhereUniqueWithoutClienteRelInput[]
    updateMany?: ViajeUpdateManyWithWhereWithoutClienteRelInput | ViajeUpdateManyWithWhereWithoutClienteRelInput[]
    deleteMany?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
  }

  export type UsuarioCreateNestedOneWithoutViajesCreadosInput = {
    create?: XOR<UsuarioCreateWithoutViajesCreadosInput, UsuarioUncheckedCreateWithoutViajesCreadosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutViajesCreadosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type ClienteCreateNestedOneWithoutViajesInput = {
    create?: XOR<ClienteCreateWithoutViajesInput, ClienteUncheckedCreateWithoutViajesInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutViajesInput
    connect?: ClienteWhereUniqueInput
  }

  export type RecoleccionSeguimientoCreateNestedManyWithoutViajeInput = {
    create?: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput> | RecoleccionSeguimientoCreateWithoutViajeInput[] | RecoleccionSeguimientoUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: RecoleccionSeguimientoCreateOrConnectWithoutViajeInput | RecoleccionSeguimientoCreateOrConnectWithoutViajeInput[]
    createMany?: RecoleccionSeguimientoCreateManyViajeInputEnvelope
    connect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
  }

  export type ComentarioViajeCreateNestedManyWithoutViajeInput = {
    create?: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput> | ComentarioViajeCreateWithoutViajeInput[] | ComentarioViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutViajeInput | ComentarioViajeCreateOrConnectWithoutViajeInput[]
    createMany?: ComentarioViajeCreateManyViajeInputEnvelope
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
  }

  export type ArchivoViajeCreateNestedManyWithoutViajeInput = {
    create?: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput> | ArchivoViajeCreateWithoutViajeInput[] | ArchivoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ArchivoViajeCreateOrConnectWithoutViajeInput | ArchivoViajeCreateOrConnectWithoutViajeInput[]
    createMany?: ArchivoViajeCreateManyViajeInputEnvelope
    connect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
  }

  export type GastoViajeCreateNestedManyWithoutViajeInput = {
    create?: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput> | GastoViajeCreateWithoutViajeInput[] | GastoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: GastoViajeCreateOrConnectWithoutViajeInput | GastoViajeCreateOrConnectWithoutViajeInput[]
    createMany?: GastoViajeCreateManyViajeInputEnvelope
    connect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
  }

  export type FacturaDatosCreateNestedOneWithoutViajeInput = {
    create?: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
    connectOrCreate?: FacturaDatosCreateOrConnectWithoutViajeInput
    connect?: FacturaDatosWhereUniqueInput
  }

  export type CobranzaPagoCreateNestedOneWithoutViajeInput = {
    create?: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
    connectOrCreate?: CobranzaPagoCreateOrConnectWithoutViajeInput
    connect?: CobranzaPagoWhereUniqueInput
  }

  export type RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput = {
    create?: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput> | RecoleccionSeguimientoCreateWithoutViajeInput[] | RecoleccionSeguimientoUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: RecoleccionSeguimientoCreateOrConnectWithoutViajeInput | RecoleccionSeguimientoCreateOrConnectWithoutViajeInput[]
    createMany?: RecoleccionSeguimientoCreateManyViajeInputEnvelope
    connect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
  }

  export type ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput = {
    create?: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput> | ComentarioViajeCreateWithoutViajeInput[] | ComentarioViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutViajeInput | ComentarioViajeCreateOrConnectWithoutViajeInput[]
    createMany?: ComentarioViajeCreateManyViajeInputEnvelope
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
  }

  export type ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput = {
    create?: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput> | ArchivoViajeCreateWithoutViajeInput[] | ArchivoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ArchivoViajeCreateOrConnectWithoutViajeInput | ArchivoViajeCreateOrConnectWithoutViajeInput[]
    createMany?: ArchivoViajeCreateManyViajeInputEnvelope
    connect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
  }

  export type GastoViajeUncheckedCreateNestedManyWithoutViajeInput = {
    create?: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput> | GastoViajeCreateWithoutViajeInput[] | GastoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: GastoViajeCreateOrConnectWithoutViajeInput | GastoViajeCreateOrConnectWithoutViajeInput[]
    createMany?: GastoViajeCreateManyViajeInputEnvelope
    connect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
  }

  export type FacturaDatosUncheckedCreateNestedOneWithoutViajeInput = {
    create?: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
    connectOrCreate?: FacturaDatosCreateOrConnectWithoutViajeInput
    connect?: FacturaDatosWhereUniqueInput
  }

  export type CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput = {
    create?: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
    connectOrCreate?: CobranzaPagoCreateOrConnectWithoutViajeInput
    connect?: CobranzaPagoWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput = {
    create?: XOR<UsuarioCreateWithoutViajesCreadosInput, UsuarioUncheckedCreateWithoutViajesCreadosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutViajesCreadosInput
    upsert?: UsuarioUpsertWithoutViajesCreadosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutViajesCreadosInput, UsuarioUpdateWithoutViajesCreadosInput>, UsuarioUncheckedUpdateWithoutViajesCreadosInput>
  }

  export type ClienteUpdateOneWithoutViajesNestedInput = {
    create?: XOR<ClienteCreateWithoutViajesInput, ClienteUncheckedCreateWithoutViajesInput>
    connectOrCreate?: ClienteCreateOrConnectWithoutViajesInput
    upsert?: ClienteUpsertWithoutViajesInput
    disconnect?: ClienteWhereInput | boolean
    delete?: ClienteWhereInput | boolean
    connect?: ClienteWhereUniqueInput
    update?: XOR<XOR<ClienteUpdateToOneWithWhereWithoutViajesInput, ClienteUpdateWithoutViajesInput>, ClienteUncheckedUpdateWithoutViajesInput>
  }

  export type RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput = {
    create?: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput> | RecoleccionSeguimientoCreateWithoutViajeInput[] | RecoleccionSeguimientoUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: RecoleccionSeguimientoCreateOrConnectWithoutViajeInput | RecoleccionSeguimientoCreateOrConnectWithoutViajeInput[]
    upsert?: RecoleccionSeguimientoUpsertWithWhereUniqueWithoutViajeInput | RecoleccionSeguimientoUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: RecoleccionSeguimientoCreateManyViajeInputEnvelope
    set?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    disconnect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    delete?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    connect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    update?: RecoleccionSeguimientoUpdateWithWhereUniqueWithoutViajeInput | RecoleccionSeguimientoUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: RecoleccionSeguimientoUpdateManyWithWhereWithoutViajeInput | RecoleccionSeguimientoUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: RecoleccionSeguimientoScalarWhereInput | RecoleccionSeguimientoScalarWhereInput[]
  }

  export type ComentarioViajeUpdateManyWithoutViajeNestedInput = {
    create?: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput> | ComentarioViajeCreateWithoutViajeInput[] | ComentarioViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutViajeInput | ComentarioViajeCreateOrConnectWithoutViajeInput[]
    upsert?: ComentarioViajeUpsertWithWhereUniqueWithoutViajeInput | ComentarioViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: ComentarioViajeCreateManyViajeInputEnvelope
    set?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    disconnect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    delete?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    update?: ComentarioViajeUpdateWithWhereUniqueWithoutViajeInput | ComentarioViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: ComentarioViajeUpdateManyWithWhereWithoutViajeInput | ComentarioViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
  }

  export type ArchivoViajeUpdateManyWithoutViajeNestedInput = {
    create?: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput> | ArchivoViajeCreateWithoutViajeInput[] | ArchivoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ArchivoViajeCreateOrConnectWithoutViajeInput | ArchivoViajeCreateOrConnectWithoutViajeInput[]
    upsert?: ArchivoViajeUpsertWithWhereUniqueWithoutViajeInput | ArchivoViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: ArchivoViajeCreateManyViajeInputEnvelope
    set?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    disconnect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    delete?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    connect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    update?: ArchivoViajeUpdateWithWhereUniqueWithoutViajeInput | ArchivoViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: ArchivoViajeUpdateManyWithWhereWithoutViajeInput | ArchivoViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: ArchivoViajeScalarWhereInput | ArchivoViajeScalarWhereInput[]
  }

  export type GastoViajeUpdateManyWithoutViajeNestedInput = {
    create?: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput> | GastoViajeCreateWithoutViajeInput[] | GastoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: GastoViajeCreateOrConnectWithoutViajeInput | GastoViajeCreateOrConnectWithoutViajeInput[]
    upsert?: GastoViajeUpsertWithWhereUniqueWithoutViajeInput | GastoViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: GastoViajeCreateManyViajeInputEnvelope
    set?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    disconnect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    delete?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    connect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    update?: GastoViajeUpdateWithWhereUniqueWithoutViajeInput | GastoViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: GastoViajeUpdateManyWithWhereWithoutViajeInput | GastoViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: GastoViajeScalarWhereInput | GastoViajeScalarWhereInput[]
  }

  export type FacturaDatosUpdateOneWithoutViajeNestedInput = {
    create?: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
    connectOrCreate?: FacturaDatosCreateOrConnectWithoutViajeInput
    upsert?: FacturaDatosUpsertWithoutViajeInput
    disconnect?: FacturaDatosWhereInput | boolean
    delete?: FacturaDatosWhereInput | boolean
    connect?: FacturaDatosWhereUniqueInput
    update?: XOR<XOR<FacturaDatosUpdateToOneWithWhereWithoutViajeInput, FacturaDatosUpdateWithoutViajeInput>, FacturaDatosUncheckedUpdateWithoutViajeInput>
  }

  export type CobranzaPagoUpdateOneWithoutViajeNestedInput = {
    create?: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
    connectOrCreate?: CobranzaPagoCreateOrConnectWithoutViajeInput
    upsert?: CobranzaPagoUpsertWithoutViajeInput
    disconnect?: CobranzaPagoWhereInput | boolean
    delete?: CobranzaPagoWhereInput | boolean
    connect?: CobranzaPagoWhereUniqueInput
    update?: XOR<XOR<CobranzaPagoUpdateToOneWithWhereWithoutViajeInput, CobranzaPagoUpdateWithoutViajeInput>, CobranzaPagoUncheckedUpdateWithoutViajeInput>
  }

  export type RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput = {
    create?: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput> | RecoleccionSeguimientoCreateWithoutViajeInput[] | RecoleccionSeguimientoUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: RecoleccionSeguimientoCreateOrConnectWithoutViajeInput | RecoleccionSeguimientoCreateOrConnectWithoutViajeInput[]
    upsert?: RecoleccionSeguimientoUpsertWithWhereUniqueWithoutViajeInput | RecoleccionSeguimientoUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: RecoleccionSeguimientoCreateManyViajeInputEnvelope
    set?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    disconnect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    delete?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    connect?: RecoleccionSeguimientoWhereUniqueInput | RecoleccionSeguimientoWhereUniqueInput[]
    update?: RecoleccionSeguimientoUpdateWithWhereUniqueWithoutViajeInput | RecoleccionSeguimientoUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: RecoleccionSeguimientoUpdateManyWithWhereWithoutViajeInput | RecoleccionSeguimientoUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: RecoleccionSeguimientoScalarWhereInput | RecoleccionSeguimientoScalarWhereInput[]
  }

  export type ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput = {
    create?: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput> | ComentarioViajeCreateWithoutViajeInput[] | ComentarioViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ComentarioViajeCreateOrConnectWithoutViajeInput | ComentarioViajeCreateOrConnectWithoutViajeInput[]
    upsert?: ComentarioViajeUpsertWithWhereUniqueWithoutViajeInput | ComentarioViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: ComentarioViajeCreateManyViajeInputEnvelope
    set?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    disconnect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    delete?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    connect?: ComentarioViajeWhereUniqueInput | ComentarioViajeWhereUniqueInput[]
    update?: ComentarioViajeUpdateWithWhereUniqueWithoutViajeInput | ComentarioViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: ComentarioViajeUpdateManyWithWhereWithoutViajeInput | ComentarioViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
  }

  export type ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput = {
    create?: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput> | ArchivoViajeCreateWithoutViajeInput[] | ArchivoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: ArchivoViajeCreateOrConnectWithoutViajeInput | ArchivoViajeCreateOrConnectWithoutViajeInput[]
    upsert?: ArchivoViajeUpsertWithWhereUniqueWithoutViajeInput | ArchivoViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: ArchivoViajeCreateManyViajeInputEnvelope
    set?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    disconnect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    delete?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    connect?: ArchivoViajeWhereUniqueInput | ArchivoViajeWhereUniqueInput[]
    update?: ArchivoViajeUpdateWithWhereUniqueWithoutViajeInput | ArchivoViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: ArchivoViajeUpdateManyWithWhereWithoutViajeInput | ArchivoViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: ArchivoViajeScalarWhereInput | ArchivoViajeScalarWhereInput[]
  }

  export type GastoViajeUncheckedUpdateManyWithoutViajeNestedInput = {
    create?: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput> | GastoViajeCreateWithoutViajeInput[] | GastoViajeUncheckedCreateWithoutViajeInput[]
    connectOrCreate?: GastoViajeCreateOrConnectWithoutViajeInput | GastoViajeCreateOrConnectWithoutViajeInput[]
    upsert?: GastoViajeUpsertWithWhereUniqueWithoutViajeInput | GastoViajeUpsertWithWhereUniqueWithoutViajeInput[]
    createMany?: GastoViajeCreateManyViajeInputEnvelope
    set?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    disconnect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    delete?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    connect?: GastoViajeWhereUniqueInput | GastoViajeWhereUniqueInput[]
    update?: GastoViajeUpdateWithWhereUniqueWithoutViajeInput | GastoViajeUpdateWithWhereUniqueWithoutViajeInput[]
    updateMany?: GastoViajeUpdateManyWithWhereWithoutViajeInput | GastoViajeUpdateManyWithWhereWithoutViajeInput[]
    deleteMany?: GastoViajeScalarWhereInput | GastoViajeScalarWhereInput[]
  }

  export type FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput = {
    create?: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
    connectOrCreate?: FacturaDatosCreateOrConnectWithoutViajeInput
    upsert?: FacturaDatosUpsertWithoutViajeInput
    disconnect?: FacturaDatosWhereInput | boolean
    delete?: FacturaDatosWhereInput | boolean
    connect?: FacturaDatosWhereUniqueInput
    update?: XOR<XOR<FacturaDatosUpdateToOneWithWhereWithoutViajeInput, FacturaDatosUpdateWithoutViajeInput>, FacturaDatosUncheckedUpdateWithoutViajeInput>
  }

  export type CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput = {
    create?: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
    connectOrCreate?: CobranzaPagoCreateOrConnectWithoutViajeInput
    upsert?: CobranzaPagoUpsertWithoutViajeInput
    disconnect?: CobranzaPagoWhereInput | boolean
    delete?: CobranzaPagoWhereInput | boolean
    connect?: CobranzaPagoWhereUniqueInput
    update?: XOR<XOR<CobranzaPagoUpdateToOneWithWhereWithoutViajeInput, CobranzaPagoUpdateWithoutViajeInput>, CobranzaPagoUncheckedUpdateWithoutViajeInput>
  }

  export type ViajeCreateNestedOneWithoutSeguimientosInput = {
    create?: XOR<ViajeCreateWithoutSeguimientosInput, ViajeUncheckedCreateWithoutSeguimientosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutSeguimientosInput
    connect?: ViajeWhereUniqueInput
  }

  export type ViajeUpdateOneRequiredWithoutSeguimientosNestedInput = {
    create?: XOR<ViajeCreateWithoutSeguimientosInput, ViajeUncheckedCreateWithoutSeguimientosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutSeguimientosInput
    upsert?: ViajeUpsertWithoutSeguimientosInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutSeguimientosInput, ViajeUpdateWithoutSeguimientosInput>, ViajeUncheckedUpdateWithoutSeguimientosInput>
  }

  export type UsuarioCreateNestedOneWithoutComentariosInput = {
    create?: XOR<UsuarioCreateWithoutComentariosInput, UsuarioUncheckedCreateWithoutComentariosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutComentariosInput
    connect?: UsuarioWhereUniqueInput
  }

  export type ViajeCreateNestedOneWithoutComentariosInput = {
    create?: XOR<ViajeCreateWithoutComentariosInput, ViajeUncheckedCreateWithoutComentariosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutComentariosInput
    connect?: ViajeWhereUniqueInput
  }

  export type UsuarioUpdateOneRequiredWithoutComentariosNestedInput = {
    create?: XOR<UsuarioCreateWithoutComentariosInput, UsuarioUncheckedCreateWithoutComentariosInput>
    connectOrCreate?: UsuarioCreateOrConnectWithoutComentariosInput
    upsert?: UsuarioUpsertWithoutComentariosInput
    connect?: UsuarioWhereUniqueInput
    update?: XOR<XOR<UsuarioUpdateToOneWithWhereWithoutComentariosInput, UsuarioUpdateWithoutComentariosInput>, UsuarioUncheckedUpdateWithoutComentariosInput>
  }

  export type ViajeUpdateOneRequiredWithoutComentariosNestedInput = {
    create?: XOR<ViajeCreateWithoutComentariosInput, ViajeUncheckedCreateWithoutComentariosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutComentariosInput
    upsert?: ViajeUpsertWithoutComentariosInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutComentariosInput, ViajeUpdateWithoutComentariosInput>, ViajeUncheckedUpdateWithoutComentariosInput>
  }

  export type ViajeCreateNestedOneWithoutArchivosInput = {
    create?: XOR<ViajeCreateWithoutArchivosInput, ViajeUncheckedCreateWithoutArchivosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutArchivosInput
    connect?: ViajeWhereUniqueInput
  }

  export type ViajeUpdateOneRequiredWithoutArchivosNestedInput = {
    create?: XOR<ViajeCreateWithoutArchivosInput, ViajeUncheckedCreateWithoutArchivosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutArchivosInput
    upsert?: ViajeUpsertWithoutArchivosInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutArchivosInput, ViajeUpdateWithoutArchivosInput>, ViajeUncheckedUpdateWithoutArchivosInput>
  }

  export type ViajeCreateNestedOneWithoutFacturaDatosInput = {
    create?: XOR<ViajeCreateWithoutFacturaDatosInput, ViajeUncheckedCreateWithoutFacturaDatosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutFacturaDatosInput
    connect?: ViajeWhereUniqueInput
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ViajeUpdateOneRequiredWithoutFacturaDatosNestedInput = {
    create?: XOR<ViajeCreateWithoutFacturaDatosInput, ViajeUncheckedCreateWithoutFacturaDatosInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutFacturaDatosInput
    upsert?: ViajeUpsertWithoutFacturaDatosInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutFacturaDatosInput, ViajeUpdateWithoutFacturaDatosInput>, ViajeUncheckedUpdateWithoutFacturaDatosInput>
  }

  export type ViajeCreateNestedOneWithoutCobranzaPagoInput = {
    create?: XOR<ViajeCreateWithoutCobranzaPagoInput, ViajeUncheckedCreateWithoutCobranzaPagoInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutCobranzaPagoInput
    connect?: ViajeWhereUniqueInput
  }

  export type ViajeUpdateOneRequiredWithoutCobranzaPagoNestedInput = {
    create?: XOR<ViajeCreateWithoutCobranzaPagoInput, ViajeUncheckedCreateWithoutCobranzaPagoInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutCobranzaPagoInput
    upsert?: ViajeUpsertWithoutCobranzaPagoInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutCobranzaPagoInput, ViajeUpdateWithoutCobranzaPagoInput>, ViajeUncheckedUpdateWithoutCobranzaPagoInput>
  }

  export type ViajeCreateNestedOneWithoutGastosViajeInput = {
    create?: XOR<ViajeCreateWithoutGastosViajeInput, ViajeUncheckedCreateWithoutGastosViajeInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutGastosViajeInput
    connect?: ViajeWhereUniqueInput
  }

  export type ViajeUpdateOneRequiredWithoutGastosViajeNestedInput = {
    create?: XOR<ViajeCreateWithoutGastosViajeInput, ViajeUncheckedCreateWithoutGastosViajeInput>
    connectOrCreate?: ViajeCreateOrConnectWithoutGastosViajeInput
    upsert?: ViajeUpsertWithoutGastosViajeInput
    connect?: ViajeWhereUniqueInput
    update?: XOR<XOR<ViajeUpdateToOneWithWhereWithoutGastosViajeInput, ViajeUpdateWithoutGastosViajeInput>, ViajeUncheckedUpdateWithoutGastosViajeInput>
  }

  export type VehiculoCreateNestedOneWithoutMantenimientosInput = {
    create?: XOR<VehiculoCreateWithoutMantenimientosInput, VehiculoUncheckedCreateWithoutMantenimientosInput>
    connectOrCreate?: VehiculoCreateOrConnectWithoutMantenimientosInput
    connect?: VehiculoWhereUniqueInput
  }

  export type VehiculoUpdateOneRequiredWithoutMantenimientosNestedInput = {
    create?: XOR<VehiculoCreateWithoutMantenimientosInput, VehiculoUncheckedCreateWithoutMantenimientosInput>
    connectOrCreate?: VehiculoCreateOrConnectWithoutMantenimientosInput
    upsert?: VehiculoUpsertWithoutMantenimientosInput
    connect?: VehiculoWhereUniqueInput
    update?: XOR<XOR<VehiculoUpdateToOneWithWhereWithoutMantenimientosInput, VehiculoUpdateWithoutMantenimientosInput>, VehiculoUncheckedUpdateWithoutMantenimientosInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type ViajeCreateWithoutCreadorInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutCreadorInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutCreadorInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput>
  }

  export type ViajeCreateManyCreadorInputEnvelope = {
    data: ViajeCreateManyCreadorInput | ViajeCreateManyCreadorInput[]
    skipDuplicates?: boolean
  }

  export type ComentarioViajeCreateWithoutAutorInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    viaje: ViajeCreateNestedOneWithoutComentariosInput
  }

  export type ComentarioViajeUncheckedCreateWithoutAutorInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    viajeId: string
  }

  export type ComentarioViajeCreateOrConnectWithoutAutorInput = {
    where: ComentarioViajeWhereUniqueInput
    create: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput>
  }

  export type ComentarioViajeCreateManyAutorInputEnvelope = {
    data: ComentarioViajeCreateManyAutorInput | ComentarioViajeCreateManyAutorInput[]
    skipDuplicates?: boolean
  }

  export type ViajeUpsertWithWhereUniqueWithoutCreadorInput = {
    where: ViajeWhereUniqueInput
    update: XOR<ViajeUpdateWithoutCreadorInput, ViajeUncheckedUpdateWithoutCreadorInput>
    create: XOR<ViajeCreateWithoutCreadorInput, ViajeUncheckedCreateWithoutCreadorInput>
  }

  export type ViajeUpdateWithWhereUniqueWithoutCreadorInput = {
    where: ViajeWhereUniqueInput
    data: XOR<ViajeUpdateWithoutCreadorInput, ViajeUncheckedUpdateWithoutCreadorInput>
  }

  export type ViajeUpdateManyWithWhereWithoutCreadorInput = {
    where: ViajeScalarWhereInput
    data: XOR<ViajeUpdateManyMutationInput, ViajeUncheckedUpdateManyWithoutCreadorInput>
  }

  export type ViajeScalarWhereInput = {
    AND?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
    OR?: ViajeScalarWhereInput[]
    NOT?: ViajeScalarWhereInput | ViajeScalarWhereInput[]
    id?: StringFilter<"Viaje"> | string
    nombre?: StringFilter<"Viaje"> | string
    unidad?: StringFilter<"Viaje"> | string
    operador?: StringFilter<"Viaje"> | string
    servicio?: StringFilter<"Viaje"> | string
    ruta?: StringFilter<"Viaje"> | string
    nota?: StringNullableFilter<"Viaje"> | string | null
    estatus?: StringFilter<"Viaje"> | string
    createdAt?: DateTimeFilter<"Viaje"> | Date | string
    updatedAt?: DateTimeFilter<"Viaje"> | Date | string
    etaCarga?: StringFilter<"Viaje"> | string
    llegadaCarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoCarga?: StringNullableFilter<"Viaje"> | string | null
    horaCarga?: StringNullableFilter<"Viaje"> | string | null
    salidaCarga?: StringNullableFilter<"Viaje"> | string | null
    etaDescarga?: StringNullableFilter<"Viaje"> | string | null
    llegadaDescarga?: StringNullableFilter<"Viaje"> | string | null
    ingresoDescarga?: StringNullableFilter<"Viaje"> | string | null
    horaDescarga?: StringNullableFilter<"Viaje"> | string | null
    salidaDescarga?: StringNullableFilter<"Viaje"> | string | null
    referencia?: StringNullableFilter<"Viaje"> | string | null
    observaciones?: StringNullableFilter<"Viaje"> | string | null
    cliente?: StringNullableFilter<"Viaje"> | string | null
    clienteId?: StringNullableFilter<"Viaje"> | string | null
    costoServicio?: FloatFilter<"Viaje"> | number
    cobranzaTerminada?: BoolFilter<"Viaje"> | boolean
    creadorId?: StringFilter<"Viaje"> | string
  }

  export type ComentarioViajeUpsertWithWhereUniqueWithoutAutorInput = {
    where: ComentarioViajeWhereUniqueInput
    update: XOR<ComentarioViajeUpdateWithoutAutorInput, ComentarioViajeUncheckedUpdateWithoutAutorInput>
    create: XOR<ComentarioViajeCreateWithoutAutorInput, ComentarioViajeUncheckedCreateWithoutAutorInput>
  }

  export type ComentarioViajeUpdateWithWhereUniqueWithoutAutorInput = {
    where: ComentarioViajeWhereUniqueInput
    data: XOR<ComentarioViajeUpdateWithoutAutorInput, ComentarioViajeUncheckedUpdateWithoutAutorInput>
  }

  export type ComentarioViajeUpdateManyWithWhereWithoutAutorInput = {
    where: ComentarioViajeScalarWhereInput
    data: XOR<ComentarioViajeUpdateManyMutationInput, ComentarioViajeUncheckedUpdateManyWithoutAutorInput>
  }

  export type ComentarioViajeScalarWhereInput = {
    AND?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
    OR?: ComentarioViajeScalarWhereInput[]
    NOT?: ComentarioViajeScalarWhereInput | ComentarioViajeScalarWhereInput[]
    id?: StringFilter<"ComentarioViaje"> | string
    mensaje?: StringFilter<"ComentarioViaje"> | string
    fechaIso?: DateTimeFilter<"ComentarioViaje"> | Date | string
    autorId?: StringFilter<"ComentarioViaje"> | string
    viajeId?: StringFilter<"ComentarioViaje"> | string
  }

  export type MantenimientoCreateWithoutVehiculoInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
  }

  export type MantenimientoUncheckedCreateWithoutVehiculoInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
  }

  export type MantenimientoCreateOrConnectWithoutVehiculoInput = {
    where: MantenimientoWhereUniqueInput
    create: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput>
  }

  export type MantenimientoCreateManyVehiculoInputEnvelope = {
    data: MantenimientoCreateManyVehiculoInput | MantenimientoCreateManyVehiculoInput[]
    skipDuplicates?: boolean
  }

  export type MantenimientoUpsertWithWhereUniqueWithoutVehiculoInput = {
    where: MantenimientoWhereUniqueInput
    update: XOR<MantenimientoUpdateWithoutVehiculoInput, MantenimientoUncheckedUpdateWithoutVehiculoInput>
    create: XOR<MantenimientoCreateWithoutVehiculoInput, MantenimientoUncheckedCreateWithoutVehiculoInput>
  }

  export type MantenimientoUpdateWithWhereUniqueWithoutVehiculoInput = {
    where: MantenimientoWhereUniqueInput
    data: XOR<MantenimientoUpdateWithoutVehiculoInput, MantenimientoUncheckedUpdateWithoutVehiculoInput>
  }

  export type MantenimientoUpdateManyWithWhereWithoutVehiculoInput = {
    where: MantenimientoScalarWhereInput
    data: XOR<MantenimientoUpdateManyMutationInput, MantenimientoUncheckedUpdateManyWithoutVehiculoInput>
  }

  export type MantenimientoScalarWhereInput = {
    AND?: MantenimientoScalarWhereInput | MantenimientoScalarWhereInput[]
    OR?: MantenimientoScalarWhereInput[]
    NOT?: MantenimientoScalarWhereInput | MantenimientoScalarWhereInput[]
    id?: StringFilter<"Mantenimiento"> | string
    fecha?: StringFilter<"Mantenimiento"> | string
    descripcion?: StringFilter<"Mantenimiento"> | string
    costo?: FloatFilter<"Mantenimiento"> | number
    createdAt?: DateTimeFilter<"Mantenimiento"> | Date | string
    vehiculoId?: StringFilter<"Mantenimiento"> | string
  }

  export type ViajeCreateWithoutClienteRelInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutClienteRelInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutClienteRelInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput>
  }

  export type ViajeCreateManyClienteRelInputEnvelope = {
    data: ViajeCreateManyClienteRelInput | ViajeCreateManyClienteRelInput[]
    skipDuplicates?: boolean
  }

  export type ViajeUpsertWithWhereUniqueWithoutClienteRelInput = {
    where: ViajeWhereUniqueInput
    update: XOR<ViajeUpdateWithoutClienteRelInput, ViajeUncheckedUpdateWithoutClienteRelInput>
    create: XOR<ViajeCreateWithoutClienteRelInput, ViajeUncheckedCreateWithoutClienteRelInput>
  }

  export type ViajeUpdateWithWhereUniqueWithoutClienteRelInput = {
    where: ViajeWhereUniqueInput
    data: XOR<ViajeUpdateWithoutClienteRelInput, ViajeUncheckedUpdateWithoutClienteRelInput>
  }

  export type ViajeUpdateManyWithWhereWithoutClienteRelInput = {
    where: ViajeScalarWhereInput
    data: XOR<ViajeUpdateManyMutationInput, ViajeUncheckedUpdateManyWithoutClienteRelInput>
  }

  export type UsuarioCreateWithoutViajesCreadosInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    comentarios?: ComentarioViajeCreateNestedManyWithoutAutorInput
  }

  export type UsuarioUncheckedCreateWithoutViajesCreadosInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutAutorInput
  }

  export type UsuarioCreateOrConnectWithoutViajesCreadosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutViajesCreadosInput, UsuarioUncheckedCreateWithoutViajesCreadosInput>
  }

  export type ClienteCreateWithoutViajesInput = {
    id?: string
    nombre: string
    rfc?: string | null
    direccionFiscal?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClienteUncheckedCreateWithoutViajesInput = {
    id?: string
    nombre: string
    rfc?: string | null
    direccionFiscal?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ClienteCreateOrConnectWithoutViajesInput = {
    where: ClienteWhereUniqueInput
    create: XOR<ClienteCreateWithoutViajesInput, ClienteUncheckedCreateWithoutViajesInput>
  }

  export type RecoleccionSeguimientoCreateWithoutViajeInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
  }

  export type RecoleccionSeguimientoUncheckedCreateWithoutViajeInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
  }

  export type RecoleccionSeguimientoCreateOrConnectWithoutViajeInput = {
    where: RecoleccionSeguimientoWhereUniqueInput
    create: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput>
  }

  export type RecoleccionSeguimientoCreateManyViajeInputEnvelope = {
    data: RecoleccionSeguimientoCreateManyViajeInput | RecoleccionSeguimientoCreateManyViajeInput[]
    skipDuplicates?: boolean
  }

  export type ComentarioViajeCreateWithoutViajeInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autor: UsuarioCreateNestedOneWithoutComentariosInput
  }

  export type ComentarioViajeUncheckedCreateWithoutViajeInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autorId: string
  }

  export type ComentarioViajeCreateOrConnectWithoutViajeInput = {
    where: ComentarioViajeWhereUniqueInput
    create: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput>
  }

  export type ComentarioViajeCreateManyViajeInputEnvelope = {
    data: ComentarioViajeCreateManyViajeInput | ComentarioViajeCreateManyViajeInput[]
    skipDuplicates?: boolean
  }

  export type ArchivoViajeCreateWithoutViajeInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
  }

  export type ArchivoViajeUncheckedCreateWithoutViajeInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
  }

  export type ArchivoViajeCreateOrConnectWithoutViajeInput = {
    where: ArchivoViajeWhereUniqueInput
    create: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput>
  }

  export type ArchivoViajeCreateManyViajeInputEnvelope = {
    data: ArchivoViajeCreateManyViajeInput | ArchivoViajeCreateManyViajeInput[]
    skipDuplicates?: boolean
  }

  export type GastoViajeCreateWithoutViajeInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
  }

  export type GastoViajeUncheckedCreateWithoutViajeInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
  }

  export type GastoViajeCreateOrConnectWithoutViajeInput = {
    where: GastoViajeWhereUniqueInput
    create: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput>
  }

  export type GastoViajeCreateManyViajeInputEnvelope = {
    data: GastoViajeCreateManyViajeInput | GastoViajeCreateManyViajeInput[]
    skipDuplicates?: boolean
  }

  export type FacturaDatosCreateWithoutViajeInput = {
    id?: string
    requiereCartaPorte?: boolean
    folio?: string | null
    uuid?: string | null
    subtotal?: number | null
    iva?: number | null
    retencionIsr?: number | null
    retencionIva?: number | null
    total?: number | null
    fechaEmision?: string | null
    fechaPago?: string | null
    metodoPago?: string | null
    formaPago?: string | null
    estatusFactura?: string
    observaciones?: string | null
  }

  export type FacturaDatosUncheckedCreateWithoutViajeInput = {
    id?: string
    requiereCartaPorte?: boolean
    folio?: string | null
    uuid?: string | null
    subtotal?: number | null
    iva?: number | null
    retencionIsr?: number | null
    retencionIva?: number | null
    total?: number | null
    fechaEmision?: string | null
    fechaPago?: string | null
    metodoPago?: string | null
    formaPago?: string | null
    estatusFactura?: string
    observaciones?: string | null
  }

  export type FacturaDatosCreateOrConnectWithoutViajeInput = {
    where: FacturaDatosWhereUniqueInput
    create: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
  }

  export type CobranzaPagoCreateWithoutViajeInput = {
    id?: string
    metodoPago?: string | null
    fechaPago?: string | null
    referencia?: string | null
  }

  export type CobranzaPagoUncheckedCreateWithoutViajeInput = {
    id?: string
    metodoPago?: string | null
    fechaPago?: string | null
    referencia?: string | null
  }

  export type CobranzaPagoCreateOrConnectWithoutViajeInput = {
    where: CobranzaPagoWhereUniqueInput
    create: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
  }

  export type UsuarioUpsertWithoutViajesCreadosInput = {
    update: XOR<UsuarioUpdateWithoutViajesCreadosInput, UsuarioUncheckedUpdateWithoutViajesCreadosInput>
    create: XOR<UsuarioCreateWithoutViajesCreadosInput, UsuarioUncheckedCreateWithoutViajesCreadosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutViajesCreadosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutViajesCreadosInput, UsuarioUncheckedUpdateWithoutViajesCreadosInput>
  }

  export type UsuarioUpdateWithoutViajesCreadosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comentarios?: ComentarioViajeUpdateManyWithoutAutorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutViajesCreadosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutAutorNestedInput
  }

  export type ClienteUpsertWithoutViajesInput = {
    update: XOR<ClienteUpdateWithoutViajesInput, ClienteUncheckedUpdateWithoutViajesInput>
    create: XOR<ClienteCreateWithoutViajesInput, ClienteUncheckedCreateWithoutViajesInput>
    where?: ClienteWhereInput
  }

  export type ClienteUpdateToOneWithWhereWithoutViajesInput = {
    where?: ClienteWhereInput
    data: XOR<ClienteUpdateWithoutViajesInput, ClienteUncheckedUpdateWithoutViajesInput>
  }

  export type ClienteUpdateWithoutViajesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClienteUncheckedUpdateWithoutViajesInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    rfc?: NullableStringFieldUpdateOperationsInput | string | null
    direccionFiscal?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RecoleccionSeguimientoUpsertWithWhereUniqueWithoutViajeInput = {
    where: RecoleccionSeguimientoWhereUniqueInput
    update: XOR<RecoleccionSeguimientoUpdateWithoutViajeInput, RecoleccionSeguimientoUncheckedUpdateWithoutViajeInput>
    create: XOR<RecoleccionSeguimientoCreateWithoutViajeInput, RecoleccionSeguimientoUncheckedCreateWithoutViajeInput>
  }

  export type RecoleccionSeguimientoUpdateWithWhereUniqueWithoutViajeInput = {
    where: RecoleccionSeguimientoWhereUniqueInput
    data: XOR<RecoleccionSeguimientoUpdateWithoutViajeInput, RecoleccionSeguimientoUncheckedUpdateWithoutViajeInput>
  }

  export type RecoleccionSeguimientoUpdateManyWithWhereWithoutViajeInput = {
    where: RecoleccionSeguimientoScalarWhereInput
    data: XOR<RecoleccionSeguimientoUpdateManyMutationInput, RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeInput>
  }

  export type RecoleccionSeguimientoScalarWhereInput = {
    AND?: RecoleccionSeguimientoScalarWhereInput | RecoleccionSeguimientoScalarWhereInput[]
    OR?: RecoleccionSeguimientoScalarWhereInput[]
    NOT?: RecoleccionSeguimientoScalarWhereInput | RecoleccionSeguimientoScalarWhereInput[]
    id?: StringFilter<"RecoleccionSeguimiento"> | string
    origen?: StringFilter<"RecoleccionSeguimiento"> | string
    destino?: StringFilter<"RecoleccionSeguimiento"> | string
    etaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaCarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    etaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    llegadaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    ingresoDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    horaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    salidaDescarga?: StringNullableFilter<"RecoleccionSeguimiento"> | string | null
    viajeId?: StringFilter<"RecoleccionSeguimiento"> | string
  }

  export type ComentarioViajeUpsertWithWhereUniqueWithoutViajeInput = {
    where: ComentarioViajeWhereUniqueInput
    update: XOR<ComentarioViajeUpdateWithoutViajeInput, ComentarioViajeUncheckedUpdateWithoutViajeInput>
    create: XOR<ComentarioViajeCreateWithoutViajeInput, ComentarioViajeUncheckedCreateWithoutViajeInput>
  }

  export type ComentarioViajeUpdateWithWhereUniqueWithoutViajeInput = {
    where: ComentarioViajeWhereUniqueInput
    data: XOR<ComentarioViajeUpdateWithoutViajeInput, ComentarioViajeUncheckedUpdateWithoutViajeInput>
  }

  export type ComentarioViajeUpdateManyWithWhereWithoutViajeInput = {
    where: ComentarioViajeScalarWhereInput
    data: XOR<ComentarioViajeUpdateManyMutationInput, ComentarioViajeUncheckedUpdateManyWithoutViajeInput>
  }

  export type ArchivoViajeUpsertWithWhereUniqueWithoutViajeInput = {
    where: ArchivoViajeWhereUniqueInput
    update: XOR<ArchivoViajeUpdateWithoutViajeInput, ArchivoViajeUncheckedUpdateWithoutViajeInput>
    create: XOR<ArchivoViajeCreateWithoutViajeInput, ArchivoViajeUncheckedCreateWithoutViajeInput>
  }

  export type ArchivoViajeUpdateWithWhereUniqueWithoutViajeInput = {
    where: ArchivoViajeWhereUniqueInput
    data: XOR<ArchivoViajeUpdateWithoutViajeInput, ArchivoViajeUncheckedUpdateWithoutViajeInput>
  }

  export type ArchivoViajeUpdateManyWithWhereWithoutViajeInput = {
    where: ArchivoViajeScalarWhereInput
    data: XOR<ArchivoViajeUpdateManyMutationInput, ArchivoViajeUncheckedUpdateManyWithoutViajeInput>
  }

  export type ArchivoViajeScalarWhereInput = {
    AND?: ArchivoViajeScalarWhereInput | ArchivoViajeScalarWhereInput[]
    OR?: ArchivoViajeScalarWhereInput[]
    NOT?: ArchivoViajeScalarWhereInput | ArchivoViajeScalarWhereInput[]
    id?: StringFilter<"ArchivoViaje"> | string
    nombre?: StringFilter<"ArchivoViaje"> | string
    mime?: StringFilter<"ArchivoViaje"> | string
    base64?: StringFilter<"ArchivoViaje"> | string
    categoria?: StringFilter<"ArchivoViaje"> | string
    viajeId?: StringFilter<"ArchivoViaje"> | string
  }

  export type GastoViajeUpsertWithWhereUniqueWithoutViajeInput = {
    where: GastoViajeWhereUniqueInput
    update: XOR<GastoViajeUpdateWithoutViajeInput, GastoViajeUncheckedUpdateWithoutViajeInput>
    create: XOR<GastoViajeCreateWithoutViajeInput, GastoViajeUncheckedCreateWithoutViajeInput>
  }

  export type GastoViajeUpdateWithWhereUniqueWithoutViajeInput = {
    where: GastoViajeWhereUniqueInput
    data: XOR<GastoViajeUpdateWithoutViajeInput, GastoViajeUncheckedUpdateWithoutViajeInput>
  }

  export type GastoViajeUpdateManyWithWhereWithoutViajeInput = {
    where: GastoViajeScalarWhereInput
    data: XOR<GastoViajeUpdateManyMutationInput, GastoViajeUncheckedUpdateManyWithoutViajeInput>
  }

  export type GastoViajeScalarWhereInput = {
    AND?: GastoViajeScalarWhereInput | GastoViajeScalarWhereInput[]
    OR?: GastoViajeScalarWhereInput[]
    NOT?: GastoViajeScalarWhereInput | GastoViajeScalarWhereInput[]
    id?: StringFilter<"GastoViaje"> | string
    concepto?: StringFilter<"GastoViaje"> | string
    monto?: FloatFilter<"GastoViaje"> | number
    fechaIso?: DateTimeFilter<"GastoViaje"> | Date | string
    createdAt?: DateTimeFilter<"GastoViaje"> | Date | string
    viajeId?: StringFilter<"GastoViaje"> | string
  }

  export type FacturaDatosUpsertWithoutViajeInput = {
    update: XOR<FacturaDatosUpdateWithoutViajeInput, FacturaDatosUncheckedUpdateWithoutViajeInput>
    create: XOR<FacturaDatosCreateWithoutViajeInput, FacturaDatosUncheckedCreateWithoutViajeInput>
    where?: FacturaDatosWhereInput
  }

  export type FacturaDatosUpdateToOneWithWhereWithoutViajeInput = {
    where?: FacturaDatosWhereInput
    data: XOR<FacturaDatosUpdateWithoutViajeInput, FacturaDatosUncheckedUpdateWithoutViajeInput>
  }

  export type FacturaDatosUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FacturaDatosUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    requiereCartaPorte?: BoolFieldUpdateOperationsInput | boolean
    folio?: NullableStringFieldUpdateOperationsInput | string | null
    uuid?: NullableStringFieldUpdateOperationsInput | string | null
    subtotal?: NullableFloatFieldUpdateOperationsInput | number | null
    iva?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIsr?: NullableFloatFieldUpdateOperationsInput | number | null
    retencionIva?: NullableFloatFieldUpdateOperationsInput | number | null
    total?: NullableFloatFieldUpdateOperationsInput | number | null
    fechaEmision?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    formaPago?: NullableStringFieldUpdateOperationsInput | string | null
    estatusFactura?: StringFieldUpdateOperationsInput | string
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CobranzaPagoUpsertWithoutViajeInput = {
    update: XOR<CobranzaPagoUpdateWithoutViajeInput, CobranzaPagoUncheckedUpdateWithoutViajeInput>
    create: XOR<CobranzaPagoCreateWithoutViajeInput, CobranzaPagoUncheckedCreateWithoutViajeInput>
    where?: CobranzaPagoWhereInput
  }

  export type CobranzaPagoUpdateToOneWithWhereWithoutViajeInput = {
    where?: CobranzaPagoWhereInput
    data: XOR<CobranzaPagoUpdateWithoutViajeInput, CobranzaPagoUncheckedUpdateWithoutViajeInput>
  }

  export type CobranzaPagoUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CobranzaPagoUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    metodoPago?: NullableStringFieldUpdateOperationsInput | string | null
    fechaPago?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ViajeCreateWithoutSeguimientosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutSeguimientosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutSeguimientosInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutSeguimientosInput, ViajeUncheckedCreateWithoutSeguimientosInput>
  }

  export type ViajeUpsertWithoutSeguimientosInput = {
    update: XOR<ViajeUpdateWithoutSeguimientosInput, ViajeUncheckedUpdateWithoutSeguimientosInput>
    create: XOR<ViajeCreateWithoutSeguimientosInput, ViajeUncheckedCreateWithoutSeguimientosInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutSeguimientosInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutSeguimientosInput, ViajeUncheckedUpdateWithoutSeguimientosInput>
  }

  export type ViajeUpdateWithoutSeguimientosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutSeguimientosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type UsuarioCreateWithoutComentariosInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    viajesCreados?: ViajeCreateNestedManyWithoutCreadorInput
  }

  export type UsuarioUncheckedCreateWithoutComentariosInput = {
    id?: string
    email: string
    nombre: string
    apellido: string
    password: string
    puesto?: string | null
    activo?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    viajesCreados?: ViajeUncheckedCreateNestedManyWithoutCreadorInput
  }

  export type UsuarioCreateOrConnectWithoutComentariosInput = {
    where: UsuarioWhereUniqueInput
    create: XOR<UsuarioCreateWithoutComentariosInput, UsuarioUncheckedCreateWithoutComentariosInput>
  }

  export type ViajeCreateWithoutComentariosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutComentariosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutComentariosInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutComentariosInput, ViajeUncheckedCreateWithoutComentariosInput>
  }

  export type UsuarioUpsertWithoutComentariosInput = {
    update: XOR<UsuarioUpdateWithoutComentariosInput, UsuarioUncheckedUpdateWithoutComentariosInput>
    create: XOR<UsuarioCreateWithoutComentariosInput, UsuarioUncheckedCreateWithoutComentariosInput>
    where?: UsuarioWhereInput
  }

  export type UsuarioUpdateToOneWithWhereWithoutComentariosInput = {
    where?: UsuarioWhereInput
    data: XOR<UsuarioUpdateWithoutComentariosInput, UsuarioUncheckedUpdateWithoutComentariosInput>
  }

  export type UsuarioUpdateWithoutComentariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajesCreados?: ViajeUpdateManyWithoutCreadorNestedInput
  }

  export type UsuarioUncheckedUpdateWithoutComentariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    apellido?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    puesto?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    viajesCreados?: ViajeUncheckedUpdateManyWithoutCreadorNestedInput
  }

  export type ViajeUpsertWithoutComentariosInput = {
    update: XOR<ViajeUpdateWithoutComentariosInput, ViajeUncheckedUpdateWithoutComentariosInput>
    create: XOR<ViajeCreateWithoutComentariosInput, ViajeUncheckedCreateWithoutComentariosInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutComentariosInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutComentariosInput, ViajeUncheckedUpdateWithoutComentariosInput>
  }

  export type ViajeUpdateWithoutComentariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutComentariosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeCreateWithoutArchivosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutArchivosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutArchivosInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutArchivosInput, ViajeUncheckedCreateWithoutArchivosInput>
  }

  export type ViajeUpsertWithoutArchivosInput = {
    update: XOR<ViajeUpdateWithoutArchivosInput, ViajeUncheckedUpdateWithoutArchivosInput>
    create: XOR<ViajeCreateWithoutArchivosInput, ViajeUncheckedCreateWithoutArchivosInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutArchivosInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutArchivosInput, ViajeUncheckedUpdateWithoutArchivosInput>
  }

  export type ViajeUpdateWithoutArchivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutArchivosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeCreateWithoutFacturaDatosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutFacturaDatosInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutFacturaDatosInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutFacturaDatosInput, ViajeUncheckedCreateWithoutFacturaDatosInput>
  }

  export type ViajeUpsertWithoutFacturaDatosInput = {
    update: XOR<ViajeUpdateWithoutFacturaDatosInput, ViajeUncheckedUpdateWithoutFacturaDatosInput>
    create: XOR<ViajeCreateWithoutFacturaDatosInput, ViajeUncheckedCreateWithoutFacturaDatosInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutFacturaDatosInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutFacturaDatosInput, ViajeUncheckedUpdateWithoutFacturaDatosInput>
  }

  export type ViajeUpdateWithoutFacturaDatosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutFacturaDatosInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeCreateWithoutCobranzaPagoInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutCobranzaPagoInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    gastosViaje?: GastoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutCobranzaPagoInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutCobranzaPagoInput, ViajeUncheckedCreateWithoutCobranzaPagoInput>
  }

  export type ViajeUpsertWithoutCobranzaPagoInput = {
    update: XOR<ViajeUpdateWithoutCobranzaPagoInput, ViajeUncheckedUpdateWithoutCobranzaPagoInput>
    create: XOR<ViajeCreateWithoutCobranzaPagoInput, ViajeUncheckedCreateWithoutCobranzaPagoInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutCobranzaPagoInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutCobranzaPagoInput, ViajeUncheckedUpdateWithoutCobranzaPagoInput>
  }

  export type ViajeUpdateWithoutCobranzaPagoInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutCobranzaPagoInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeCreateWithoutGastosViajeInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creador: UsuarioCreateNestedOneWithoutViajesCreadosInput
    clienteRel?: ClienteCreateNestedOneWithoutViajesInput
    seguimientos?: RecoleccionSeguimientoCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoCreateNestedOneWithoutViajeInput
  }

  export type ViajeUncheckedCreateWithoutGastosViajeInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
    seguimientos?: RecoleccionSeguimientoUncheckedCreateNestedManyWithoutViajeInput
    comentarios?: ComentarioViajeUncheckedCreateNestedManyWithoutViajeInput
    archivos?: ArchivoViajeUncheckedCreateNestedManyWithoutViajeInput
    facturaDatos?: FacturaDatosUncheckedCreateNestedOneWithoutViajeInput
    cobranzaPago?: CobranzaPagoUncheckedCreateNestedOneWithoutViajeInput
  }

  export type ViajeCreateOrConnectWithoutGastosViajeInput = {
    where: ViajeWhereUniqueInput
    create: XOR<ViajeCreateWithoutGastosViajeInput, ViajeUncheckedCreateWithoutGastosViajeInput>
  }

  export type ViajeUpsertWithoutGastosViajeInput = {
    update: XOR<ViajeUpdateWithoutGastosViajeInput, ViajeUncheckedUpdateWithoutGastosViajeInput>
    create: XOR<ViajeCreateWithoutGastosViajeInput, ViajeUncheckedCreateWithoutGastosViajeInput>
    where?: ViajeWhereInput
  }

  export type ViajeUpdateToOneWithWhereWithoutGastosViajeInput = {
    where?: ViajeWhereInput
    data: XOR<ViajeUpdateWithoutGastosViajeInput, ViajeUncheckedUpdateWithoutGastosViajeInput>
  }

  export type ViajeUpdateWithoutGastosViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutGastosViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type VehiculoCreateWithoutMantenimientosInput = {
    id?: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja?: string | null
    vencimientoSeguro?: string | null
    aseguradora?: string | null
    polizaSeguro?: string | null
    folioVerificacion?: string | null
    vencimientoVerificacion?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VehiculoUncheckedCreateWithoutMantenimientosInput = {
    id?: string
    numeroEconomico: string
    placas: string
    tipo: string
    tipoCaja?: string | null
    vencimientoSeguro?: string | null
    aseguradora?: string | null
    polizaSeguro?: string | null
    folioVerificacion?: string | null
    vencimientoVerificacion?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VehiculoCreateOrConnectWithoutMantenimientosInput = {
    where: VehiculoWhereUniqueInput
    create: XOR<VehiculoCreateWithoutMantenimientosInput, VehiculoUncheckedCreateWithoutMantenimientosInput>
  }

  export type VehiculoUpsertWithoutMantenimientosInput = {
    update: XOR<VehiculoUpdateWithoutMantenimientosInput, VehiculoUncheckedUpdateWithoutMantenimientosInput>
    create: XOR<VehiculoCreateWithoutMantenimientosInput, VehiculoUncheckedCreateWithoutMantenimientosInput>
    where?: VehiculoWhereInput
  }

  export type VehiculoUpdateToOneWithWhereWithoutMantenimientosInput = {
    where?: VehiculoWhereInput
    data: XOR<VehiculoUpdateWithoutMantenimientosInput, VehiculoUncheckedUpdateWithoutMantenimientosInput>
  }

  export type VehiculoUpdateWithoutMantenimientosInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VehiculoUncheckedUpdateWithoutMantenimientosInput = {
    id?: StringFieldUpdateOperationsInput | string
    numeroEconomico?: StringFieldUpdateOperationsInput | string
    placas?: StringFieldUpdateOperationsInput | string
    tipo?: StringFieldUpdateOperationsInput | string
    tipoCaja?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    aseguradora?: NullableStringFieldUpdateOperationsInput | string | null
    polizaSeguro?: NullableStringFieldUpdateOperationsInput | string | null
    folioVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    vencimientoVerificacion?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ViajeCreateManyCreadorInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    clienteId?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
  }

  export type ComentarioViajeCreateManyAutorInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    viajeId: string
  }

  export type ViajeUpdateWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    clienteRel?: ClienteUpdateOneWithoutViajesNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateManyWithoutCreadorInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    clienteId?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ComentarioViajeUpdateWithoutAutorInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    viaje?: ViajeUpdateOneRequiredWithoutComentariosNestedInput
  }

  export type ComentarioViajeUncheckedUpdateWithoutAutorInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type ComentarioViajeUncheckedUpdateManyWithoutAutorInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    viajeId?: StringFieldUpdateOperationsInput | string
  }

  export type MantenimientoCreateManyVehiculoInput = {
    id?: string
    fecha: string
    descripcion: string
    costo: number
    createdAt?: Date | string
  }

  export type MantenimientoUpdateWithoutVehiculoInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MantenimientoUncheckedUpdateWithoutVehiculoInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MantenimientoUncheckedUpdateManyWithoutVehiculoInput = {
    id?: StringFieldUpdateOperationsInput | string
    fecha?: StringFieldUpdateOperationsInput | string
    descripcion?: StringFieldUpdateOperationsInput | string
    costo?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ViajeCreateManyClienteRelInput = {
    id?: string
    nombre: string
    unidad: string
    operador: string
    servicio: string
    ruta: string
    nota?: string | null
    estatus?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    etaCarga: string
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
    referencia?: string | null
    observaciones?: string | null
    cliente?: string | null
    costoServicio?: number
    cobranzaTerminada?: boolean
    creadorId: string
  }

  export type ViajeUpdateWithoutClienteRelInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creador?: UsuarioUpdateOneRequiredWithoutViajesCreadosNestedInput
    seguimientos?: RecoleccionSeguimientoUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateWithoutClienteRelInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
    seguimientos?: RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeNestedInput
    comentarios?: ComentarioViajeUncheckedUpdateManyWithoutViajeNestedInput
    archivos?: ArchivoViajeUncheckedUpdateManyWithoutViajeNestedInput
    gastosViaje?: GastoViajeUncheckedUpdateManyWithoutViajeNestedInput
    facturaDatos?: FacturaDatosUncheckedUpdateOneWithoutViajeNestedInput
    cobranzaPago?: CobranzaPagoUncheckedUpdateOneWithoutViajeNestedInput
  }

  export type ViajeUncheckedUpdateManyWithoutClienteRelInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    unidad?: StringFieldUpdateOperationsInput | string
    operador?: StringFieldUpdateOperationsInput | string
    servicio?: StringFieldUpdateOperationsInput | string
    ruta?: StringFieldUpdateOperationsInput | string
    nota?: NullableStringFieldUpdateOperationsInput | string | null
    estatus?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    etaCarga?: StringFieldUpdateOperationsInput | string
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    referencia?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    cliente?: NullableStringFieldUpdateOperationsInput | string | null
    costoServicio?: FloatFieldUpdateOperationsInput | number
    cobranzaTerminada?: BoolFieldUpdateOperationsInput | boolean
    creadorId?: StringFieldUpdateOperationsInput | string
  }

  export type RecoleccionSeguimientoCreateManyViajeInput = {
    id?: string
    origen: string
    destino: string
    etaCarga?: string | null
    llegadaCarga?: string | null
    ingresoCarga?: string | null
    horaCarga?: string | null
    salidaCarga?: string | null
    etaDescarga?: string | null
    llegadaDescarga?: string | null
    ingresoDescarga?: string | null
    horaDescarga?: string | null
    salidaDescarga?: string | null
  }

  export type ComentarioViajeCreateManyViajeInput = {
    id?: string
    mensaje: string
    fechaIso?: Date | string
    autorId: string
  }

  export type ArchivoViajeCreateManyViajeInput = {
    id?: string
    nombre: string
    mime: string
    base64: string
    categoria: string
  }

  export type GastoViajeCreateManyViajeInput = {
    id?: string
    concepto: string
    monto: number
    fechaIso?: Date | string
    createdAt?: Date | string
  }

  export type RecoleccionSeguimientoUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RecoleccionSeguimientoUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RecoleccionSeguimientoUncheckedUpdateManyWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    origen?: StringFieldUpdateOperationsInput | string
    destino?: StringFieldUpdateOperationsInput | string
    etaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoCarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaCarga?: NullableStringFieldUpdateOperationsInput | string | null
    etaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    llegadaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    ingresoDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    horaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
    salidaDescarga?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ComentarioViajeUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autor?: UsuarioUpdateOneRequiredWithoutComentariosNestedInput
  }

  export type ComentarioViajeUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autorId?: StringFieldUpdateOperationsInput | string
  }

  export type ComentarioViajeUncheckedUpdateManyWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    mensaje?: StringFieldUpdateOperationsInput | string
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    autorId?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
  }

  export type ArchivoViajeUncheckedUpdateManyWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    mime?: StringFieldUpdateOperationsInput | string
    base64?: StringFieldUpdateOperationsInput | string
    categoria?: StringFieldUpdateOperationsInput | string
  }

  export type GastoViajeUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GastoViajeUncheckedUpdateWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GastoViajeUncheckedUpdateManyWithoutViajeInput = {
    id?: StringFieldUpdateOperationsInput | string
    concepto?: StringFieldUpdateOperationsInput | string
    monto?: FloatFieldUpdateOperationsInput | number
    fechaIso?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UsuarioCountOutputTypeDefaultArgs instead
     */
    export type UsuarioCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UsuarioCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VehiculoCountOutputTypeDefaultArgs instead
     */
    export type VehiculoCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VehiculoCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ClienteCountOutputTypeDefaultArgs instead
     */
    export type ClienteCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ClienteCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ViajeCountOutputTypeDefaultArgs instead
     */
    export type ViajeCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ViajeCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UsuarioDefaultArgs instead
     */
    export type UsuarioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UsuarioDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VehiculoDefaultArgs instead
     */
    export type VehiculoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VehiculoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OperadorDefaultArgs instead
     */
    export type OperadorArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OperadorDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ClienteDefaultArgs instead
     */
    export type ClienteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ClienteDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ViajeDefaultArgs instead
     */
    export type ViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ViajeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RecoleccionSeguimientoDefaultArgs instead
     */
    export type RecoleccionSeguimientoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RecoleccionSeguimientoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ComentarioViajeDefaultArgs instead
     */
    export type ComentarioViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ComentarioViajeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArchivoViajeDefaultArgs instead
     */
    export type ArchivoViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArchivoViajeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FacturaDatosDefaultArgs instead
     */
    export type FacturaDatosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FacturaDatosDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CobranzaPagoDefaultArgs instead
     */
    export type CobranzaPagoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CobranzaPagoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use GastoViajeDefaultArgs instead
     */
    export type GastoViajeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = GastoViajeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MantenimientoDefaultArgs instead
     */
    export type MantenimientoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MantenimientoDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}