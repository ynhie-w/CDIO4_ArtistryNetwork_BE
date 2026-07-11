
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
 * Model artwork
 * 
 */
export type artwork = $Result.DefaultSelection<Prisma.$artworkPayload>
/**
 * Model artworkhashtag
 * 
 */
export type artworkhashtag = $Result.DefaultSelection<Prisma.$artworkhashtagPayload>
/**
 * Model category
 * 
 */
export type category = $Result.DefaultSelection<Prisma.$categoryPayload>
/**
 * Model comment
 * 
 */
export type comment = $Result.DefaultSelection<Prisma.$commentPayload>
/**
 * Model follows
 * 
 */
export type follows = $Result.DefaultSelection<Prisma.$followsPayload>
/**
 * Model hashtag
 * 
 */
export type hashtag = $Result.DefaultSelection<Prisma.$hashtagPayload>
/**
 * Model message
 * 
 */
export type message = $Result.DefaultSelection<Prisma.$messagePayload>
/**
 * Model notification
 * 
 */
export type notification = $Result.DefaultSelection<Prisma.$notificationPayload>
/**
 * Model reaction
 * 
 */
export type reaction = $Result.DefaultSelection<Prisma.$reactionPayload>
/**
 * Model reactiontype
 * 
 */
export type reactiontype = $Result.DefaultSelection<Prisma.$reactiontypePayload>
/**
 * Model role
 * 
 */
export type role = $Result.DefaultSelection<Prisma.$rolePayload>
/**
 * Model user
 * 
 */
export type user = $Result.DefaultSelection<Prisma.$userPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Artworks
 * const artworks = await prisma.artwork.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Artworks
   * const artworks = await prisma.artwork.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.artwork`: Exposes CRUD operations for the **artwork** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Artworks
    * const artworks = await prisma.artwork.findMany()
    * ```
    */
  get artwork(): Prisma.artworkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.artworkhashtag`: Exposes CRUD operations for the **artworkhashtag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Artworkhashtags
    * const artworkhashtags = await prisma.artworkhashtag.findMany()
    * ```
    */
  get artworkhashtag(): Prisma.artworkhashtagDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.category`: Exposes CRUD operations for the **category** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Categories
    * const categories = await prisma.category.findMany()
    * ```
    */
  get category(): Prisma.categoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.comment`: Exposes CRUD operations for the **comment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Comments
    * const comments = await prisma.comment.findMany()
    * ```
    */
  get comment(): Prisma.commentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.follows`: Exposes CRUD operations for the **follows** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Follows
    * const follows = await prisma.follows.findMany()
    * ```
    */
  get follows(): Prisma.followsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.hashtag`: Exposes CRUD operations for the **hashtag** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Hashtags
    * const hashtags = await prisma.hashtag.findMany()
    * ```
    */
  get hashtag(): Prisma.hashtagDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.message`: Exposes CRUD operations for the **message** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Messages
    * const messages = await prisma.message.findMany()
    * ```
    */
  get message(): Prisma.messageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.notification`: Exposes CRUD operations for the **notification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Notifications
    * const notifications = await prisma.notification.findMany()
    * ```
    */
  get notification(): Prisma.notificationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.reaction`: Exposes CRUD operations for the **reaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reactions
    * const reactions = await prisma.reaction.findMany()
    * ```
    */
  get reaction(): Prisma.reactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.reactiontype`: Exposes CRUD operations for the **reactiontype** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reactiontypes
    * const reactiontypes = await prisma.reactiontype.findMany()
    * ```
    */
  get reactiontype(): Prisma.reactiontypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role`: Exposes CRUD operations for the **role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.roleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **user** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.userDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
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
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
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
    artwork: 'artwork',
    artworkhashtag: 'artworkhashtag',
    category: 'category',
    comment: 'comment',
    follows: 'follows',
    hashtag: 'hashtag',
    message: 'message',
    notification: 'notification',
    reaction: 'reaction',
    reactiontype: 'reactiontype',
    role: 'role',
    user: 'user'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "artwork" | "artworkhashtag" | "category" | "comment" | "follows" | "hashtag" | "message" | "notification" | "reaction" | "reactiontype" | "role" | "user"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      artwork: {
        payload: Prisma.$artworkPayload<ExtArgs>
        fields: Prisma.artworkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.artworkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.artworkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          findFirst: {
            args: Prisma.artworkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.artworkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          findMany: {
            args: Prisma.artworkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>[]
          }
          create: {
            args: Prisma.artworkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          createMany: {
            args: Prisma.artworkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.artworkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          update: {
            args: Prisma.artworkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          deleteMany: {
            args: Prisma.artworkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.artworkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.artworkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkPayload>
          }
          aggregate: {
            args: Prisma.ArtworkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtwork>
          }
          groupBy: {
            args: Prisma.artworkGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtworkGroupByOutputType>[]
          }
          count: {
            args: Prisma.artworkCountArgs<ExtArgs>
            result: $Utils.Optional<ArtworkCountAggregateOutputType> | number
          }
        }
      }
      artworkhashtag: {
        payload: Prisma.$artworkhashtagPayload<ExtArgs>
        fields: Prisma.artworkhashtagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.artworkhashtagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.artworkhashtagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          findFirst: {
            args: Prisma.artworkhashtagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.artworkhashtagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          findMany: {
            args: Prisma.artworkhashtagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>[]
          }
          create: {
            args: Prisma.artworkhashtagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          createMany: {
            args: Prisma.artworkhashtagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.artworkhashtagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          update: {
            args: Prisma.artworkhashtagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          deleteMany: {
            args: Prisma.artworkhashtagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.artworkhashtagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.artworkhashtagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$artworkhashtagPayload>
          }
          aggregate: {
            args: Prisma.ArtworkhashtagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtworkhashtag>
          }
          groupBy: {
            args: Prisma.artworkhashtagGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtworkhashtagGroupByOutputType>[]
          }
          count: {
            args: Prisma.artworkhashtagCountArgs<ExtArgs>
            result: $Utils.Optional<ArtworkhashtagCountAggregateOutputType> | number
          }
        }
      }
      category: {
        payload: Prisma.$categoryPayload<ExtArgs>
        fields: Prisma.categoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.categoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.categoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          findFirst: {
            args: Prisma.categoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.categoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          findMany: {
            args: Prisma.categoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>[]
          }
          create: {
            args: Prisma.categoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          createMany: {
            args: Prisma.categoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.categoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          update: {
            args: Prisma.categoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          deleteMany: {
            args: Prisma.categoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.categoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.categoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$categoryPayload>
          }
          aggregate: {
            args: Prisma.CategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategory>
          }
          groupBy: {
            args: Prisma.categoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.categoryCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryCountAggregateOutputType> | number
          }
        }
      }
      comment: {
        payload: Prisma.$commentPayload<ExtArgs>
        fields: Prisma.commentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.commentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.commentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          findFirst: {
            args: Prisma.commentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.commentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          findMany: {
            args: Prisma.commentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>[]
          }
          create: {
            args: Prisma.commentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          createMany: {
            args: Prisma.commentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.commentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          update: {
            args: Prisma.commentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          deleteMany: {
            args: Prisma.commentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.commentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.commentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$commentPayload>
          }
          aggregate: {
            args: Prisma.CommentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateComment>
          }
          groupBy: {
            args: Prisma.commentGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommentGroupByOutputType>[]
          }
          count: {
            args: Prisma.commentCountArgs<ExtArgs>
            result: $Utils.Optional<CommentCountAggregateOutputType> | number
          }
        }
      }
      follows: {
        payload: Prisma.$followsPayload<ExtArgs>
        fields: Prisma.followsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.followsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.followsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          findFirst: {
            args: Prisma.followsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.followsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          findMany: {
            args: Prisma.followsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>[]
          }
          create: {
            args: Prisma.followsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          createMany: {
            args: Prisma.followsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.followsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          update: {
            args: Prisma.followsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          deleteMany: {
            args: Prisma.followsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.followsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.followsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$followsPayload>
          }
          aggregate: {
            args: Prisma.FollowsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFollows>
          }
          groupBy: {
            args: Prisma.followsGroupByArgs<ExtArgs>
            result: $Utils.Optional<FollowsGroupByOutputType>[]
          }
          count: {
            args: Prisma.followsCountArgs<ExtArgs>
            result: $Utils.Optional<FollowsCountAggregateOutputType> | number
          }
        }
      }
      hashtag: {
        payload: Prisma.$hashtagPayload<ExtArgs>
        fields: Prisma.hashtagFieldRefs
        operations: {
          findUnique: {
            args: Prisma.hashtagFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.hashtagFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          findFirst: {
            args: Prisma.hashtagFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.hashtagFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          findMany: {
            args: Prisma.hashtagFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>[]
          }
          create: {
            args: Prisma.hashtagCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          createMany: {
            args: Prisma.hashtagCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.hashtagDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          update: {
            args: Prisma.hashtagUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          deleteMany: {
            args: Prisma.hashtagDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.hashtagUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.hashtagUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$hashtagPayload>
          }
          aggregate: {
            args: Prisma.HashtagAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHashtag>
          }
          groupBy: {
            args: Prisma.hashtagGroupByArgs<ExtArgs>
            result: $Utils.Optional<HashtagGroupByOutputType>[]
          }
          count: {
            args: Prisma.hashtagCountArgs<ExtArgs>
            result: $Utils.Optional<HashtagCountAggregateOutputType> | number
          }
        }
      }
      message: {
        payload: Prisma.$messagePayload<ExtArgs>
        fields: Prisma.messageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.messageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.messageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          findFirst: {
            args: Prisma.messageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.messageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          findMany: {
            args: Prisma.messageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>[]
          }
          create: {
            args: Prisma.messageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          createMany: {
            args: Prisma.messageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.messageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          update: {
            args: Prisma.messageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          deleteMany: {
            args: Prisma.messageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.messageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.messageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$messagePayload>
          }
          aggregate: {
            args: Prisma.MessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMessage>
          }
          groupBy: {
            args: Prisma.messageGroupByArgs<ExtArgs>
            result: $Utils.Optional<MessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.messageCountArgs<ExtArgs>
            result: $Utils.Optional<MessageCountAggregateOutputType> | number
          }
        }
      }
      notification: {
        payload: Prisma.$notificationPayload<ExtArgs>
        fields: Prisma.notificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.notificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.notificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          findFirst: {
            args: Prisma.notificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.notificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          findMany: {
            args: Prisma.notificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>[]
          }
          create: {
            args: Prisma.notificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          createMany: {
            args: Prisma.notificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.notificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          update: {
            args: Prisma.notificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          deleteMany: {
            args: Prisma.notificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.notificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.notificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$notificationPayload>
          }
          aggregate: {
            args: Prisma.NotificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNotification>
          }
          groupBy: {
            args: Prisma.notificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<NotificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.notificationCountArgs<ExtArgs>
            result: $Utils.Optional<NotificationCountAggregateOutputType> | number
          }
        }
      }
      reaction: {
        payload: Prisma.$reactionPayload<ExtArgs>
        fields: Prisma.reactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.reactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.reactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          findFirst: {
            args: Prisma.reactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.reactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          findMany: {
            args: Prisma.reactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>[]
          }
          create: {
            args: Prisma.reactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          createMany: {
            args: Prisma.reactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.reactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          update: {
            args: Prisma.reactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          deleteMany: {
            args: Prisma.reactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.reactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.reactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactionPayload>
          }
          aggregate: {
            args: Prisma.ReactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReaction>
          }
          groupBy: {
            args: Prisma.reactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.reactionCountArgs<ExtArgs>
            result: $Utils.Optional<ReactionCountAggregateOutputType> | number
          }
        }
      }
      reactiontype: {
        payload: Prisma.$reactiontypePayload<ExtArgs>
        fields: Prisma.reactiontypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.reactiontypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.reactiontypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          findFirst: {
            args: Prisma.reactiontypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.reactiontypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          findMany: {
            args: Prisma.reactiontypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>[]
          }
          create: {
            args: Prisma.reactiontypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          createMany: {
            args: Prisma.reactiontypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.reactiontypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          update: {
            args: Prisma.reactiontypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          deleteMany: {
            args: Prisma.reactiontypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.reactiontypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.reactiontypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$reactiontypePayload>
          }
          aggregate: {
            args: Prisma.ReactiontypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReactiontype>
          }
          groupBy: {
            args: Prisma.reactiontypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReactiontypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.reactiontypeCountArgs<ExtArgs>
            result: $Utils.Optional<ReactiontypeCountAggregateOutputType> | number
          }
        }
      }
      role: {
        payload: Prisma.$rolePayload<ExtArgs>
        fields: Prisma.roleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.roleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.roleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          findFirst: {
            args: Prisma.roleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.roleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          findMany: {
            args: Prisma.roleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>[]
          }
          create: {
            args: Prisma.roleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          createMany: {
            args: Prisma.roleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.roleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          update: {
            args: Prisma.roleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          deleteMany: {
            args: Prisma.roleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.roleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.roleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.roleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.roleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      user: {
        payload: Prisma.$userPayload<ExtArgs>
        fields: Prisma.userFieldRefs
        operations: {
          findUnique: {
            args: Prisma.userFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.userFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          findFirst: {
            args: Prisma.userFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.userFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          findMany: {
            args: Prisma.userFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>[]
          }
          create: {
            args: Prisma.userCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          createMany: {
            args: Prisma.userCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.userDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          update: {
            args: Prisma.userUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          deleteMany: {
            args: Prisma.userDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.userUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.userUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.userGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.userCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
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
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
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
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    artwork?: artworkOmit
    artworkhashtag?: artworkhashtagOmit
    category?: categoryOmit
    comment?: commentOmit
    follows?: followsOmit
    hashtag?: hashtagOmit
    message?: messageOmit
    notification?: notificationOmit
    reaction?: reactionOmit
    reactiontype?: reactiontypeOmit
    role?: roleOmit
    user?: userOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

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
    | 'updateManyAndReturn'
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
   * Count Type ArtworkCountOutputType
   */

  export type ArtworkCountOutputType = {
    artworkhashtag: number
    comment: number
    reaction: number
  }

  export type ArtworkCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworkhashtag?: boolean | ArtworkCountOutputTypeCountArtworkhashtagArgs
    comment?: boolean | ArtworkCountOutputTypeCountCommentArgs
    reaction?: boolean | ArtworkCountOutputTypeCountReactionArgs
  }

  // Custom InputTypes
  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtworkCountOutputType
     */
    select?: ArtworkCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeCountArtworkhashtagArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkhashtagWhereInput
  }

  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeCountCommentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentWhereInput
  }

  /**
   * ArtworkCountOutputType without action
   */
  export type ArtworkCountOutputTypeCountReactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reactionWhereInput
  }


  /**
   * Count Type CategoryCountOutputType
   */

  export type CategoryCountOutputType = {
    artwork: number
  }

  export type CategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | CategoryCountOutputTypeCountArtworkArgs
  }

  // Custom InputTypes
  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryCountOutputType
     */
    select?: CategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountArtworkArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkWhereInput
  }


  /**
   * Count Type HashtagCountOutputType
   */

  export type HashtagCountOutputType = {
    artworkhashtag: number
  }

  export type HashtagCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworkhashtag?: boolean | HashtagCountOutputTypeCountArtworkhashtagArgs
  }

  // Custom InputTypes
  /**
   * HashtagCountOutputType without action
   */
  export type HashtagCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HashtagCountOutputType
     */
    select?: HashtagCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HashtagCountOutputType without action
   */
  export type HashtagCountOutputTypeCountArtworkhashtagArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkhashtagWhereInput
  }


  /**
   * Count Type ReactiontypeCountOutputType
   */

  export type ReactiontypeCountOutputType = {
    reaction: number
  }

  export type ReactiontypeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reaction?: boolean | ReactiontypeCountOutputTypeCountReactionArgs
  }

  // Custom InputTypes
  /**
   * ReactiontypeCountOutputType without action
   */
  export type ReactiontypeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReactiontypeCountOutputType
     */
    select?: ReactiontypeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ReactiontypeCountOutputType without action
   */
  export type ReactiontypeCountOutputTypeCountReactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reactionWhereInput
  }


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    user: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | RoleCountOutputTypeCountUserArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: userWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    artwork: number
    comment: number
    follows_follows_followerIdTouser: number
    follows_follows_followingIdTouser: number
    message_message_receiverIdTouser: number
    message_message_senderIdTouser: number
    notification_notification_receiverIdTouser: number
    notification_notification_senderIdTouser: number
    reaction: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | UserCountOutputTypeCountArtworkArgs
    comment?: boolean | UserCountOutputTypeCountCommentArgs
    follows_follows_followerIdTouser?: boolean | UserCountOutputTypeCountFollows_follows_followerIdTouserArgs
    follows_follows_followingIdTouser?: boolean | UserCountOutputTypeCountFollows_follows_followingIdTouserArgs
    message_message_receiverIdTouser?: boolean | UserCountOutputTypeCountMessage_message_receiverIdTouserArgs
    message_message_senderIdTouser?: boolean | UserCountOutputTypeCountMessage_message_senderIdTouserArgs
    notification_notification_receiverIdTouser?: boolean | UserCountOutputTypeCountNotification_notification_receiverIdTouserArgs
    notification_notification_senderIdTouser?: boolean | UserCountOutputTypeCountNotification_notification_senderIdTouserArgs
    reaction?: boolean | UserCountOutputTypeCountReactionArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountArtworkArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCommentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFollows_follows_followerIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: followsWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountFollows_follows_followingIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: followsWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMessage_message_receiverIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: messageWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMessage_message_senderIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: messageWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountNotification_notification_receiverIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountNotification_notification_senderIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountReactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reactionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model artwork
   */

  export type AggregateArtwork = {
    _count: ArtworkCountAggregateOutputType | null
    _avg: ArtworkAvgAggregateOutputType | null
    _sum: ArtworkSumAggregateOutputType | null
    _min: ArtworkMinAggregateOutputType | null
    _max: ArtworkMaxAggregateOutputType | null
  }

  export type ArtworkAvgAggregateOutputType = {
    id: number | null
    price: number | null
    authorId: number | null
    categoryId: number | null
    views: number | null
  }

  export type ArtworkSumAggregateOutputType = {
    id: number | null
    price: number | null
    authorId: number | null
    categoryId: number | null
    views: number | null
  }

  export type ArtworkMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    price: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    dimensions: string | null
    imageUrls: string | null
    authorId: number | null
    categoryId: number | null
    views: number | null
  }

  export type ArtworkMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    price: number | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
    dimensions: string | null
    imageUrls: string | null
    authorId: number | null
    categoryId: number | null
    views: number | null
  }

  export type ArtworkCountAggregateOutputType = {
    id: number
    title: number
    description: number
    price: number
    status: number
    createdAt: number
    updatedAt: number
    dimensions: number
    imageUrls: number
    authorId: number
    categoryId: number
    views: number
    _all: number
  }


  export type ArtworkAvgAggregateInputType = {
    id?: true
    price?: true
    authorId?: true
    categoryId?: true
    views?: true
  }

  export type ArtworkSumAggregateInputType = {
    id?: true
    price?: true
    authorId?: true
    categoryId?: true
    views?: true
  }

  export type ArtworkMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    dimensions?: true
    imageUrls?: true
    authorId?: true
    categoryId?: true
    views?: true
  }

  export type ArtworkMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    dimensions?: true
    imageUrls?: true
    authorId?: true
    categoryId?: true
    views?: true
  }

  export type ArtworkCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    price?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    dimensions?: true
    imageUrls?: true
    authorId?: true
    categoryId?: true
    views?: true
    _all?: true
  }

  export type ArtworkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which artwork to aggregate.
     */
    where?: artworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworks to fetch.
     */
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: artworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned artworks
    **/
    _count?: true | ArtworkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArtworkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArtworkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtworkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtworkMaxAggregateInputType
  }

  export type GetArtworkAggregateType<T extends ArtworkAggregateArgs> = {
        [P in keyof T & keyof AggregateArtwork]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtwork[P]>
      : GetScalarType<T[P], AggregateArtwork[P]>
  }




  export type artworkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkWhereInput
    orderBy?: artworkOrderByWithAggregationInput | artworkOrderByWithAggregationInput[]
    by: ArtworkScalarFieldEnum[] | ArtworkScalarFieldEnum
    having?: artworkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtworkCountAggregateInputType | true
    _avg?: ArtworkAvgAggregateInputType
    _sum?: ArtworkSumAggregateInputType
    _min?: ArtworkMinAggregateInputType
    _max?: ArtworkMaxAggregateInputType
  }

  export type ArtworkGroupByOutputType = {
    id: number
    title: string
    description: string | null
    price: number | null
    status: string
    createdAt: Date
    updatedAt: Date
    dimensions: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views: number
    _count: ArtworkCountAggregateOutputType | null
    _avg: ArtworkAvgAggregateOutputType | null
    _sum: ArtworkSumAggregateOutputType | null
    _min: ArtworkMinAggregateOutputType | null
    _max: ArtworkMaxAggregateOutputType | null
  }

  type GetArtworkGroupByPayload<T extends artworkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtworkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtworkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtworkGroupByOutputType[P]>
            : GetScalarType<T[P], ArtworkGroupByOutputType[P]>
        }
      >
    >


  export type artworkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    price?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    dimensions?: boolean
    imageUrls?: boolean
    authorId?: boolean
    categoryId?: boolean
    views?: boolean
    user?: boolean | userDefaultArgs<ExtArgs>
    category?: boolean | categoryDefaultArgs<ExtArgs>
    artworkhashtag?: boolean | artwork$artworkhashtagArgs<ExtArgs>
    comment?: boolean | artwork$commentArgs<ExtArgs>
    reaction?: boolean | artwork$reactionArgs<ExtArgs>
    _count?: boolean | ArtworkCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artwork"]>



  export type artworkSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    price?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    dimensions?: boolean
    imageUrls?: boolean
    authorId?: boolean
    categoryId?: boolean
    views?: boolean
  }

  export type artworkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "price" | "status" | "createdAt" | "updatedAt" | "dimensions" | "imageUrls" | "authorId" | "categoryId" | "views", ExtArgs["result"]["artwork"]>
  export type artworkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | userDefaultArgs<ExtArgs>
    category?: boolean | categoryDefaultArgs<ExtArgs>
    artworkhashtag?: boolean | artwork$artworkhashtagArgs<ExtArgs>
    comment?: boolean | artwork$commentArgs<ExtArgs>
    reaction?: boolean | artwork$reactionArgs<ExtArgs>
    _count?: boolean | ArtworkCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $artworkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "artwork"
    objects: {
      user: Prisma.$userPayload<ExtArgs>
      category: Prisma.$categoryPayload<ExtArgs>
      artworkhashtag: Prisma.$artworkhashtagPayload<ExtArgs>[]
      comment: Prisma.$commentPayload<ExtArgs>[]
      reaction: Prisma.$reactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      price: number | null
      status: string
      createdAt: Date
      updatedAt: Date
      dimensions: string | null
      imageUrls: string
      authorId: number
      categoryId: number
      views: number
    }, ExtArgs["result"]["artwork"]>
    composites: {}
  }

  type artworkGetPayload<S extends boolean | null | undefined | artworkDefaultArgs> = $Result.GetResult<Prisma.$artworkPayload, S>

  type artworkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<artworkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArtworkCountAggregateInputType | true
    }

  export interface artworkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['artwork'], meta: { name: 'artwork' } }
    /**
     * Find zero or one Artwork that matches the filter.
     * @param {artworkFindUniqueArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends artworkFindUniqueArgs>(args: SelectSubset<T, artworkFindUniqueArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Artwork that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {artworkFindUniqueOrThrowArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends artworkFindUniqueOrThrowArgs>(args: SelectSubset<T, artworkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artwork that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkFindFirstArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends artworkFindFirstArgs>(args?: SelectSubset<T, artworkFindFirstArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artwork that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkFindFirstOrThrowArgs} args - Arguments to find a Artwork
     * @example
     * // Get one Artwork
     * const artwork = await prisma.artwork.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends artworkFindFirstOrThrowArgs>(args?: SelectSubset<T, artworkFindFirstOrThrowArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Artworks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Artworks
     * const artworks = await prisma.artwork.findMany()
     * 
     * // Get first 10 Artworks
     * const artworks = await prisma.artwork.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artworkWithIdOnly = await prisma.artwork.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends artworkFindManyArgs>(args?: SelectSubset<T, artworkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Artwork.
     * @param {artworkCreateArgs} args - Arguments to create a Artwork.
     * @example
     * // Create one Artwork
     * const Artwork = await prisma.artwork.create({
     *   data: {
     *     // ... data to create a Artwork
     *   }
     * })
     * 
     */
    create<T extends artworkCreateArgs>(args: SelectSubset<T, artworkCreateArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Artworks.
     * @param {artworkCreateManyArgs} args - Arguments to create many Artworks.
     * @example
     * // Create many Artworks
     * const artwork = await prisma.artwork.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends artworkCreateManyArgs>(args?: SelectSubset<T, artworkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Artwork.
     * @param {artworkDeleteArgs} args - Arguments to delete one Artwork.
     * @example
     * // Delete one Artwork
     * const Artwork = await prisma.artwork.delete({
     *   where: {
     *     // ... filter to delete one Artwork
     *   }
     * })
     * 
     */
    delete<T extends artworkDeleteArgs>(args: SelectSubset<T, artworkDeleteArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Artwork.
     * @param {artworkUpdateArgs} args - Arguments to update one Artwork.
     * @example
     * // Update one Artwork
     * const artwork = await prisma.artwork.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends artworkUpdateArgs>(args: SelectSubset<T, artworkUpdateArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Artworks.
     * @param {artworkDeleteManyArgs} args - Arguments to filter Artworks to delete.
     * @example
     * // Delete a few Artworks
     * const { count } = await prisma.artwork.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends artworkDeleteManyArgs>(args?: SelectSubset<T, artworkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Artworks
     * const artwork = await prisma.artwork.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends artworkUpdateManyArgs>(args: SelectSubset<T, artworkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Artwork.
     * @param {artworkUpsertArgs} args - Arguments to update or create a Artwork.
     * @example
     * // Update or create a Artwork
     * const artwork = await prisma.artwork.upsert({
     *   create: {
     *     // ... data to create a Artwork
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Artwork we want to update
     *   }
     * })
     */
    upsert<T extends artworkUpsertArgs>(args: SelectSubset<T, artworkUpsertArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Artworks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkCountArgs} args - Arguments to filter Artworks to count.
     * @example
     * // Count the number of Artworks
     * const count = await prisma.artwork.count({
     *   where: {
     *     // ... the filter for the Artworks we want to count
     *   }
     * })
    **/
    count<T extends artworkCountArgs>(
      args?: Subset<T, artworkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtworkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Artwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArtworkAggregateArgs>(args: Subset<T, ArtworkAggregateArgs>): Prisma.PrismaPromise<GetArtworkAggregateType<T>>

    /**
     * Group by Artwork.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkGroupByArgs} args - Group by arguments.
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
      T extends artworkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: artworkGroupByArgs['orderBy'] }
        : { orderBy?: artworkGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, artworkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtworkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the artwork model
   */
  readonly fields: artworkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for artwork.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__artworkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    category<T extends categoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, categoryDefaultArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    artworkhashtag<T extends artwork$artworkhashtagArgs<ExtArgs> = {}>(args?: Subset<T, artwork$artworkhashtagArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    comment<T extends artwork$commentArgs<ExtArgs> = {}>(args?: Subset<T, artwork$commentArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reaction<T extends artwork$reactionArgs<ExtArgs> = {}>(args?: Subset<T, artwork$reactionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the artwork model
   */
  interface artworkFieldRefs {
    readonly id: FieldRef<"artwork", 'Int'>
    readonly title: FieldRef<"artwork", 'String'>
    readonly description: FieldRef<"artwork", 'String'>
    readonly price: FieldRef<"artwork", 'Float'>
    readonly status: FieldRef<"artwork", 'String'>
    readonly createdAt: FieldRef<"artwork", 'DateTime'>
    readonly updatedAt: FieldRef<"artwork", 'DateTime'>
    readonly dimensions: FieldRef<"artwork", 'String'>
    readonly imageUrls: FieldRef<"artwork", 'String'>
    readonly authorId: FieldRef<"artwork", 'Int'>
    readonly categoryId: FieldRef<"artwork", 'Int'>
    readonly views: FieldRef<"artwork", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * artwork findUnique
   */
  export type artworkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter, which artwork to fetch.
     */
    where: artworkWhereUniqueInput
  }

  /**
   * artwork findUniqueOrThrow
   */
  export type artworkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter, which artwork to fetch.
     */
    where: artworkWhereUniqueInput
  }

  /**
   * artwork findFirst
   */
  export type artworkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter, which artwork to fetch.
     */
    where?: artworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworks to fetch.
     */
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for artworks.
     */
    cursor?: artworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of artworks.
     */
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * artwork findFirstOrThrow
   */
  export type artworkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter, which artwork to fetch.
     */
    where?: artworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworks to fetch.
     */
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for artworks.
     */
    cursor?: artworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of artworks.
     */
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * artwork findMany
   */
  export type artworkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter, which artworks to fetch.
     */
    where?: artworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworks to fetch.
     */
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing artworks.
     */
    cursor?: artworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworks.
     */
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * artwork create
   */
  export type artworkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * The data needed to create a artwork.
     */
    data: XOR<artworkCreateInput, artworkUncheckedCreateInput>
  }

  /**
   * artwork createMany
   */
  export type artworkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many artworks.
     */
    data: artworkCreateManyInput | artworkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * artwork update
   */
  export type artworkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * The data needed to update a artwork.
     */
    data: XOR<artworkUpdateInput, artworkUncheckedUpdateInput>
    /**
     * Choose, which artwork to update.
     */
    where: artworkWhereUniqueInput
  }

  /**
   * artwork updateMany
   */
  export type artworkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update artworks.
     */
    data: XOR<artworkUpdateManyMutationInput, artworkUncheckedUpdateManyInput>
    /**
     * Filter which artworks to update
     */
    where?: artworkWhereInput
    /**
     * Limit how many artworks to update.
     */
    limit?: number
  }

  /**
   * artwork upsert
   */
  export type artworkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * The filter to search for the artwork to update in case it exists.
     */
    where: artworkWhereUniqueInput
    /**
     * In case the artwork found by the `where` argument doesn't exist, create a new artwork with this data.
     */
    create: XOR<artworkCreateInput, artworkUncheckedCreateInput>
    /**
     * In case the artwork was found with the provided `where` argument, update it with this data.
     */
    update: XOR<artworkUpdateInput, artworkUncheckedUpdateInput>
  }

  /**
   * artwork delete
   */
  export type artworkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    /**
     * Filter which artwork to delete.
     */
    where: artworkWhereUniqueInput
  }

  /**
   * artwork deleteMany
   */
  export type artworkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which artworks to delete
     */
    where?: artworkWhereInput
    /**
     * Limit how many artworks to delete.
     */
    limit?: number
  }

  /**
   * artwork.artworkhashtag
   */
  export type artwork$artworkhashtagArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    where?: artworkhashtagWhereInput
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    cursor?: artworkhashtagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkhashtagScalarFieldEnum | ArtworkhashtagScalarFieldEnum[]
  }

  /**
   * artwork.comment
   */
  export type artwork$commentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    where?: commentWhereInput
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    cursor?: commentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * artwork.reaction
   */
  export type artwork$reactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    where?: reactionWhereInput
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    cursor?: reactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * artwork without action
   */
  export type artworkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
  }


  /**
   * Model artworkhashtag
   */

  export type AggregateArtworkhashtag = {
    _count: ArtworkhashtagCountAggregateOutputType | null
    _avg: ArtworkhashtagAvgAggregateOutputType | null
    _sum: ArtworkhashtagSumAggregateOutputType | null
    _min: ArtworkhashtagMinAggregateOutputType | null
    _max: ArtworkhashtagMaxAggregateOutputType | null
  }

  export type ArtworkhashtagAvgAggregateOutputType = {
    artworkId: number | null
    hashtagId: number | null
  }

  export type ArtworkhashtagSumAggregateOutputType = {
    artworkId: number | null
    hashtagId: number | null
  }

  export type ArtworkhashtagMinAggregateOutputType = {
    artworkId: number | null
    hashtagId: number | null
  }

  export type ArtworkhashtagMaxAggregateOutputType = {
    artworkId: number | null
    hashtagId: number | null
  }

  export type ArtworkhashtagCountAggregateOutputType = {
    artworkId: number
    hashtagId: number
    _all: number
  }


  export type ArtworkhashtagAvgAggregateInputType = {
    artworkId?: true
    hashtagId?: true
  }

  export type ArtworkhashtagSumAggregateInputType = {
    artworkId?: true
    hashtagId?: true
  }

  export type ArtworkhashtagMinAggregateInputType = {
    artworkId?: true
    hashtagId?: true
  }

  export type ArtworkhashtagMaxAggregateInputType = {
    artworkId?: true
    hashtagId?: true
  }

  export type ArtworkhashtagCountAggregateInputType = {
    artworkId?: true
    hashtagId?: true
    _all?: true
  }

  export type ArtworkhashtagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which artworkhashtag to aggregate.
     */
    where?: artworkhashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworkhashtags to fetch.
     */
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: artworkhashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworkhashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworkhashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned artworkhashtags
    **/
    _count?: true | ArtworkhashtagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArtworkhashtagAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArtworkhashtagSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtworkhashtagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtworkhashtagMaxAggregateInputType
  }

  export type GetArtworkhashtagAggregateType<T extends ArtworkhashtagAggregateArgs> = {
        [P in keyof T & keyof AggregateArtworkhashtag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtworkhashtag[P]>
      : GetScalarType<T[P], AggregateArtworkhashtag[P]>
  }




  export type artworkhashtagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: artworkhashtagWhereInput
    orderBy?: artworkhashtagOrderByWithAggregationInput | artworkhashtagOrderByWithAggregationInput[]
    by: ArtworkhashtagScalarFieldEnum[] | ArtworkhashtagScalarFieldEnum
    having?: artworkhashtagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtworkhashtagCountAggregateInputType | true
    _avg?: ArtworkhashtagAvgAggregateInputType
    _sum?: ArtworkhashtagSumAggregateInputType
    _min?: ArtworkhashtagMinAggregateInputType
    _max?: ArtworkhashtagMaxAggregateInputType
  }

  export type ArtworkhashtagGroupByOutputType = {
    artworkId: number
    hashtagId: number
    _count: ArtworkhashtagCountAggregateOutputType | null
    _avg: ArtworkhashtagAvgAggregateOutputType | null
    _sum: ArtworkhashtagSumAggregateOutputType | null
    _min: ArtworkhashtagMinAggregateOutputType | null
    _max: ArtworkhashtagMaxAggregateOutputType | null
  }

  type GetArtworkhashtagGroupByPayload<T extends artworkhashtagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtworkhashtagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtworkhashtagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtworkhashtagGroupByOutputType[P]>
            : GetScalarType<T[P], ArtworkhashtagGroupByOutputType[P]>
        }
      >
    >


  export type artworkhashtagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    artworkId?: boolean
    hashtagId?: boolean
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    hashtag?: boolean | hashtagDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artworkhashtag"]>



  export type artworkhashtagSelectScalar = {
    artworkId?: boolean
    hashtagId?: boolean
  }

  export type artworkhashtagOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"artworkId" | "hashtagId", ExtArgs["result"]["artworkhashtag"]>
  export type artworkhashtagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    hashtag?: boolean | hashtagDefaultArgs<ExtArgs>
  }

  export type $artworkhashtagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "artworkhashtag"
    objects: {
      artwork: Prisma.$artworkPayload<ExtArgs>
      hashtag: Prisma.$hashtagPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      artworkId: number
      hashtagId: number
    }, ExtArgs["result"]["artworkhashtag"]>
    composites: {}
  }

  type artworkhashtagGetPayload<S extends boolean | null | undefined | artworkhashtagDefaultArgs> = $Result.GetResult<Prisma.$artworkhashtagPayload, S>

  type artworkhashtagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<artworkhashtagFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArtworkhashtagCountAggregateInputType | true
    }

  export interface artworkhashtagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['artworkhashtag'], meta: { name: 'artworkhashtag' } }
    /**
     * Find zero or one Artworkhashtag that matches the filter.
     * @param {artworkhashtagFindUniqueArgs} args - Arguments to find a Artworkhashtag
     * @example
     * // Get one Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends artworkhashtagFindUniqueArgs>(args: SelectSubset<T, artworkhashtagFindUniqueArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Artworkhashtag that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {artworkhashtagFindUniqueOrThrowArgs} args - Arguments to find a Artworkhashtag
     * @example
     * // Get one Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends artworkhashtagFindUniqueOrThrowArgs>(args: SelectSubset<T, artworkhashtagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artworkhashtag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagFindFirstArgs} args - Arguments to find a Artworkhashtag
     * @example
     * // Get one Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends artworkhashtagFindFirstArgs>(args?: SelectSubset<T, artworkhashtagFindFirstArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Artworkhashtag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagFindFirstOrThrowArgs} args - Arguments to find a Artworkhashtag
     * @example
     * // Get one Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends artworkhashtagFindFirstOrThrowArgs>(args?: SelectSubset<T, artworkhashtagFindFirstOrThrowArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Artworkhashtags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Artworkhashtags
     * const artworkhashtags = await prisma.artworkhashtag.findMany()
     * 
     * // Get first 10 Artworkhashtags
     * const artworkhashtags = await prisma.artworkhashtag.findMany({ take: 10 })
     * 
     * // Only select the `artworkId`
     * const artworkhashtagWithArtworkIdOnly = await prisma.artworkhashtag.findMany({ select: { artworkId: true } })
     * 
     */
    findMany<T extends artworkhashtagFindManyArgs>(args?: SelectSubset<T, artworkhashtagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Artworkhashtag.
     * @param {artworkhashtagCreateArgs} args - Arguments to create a Artworkhashtag.
     * @example
     * // Create one Artworkhashtag
     * const Artworkhashtag = await prisma.artworkhashtag.create({
     *   data: {
     *     // ... data to create a Artworkhashtag
     *   }
     * })
     * 
     */
    create<T extends artworkhashtagCreateArgs>(args: SelectSubset<T, artworkhashtagCreateArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Artworkhashtags.
     * @param {artworkhashtagCreateManyArgs} args - Arguments to create many Artworkhashtags.
     * @example
     * // Create many Artworkhashtags
     * const artworkhashtag = await prisma.artworkhashtag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends artworkhashtagCreateManyArgs>(args?: SelectSubset<T, artworkhashtagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Artworkhashtag.
     * @param {artworkhashtagDeleteArgs} args - Arguments to delete one Artworkhashtag.
     * @example
     * // Delete one Artworkhashtag
     * const Artworkhashtag = await prisma.artworkhashtag.delete({
     *   where: {
     *     // ... filter to delete one Artworkhashtag
     *   }
     * })
     * 
     */
    delete<T extends artworkhashtagDeleteArgs>(args: SelectSubset<T, artworkhashtagDeleteArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Artworkhashtag.
     * @param {artworkhashtagUpdateArgs} args - Arguments to update one Artworkhashtag.
     * @example
     * // Update one Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends artworkhashtagUpdateArgs>(args: SelectSubset<T, artworkhashtagUpdateArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Artworkhashtags.
     * @param {artworkhashtagDeleteManyArgs} args - Arguments to filter Artworkhashtags to delete.
     * @example
     * // Delete a few Artworkhashtags
     * const { count } = await prisma.artworkhashtag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends artworkhashtagDeleteManyArgs>(args?: SelectSubset<T, artworkhashtagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artworkhashtags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Artworkhashtags
     * const artworkhashtag = await prisma.artworkhashtag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends artworkhashtagUpdateManyArgs>(args: SelectSubset<T, artworkhashtagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Artworkhashtag.
     * @param {artworkhashtagUpsertArgs} args - Arguments to update or create a Artworkhashtag.
     * @example
     * // Update or create a Artworkhashtag
     * const artworkhashtag = await prisma.artworkhashtag.upsert({
     *   create: {
     *     // ... data to create a Artworkhashtag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Artworkhashtag we want to update
     *   }
     * })
     */
    upsert<T extends artworkhashtagUpsertArgs>(args: SelectSubset<T, artworkhashtagUpsertArgs<ExtArgs>>): Prisma__artworkhashtagClient<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Artworkhashtags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagCountArgs} args - Arguments to filter Artworkhashtags to count.
     * @example
     * // Count the number of Artworkhashtags
     * const count = await prisma.artworkhashtag.count({
     *   where: {
     *     // ... the filter for the Artworkhashtags we want to count
     *   }
     * })
    **/
    count<T extends artworkhashtagCountArgs>(
      args?: Subset<T, artworkhashtagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtworkhashtagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Artworkhashtag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtworkhashtagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArtworkhashtagAggregateArgs>(args: Subset<T, ArtworkhashtagAggregateArgs>): Prisma.PrismaPromise<GetArtworkhashtagAggregateType<T>>

    /**
     * Group by Artworkhashtag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {artworkhashtagGroupByArgs} args - Group by arguments.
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
      T extends artworkhashtagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: artworkhashtagGroupByArgs['orderBy'] }
        : { orderBy?: artworkhashtagGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, artworkhashtagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtworkhashtagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the artworkhashtag model
   */
  readonly fields: artworkhashtagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for artworkhashtag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__artworkhashtagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artwork<T extends artworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, artworkDefaultArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    hashtag<T extends hashtagDefaultArgs<ExtArgs> = {}>(args?: Subset<T, hashtagDefaultArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the artworkhashtag model
   */
  interface artworkhashtagFieldRefs {
    readonly artworkId: FieldRef<"artworkhashtag", 'Int'>
    readonly hashtagId: FieldRef<"artworkhashtag", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * artworkhashtag findUnique
   */
  export type artworkhashtagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter, which artworkhashtag to fetch.
     */
    where: artworkhashtagWhereUniqueInput
  }

  /**
   * artworkhashtag findUniqueOrThrow
   */
  export type artworkhashtagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter, which artworkhashtag to fetch.
     */
    where: artworkhashtagWhereUniqueInput
  }

  /**
   * artworkhashtag findFirst
   */
  export type artworkhashtagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter, which artworkhashtag to fetch.
     */
    where?: artworkhashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworkhashtags to fetch.
     */
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for artworkhashtags.
     */
    cursor?: artworkhashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworkhashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworkhashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of artworkhashtags.
     */
    distinct?: ArtworkhashtagScalarFieldEnum | ArtworkhashtagScalarFieldEnum[]
  }

  /**
   * artworkhashtag findFirstOrThrow
   */
  export type artworkhashtagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter, which artworkhashtag to fetch.
     */
    where?: artworkhashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworkhashtags to fetch.
     */
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for artworkhashtags.
     */
    cursor?: artworkhashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworkhashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworkhashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of artworkhashtags.
     */
    distinct?: ArtworkhashtagScalarFieldEnum | ArtworkhashtagScalarFieldEnum[]
  }

  /**
   * artworkhashtag findMany
   */
  export type artworkhashtagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter, which artworkhashtags to fetch.
     */
    where?: artworkhashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of artworkhashtags to fetch.
     */
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing artworkhashtags.
     */
    cursor?: artworkhashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` artworkhashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` artworkhashtags.
     */
    skip?: number
    distinct?: ArtworkhashtagScalarFieldEnum | ArtworkhashtagScalarFieldEnum[]
  }

  /**
   * artworkhashtag create
   */
  export type artworkhashtagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * The data needed to create a artworkhashtag.
     */
    data: XOR<artworkhashtagCreateInput, artworkhashtagUncheckedCreateInput>
  }

  /**
   * artworkhashtag createMany
   */
  export type artworkhashtagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many artworkhashtags.
     */
    data: artworkhashtagCreateManyInput | artworkhashtagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * artworkhashtag update
   */
  export type artworkhashtagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * The data needed to update a artworkhashtag.
     */
    data: XOR<artworkhashtagUpdateInput, artworkhashtagUncheckedUpdateInput>
    /**
     * Choose, which artworkhashtag to update.
     */
    where: artworkhashtagWhereUniqueInput
  }

  /**
   * artworkhashtag updateMany
   */
  export type artworkhashtagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update artworkhashtags.
     */
    data: XOR<artworkhashtagUpdateManyMutationInput, artworkhashtagUncheckedUpdateManyInput>
    /**
     * Filter which artworkhashtags to update
     */
    where?: artworkhashtagWhereInput
    /**
     * Limit how many artworkhashtags to update.
     */
    limit?: number
  }

  /**
   * artworkhashtag upsert
   */
  export type artworkhashtagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * The filter to search for the artworkhashtag to update in case it exists.
     */
    where: artworkhashtagWhereUniqueInput
    /**
     * In case the artworkhashtag found by the `where` argument doesn't exist, create a new artworkhashtag with this data.
     */
    create: XOR<artworkhashtagCreateInput, artworkhashtagUncheckedCreateInput>
    /**
     * In case the artworkhashtag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<artworkhashtagUpdateInput, artworkhashtagUncheckedUpdateInput>
  }

  /**
   * artworkhashtag delete
   */
  export type artworkhashtagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    /**
     * Filter which artworkhashtag to delete.
     */
    where: artworkhashtagWhereUniqueInput
  }

  /**
   * artworkhashtag deleteMany
   */
  export type artworkhashtagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which artworkhashtags to delete
     */
    where?: artworkhashtagWhereInput
    /**
     * Limit how many artworkhashtags to delete.
     */
    limit?: number
  }

  /**
   * artworkhashtag without action
   */
  export type artworkhashtagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
  }


  /**
   * Model category
   */

  export type AggregateCategory = {
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  export type CategoryAvgAggregateOutputType = {
    id: number | null
  }

  export type CategorySumAggregateOutputType = {
    id: number | null
  }

  export type CategoryMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type CategoryMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type CategoryCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type CategoryAvgAggregateInputType = {
    id?: true
  }

  export type CategorySumAggregateInputType = {
    id?: true
  }

  export type CategoryMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type CategoryMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type CategoryCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type CategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which category to aggregate.
     */
    where?: categoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of categories to fetch.
     */
    orderBy?: categoryOrderByWithRelationInput | categoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: categoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned categories
    **/
    _count?: true | CategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryMaxAggregateInputType
  }

  export type GetCategoryAggregateType<T extends CategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategory[P]>
      : GetScalarType<T[P], AggregateCategory[P]>
  }




  export type categoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: categoryWhereInput
    orderBy?: categoryOrderByWithAggregationInput | categoryOrderByWithAggregationInput[]
    by: CategoryScalarFieldEnum[] | CategoryScalarFieldEnum
    having?: categoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryCountAggregateInputType | true
    _avg?: CategoryAvgAggregateInputType
    _sum?: CategorySumAggregateInputType
    _min?: CategoryMinAggregateInputType
    _max?: CategoryMaxAggregateInputType
  }

  export type CategoryGroupByOutputType = {
    id: number
    name: string
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  type GetCategoryGroupByPayload<T extends categoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryGroupByOutputType[P]>
        }
      >
    >


  export type categorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    artwork?: boolean | category$artworkArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["category"]>



  export type categorySelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type categoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["category"]>
  export type categoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | category$artworkArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $categoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "category"
    objects: {
      artwork: Prisma.$artworkPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["category"]>
    composites: {}
  }

  type categoryGetPayload<S extends boolean | null | undefined | categoryDefaultArgs> = $Result.GetResult<Prisma.$categoryPayload, S>

  type categoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<categoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CategoryCountAggregateInputType | true
    }

  export interface categoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['category'], meta: { name: 'category' } }
    /**
     * Find zero or one Category that matches the filter.
     * @param {categoryFindUniqueArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends categoryFindUniqueArgs>(args: SelectSubset<T, categoryFindUniqueArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Category that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {categoryFindUniqueOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends categoryFindUniqueOrThrowArgs>(args: SelectSubset<T, categoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryFindFirstArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends categoryFindFirstArgs>(args?: SelectSubset<T, categoryFindFirstArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryFindFirstOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends categoryFindFirstOrThrowArgs>(args?: SelectSubset<T, categoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Categories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Categories
     * const categories = await prisma.category.findMany()
     * 
     * // Get first 10 Categories
     * const categories = await prisma.category.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categoryWithIdOnly = await prisma.category.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends categoryFindManyArgs>(args?: SelectSubset<T, categoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Category.
     * @param {categoryCreateArgs} args - Arguments to create a Category.
     * @example
     * // Create one Category
     * const Category = await prisma.category.create({
     *   data: {
     *     // ... data to create a Category
     *   }
     * })
     * 
     */
    create<T extends categoryCreateArgs>(args: SelectSubset<T, categoryCreateArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Categories.
     * @param {categoryCreateManyArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends categoryCreateManyArgs>(args?: SelectSubset<T, categoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Category.
     * @param {categoryDeleteArgs} args - Arguments to delete one Category.
     * @example
     * // Delete one Category
     * const Category = await prisma.category.delete({
     *   where: {
     *     // ... filter to delete one Category
     *   }
     * })
     * 
     */
    delete<T extends categoryDeleteArgs>(args: SelectSubset<T, categoryDeleteArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Category.
     * @param {categoryUpdateArgs} args - Arguments to update one Category.
     * @example
     * // Update one Category
     * const category = await prisma.category.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends categoryUpdateArgs>(args: SelectSubset<T, categoryUpdateArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Categories.
     * @param {categoryDeleteManyArgs} args - Arguments to filter Categories to delete.
     * @example
     * // Delete a few Categories
     * const { count } = await prisma.category.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends categoryDeleteManyArgs>(args?: SelectSubset<T, categoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends categoryUpdateManyArgs>(args: SelectSubset<T, categoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Category.
     * @param {categoryUpsertArgs} args - Arguments to update or create a Category.
     * @example
     * // Update or create a Category
     * const category = await prisma.category.upsert({
     *   create: {
     *     // ... data to create a Category
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Category we want to update
     *   }
     * })
     */
    upsert<T extends categoryUpsertArgs>(args: SelectSubset<T, categoryUpsertArgs<ExtArgs>>): Prisma__categoryClient<$Result.GetResult<Prisma.$categoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryCountArgs} args - Arguments to filter Categories to count.
     * @example
     * // Count the number of Categories
     * const count = await prisma.category.count({
     *   where: {
     *     // ... the filter for the Categories we want to count
     *   }
     * })
    **/
    count<T extends categoryCountArgs>(
      args?: Subset<T, categoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CategoryAggregateArgs>(args: Subset<T, CategoryAggregateArgs>): Prisma.PrismaPromise<GetCategoryAggregateType<T>>

    /**
     * Group by Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {categoryGroupByArgs} args - Group by arguments.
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
      T extends categoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: categoryGroupByArgs['orderBy'] }
        : { orderBy?: categoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, categoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the category model
   */
  readonly fields: categoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for category.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__categoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artwork<T extends category$artworkArgs<ExtArgs> = {}>(args?: Subset<T, category$artworkArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the category model
   */
  interface categoryFieldRefs {
    readonly id: FieldRef<"category", 'Int'>
    readonly name: FieldRef<"category", 'String'>
  }
    

  // Custom InputTypes
  /**
   * category findUnique
   */
  export type categoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter, which category to fetch.
     */
    where: categoryWhereUniqueInput
  }

  /**
   * category findUniqueOrThrow
   */
  export type categoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter, which category to fetch.
     */
    where: categoryWhereUniqueInput
  }

  /**
   * category findFirst
   */
  export type categoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter, which category to fetch.
     */
    where?: categoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of categories to fetch.
     */
    orderBy?: categoryOrderByWithRelationInput | categoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for categories.
     */
    cursor?: categoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * category findFirstOrThrow
   */
  export type categoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter, which category to fetch.
     */
    where?: categoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of categories to fetch.
     */
    orderBy?: categoryOrderByWithRelationInput | categoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for categories.
     */
    cursor?: categoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * category findMany
   */
  export type categoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter, which categories to fetch.
     */
    where?: categoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of categories to fetch.
     */
    orderBy?: categoryOrderByWithRelationInput | categoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing categories.
     */
    cursor?: categoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` categories.
     */
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * category create
   */
  export type categoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * The data needed to create a category.
     */
    data: XOR<categoryCreateInput, categoryUncheckedCreateInput>
  }

  /**
   * category createMany
   */
  export type categoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many categories.
     */
    data: categoryCreateManyInput | categoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * category update
   */
  export type categoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * The data needed to update a category.
     */
    data: XOR<categoryUpdateInput, categoryUncheckedUpdateInput>
    /**
     * Choose, which category to update.
     */
    where: categoryWhereUniqueInput
  }

  /**
   * category updateMany
   */
  export type categoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update categories.
     */
    data: XOR<categoryUpdateManyMutationInput, categoryUncheckedUpdateManyInput>
    /**
     * Filter which categories to update
     */
    where?: categoryWhereInput
    /**
     * Limit how many categories to update.
     */
    limit?: number
  }

  /**
   * category upsert
   */
  export type categoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * The filter to search for the category to update in case it exists.
     */
    where: categoryWhereUniqueInput
    /**
     * In case the category found by the `where` argument doesn't exist, create a new category with this data.
     */
    create: XOR<categoryCreateInput, categoryUncheckedCreateInput>
    /**
     * In case the category was found with the provided `where` argument, update it with this data.
     */
    update: XOR<categoryUpdateInput, categoryUncheckedUpdateInput>
  }

  /**
   * category delete
   */
  export type categoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
    /**
     * Filter which category to delete.
     */
    where: categoryWhereUniqueInput
  }

  /**
   * category deleteMany
   */
  export type categoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which categories to delete
     */
    where?: categoryWhereInput
    /**
     * Limit how many categories to delete.
     */
    limit?: number
  }

  /**
   * category.artwork
   */
  export type category$artworkArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    where?: artworkWhereInput
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    cursor?: artworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * category without action
   */
  export type categoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the category
     */
    select?: categorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the category
     */
    omit?: categoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: categoryInclude<ExtArgs> | null
  }


  /**
   * Model comment
   */

  export type AggregateComment = {
    _count: CommentCountAggregateOutputType | null
    _avg: CommentAvgAggregateOutputType | null
    _sum: CommentSumAggregateOutputType | null
    _min: CommentMinAggregateOutputType | null
    _max: CommentMaxAggregateOutputType | null
  }

  export type CommentAvgAggregateOutputType = {
    id: number | null
    parentId: number | null
    authorId: number | null
    artworkId: number | null
  }

  export type CommentSumAggregateOutputType = {
    id: number | null
    parentId: number | null
    authorId: number | null
    artworkId: number | null
  }

  export type CommentMinAggregateOutputType = {
    id: number | null
    content: string | null
    image_user: string | null
    parentId: number | null
    authorId: number | null
    artworkId: number | null
    createdAt: Date | null
    name_user: string | null
    isDeleted: boolean | null
  }

  export type CommentMaxAggregateOutputType = {
    id: number | null
    content: string | null
    image_user: string | null
    parentId: number | null
    authorId: number | null
    artworkId: number | null
    createdAt: Date | null
    name_user: string | null
    isDeleted: boolean | null
  }

  export type CommentCountAggregateOutputType = {
    id: number
    content: number
    image_user: number
    parentId: number
    authorId: number
    artworkId: number
    createdAt: number
    name_user: number
    isDeleted: number
    _all: number
  }


  export type CommentAvgAggregateInputType = {
    id?: true
    parentId?: true
    authorId?: true
    artworkId?: true
  }

  export type CommentSumAggregateInputType = {
    id?: true
    parentId?: true
    authorId?: true
    artworkId?: true
  }

  export type CommentMinAggregateInputType = {
    id?: true
    content?: true
    image_user?: true
    parentId?: true
    authorId?: true
    artworkId?: true
    createdAt?: true
    name_user?: true
    isDeleted?: true
  }

  export type CommentMaxAggregateInputType = {
    id?: true
    content?: true
    image_user?: true
    parentId?: true
    authorId?: true
    artworkId?: true
    createdAt?: true
    name_user?: true
    isDeleted?: true
  }

  export type CommentCountAggregateInputType = {
    id?: true
    content?: true
    image_user?: true
    parentId?: true
    authorId?: true
    artworkId?: true
    createdAt?: true
    name_user?: true
    isDeleted?: true
    _all?: true
  }

  export type CommentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which comment to aggregate.
     */
    where?: commentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: commentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned comments
    **/
    _count?: true | CommentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CommentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CommentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommentMaxAggregateInputType
  }

  export type GetCommentAggregateType<T extends CommentAggregateArgs> = {
        [P in keyof T & keyof AggregateComment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateComment[P]>
      : GetScalarType<T[P], AggregateComment[P]>
  }




  export type commentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: commentWhereInput
    orderBy?: commentOrderByWithAggregationInput | commentOrderByWithAggregationInput[]
    by: CommentScalarFieldEnum[] | CommentScalarFieldEnum
    having?: commentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommentCountAggregateInputType | true
    _avg?: CommentAvgAggregateInputType
    _sum?: CommentSumAggregateInputType
    _min?: CommentMinAggregateInputType
    _max?: CommentMaxAggregateInputType
  }

  export type CommentGroupByOutputType = {
    id: number
    content: string
    image_user: string
    parentId: number
    authorId: number
    artworkId: number
    createdAt: Date
    name_user: string
    isDeleted: boolean
    _count: CommentCountAggregateOutputType | null
    _avg: CommentAvgAggregateOutputType | null
    _sum: CommentSumAggregateOutputType | null
    _min: CommentMinAggregateOutputType | null
    _max: CommentMaxAggregateOutputType | null
  }

  type GetCommentGroupByPayload<T extends commentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommentGroupByOutputType[P]>
            : GetScalarType<T[P], CommentGroupByOutputType[P]>
        }
      >
    >


  export type commentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    image_user?: boolean
    parentId?: boolean
    authorId?: boolean
    artworkId?: boolean
    createdAt?: boolean
    name_user?: boolean
    isDeleted?: boolean
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    user?: boolean | userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["comment"]>



  export type commentSelectScalar = {
    id?: boolean
    content?: boolean
    image_user?: boolean
    parentId?: boolean
    authorId?: boolean
    artworkId?: boolean
    createdAt?: boolean
    name_user?: boolean
    isDeleted?: boolean
  }

  export type commentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "content" | "image_user" | "parentId" | "authorId" | "artworkId" | "createdAt" | "name_user" | "isDeleted", ExtArgs["result"]["comment"]>
  export type commentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    user?: boolean | userDefaultArgs<ExtArgs>
  }

  export type $commentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "comment"
    objects: {
      artwork: Prisma.$artworkPayload<ExtArgs>
      user: Prisma.$userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      content: string
      image_user: string
      parentId: number
      authorId: number
      artworkId: number
      createdAt: Date
      name_user: string
      isDeleted: boolean
    }, ExtArgs["result"]["comment"]>
    composites: {}
  }

  type commentGetPayload<S extends boolean | null | undefined | commentDefaultArgs> = $Result.GetResult<Prisma.$commentPayload, S>

  type commentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<commentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CommentCountAggregateInputType | true
    }

  export interface commentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['comment'], meta: { name: 'comment' } }
    /**
     * Find zero or one Comment that matches the filter.
     * @param {commentFindUniqueArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends commentFindUniqueArgs>(args: SelectSubset<T, commentFindUniqueArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Comment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {commentFindUniqueOrThrowArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends commentFindUniqueOrThrowArgs>(args: SelectSubset<T, commentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentFindFirstArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends commentFindFirstArgs>(args?: SelectSubset<T, commentFindFirstArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Comment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentFindFirstOrThrowArgs} args - Arguments to find a Comment
     * @example
     * // Get one Comment
     * const comment = await prisma.comment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends commentFindFirstOrThrowArgs>(args?: SelectSubset<T, commentFindFirstOrThrowArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Comments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Comments
     * const comments = await prisma.comment.findMany()
     * 
     * // Get first 10 Comments
     * const comments = await prisma.comment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const commentWithIdOnly = await prisma.comment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends commentFindManyArgs>(args?: SelectSubset<T, commentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Comment.
     * @param {commentCreateArgs} args - Arguments to create a Comment.
     * @example
     * // Create one Comment
     * const Comment = await prisma.comment.create({
     *   data: {
     *     // ... data to create a Comment
     *   }
     * })
     * 
     */
    create<T extends commentCreateArgs>(args: SelectSubset<T, commentCreateArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Comments.
     * @param {commentCreateManyArgs} args - Arguments to create many Comments.
     * @example
     * // Create many Comments
     * const comment = await prisma.comment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends commentCreateManyArgs>(args?: SelectSubset<T, commentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Comment.
     * @param {commentDeleteArgs} args - Arguments to delete one Comment.
     * @example
     * // Delete one Comment
     * const Comment = await prisma.comment.delete({
     *   where: {
     *     // ... filter to delete one Comment
     *   }
     * })
     * 
     */
    delete<T extends commentDeleteArgs>(args: SelectSubset<T, commentDeleteArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Comment.
     * @param {commentUpdateArgs} args - Arguments to update one Comment.
     * @example
     * // Update one Comment
     * const comment = await prisma.comment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends commentUpdateArgs>(args: SelectSubset<T, commentUpdateArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Comments.
     * @param {commentDeleteManyArgs} args - Arguments to filter Comments to delete.
     * @example
     * // Delete a few Comments
     * const { count } = await prisma.comment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends commentDeleteManyArgs>(args?: SelectSubset<T, commentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Comments
     * const comment = await prisma.comment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends commentUpdateManyArgs>(args: SelectSubset<T, commentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Comment.
     * @param {commentUpsertArgs} args - Arguments to update or create a Comment.
     * @example
     * // Update or create a Comment
     * const comment = await prisma.comment.upsert({
     *   create: {
     *     // ... data to create a Comment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Comment we want to update
     *   }
     * })
     */
    upsert<T extends commentUpsertArgs>(args: SelectSubset<T, commentUpsertArgs<ExtArgs>>): Prisma__commentClient<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Comments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentCountArgs} args - Arguments to filter Comments to count.
     * @example
     * // Count the number of Comments
     * const count = await prisma.comment.count({
     *   where: {
     *     // ... the filter for the Comments we want to count
     *   }
     * })
    **/
    count<T extends commentCountArgs>(
      args?: Subset<T, commentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Comment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CommentAggregateArgs>(args: Subset<T, CommentAggregateArgs>): Prisma.PrismaPromise<GetCommentAggregateType<T>>

    /**
     * Group by Comment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {commentGroupByArgs} args - Group by arguments.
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
      T extends commentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: commentGroupByArgs['orderBy'] }
        : { orderBy?: commentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, commentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the comment model
   */
  readonly fields: commentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for comment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__commentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artwork<T extends artworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, artworkDefaultArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the comment model
   */
  interface commentFieldRefs {
    readonly id: FieldRef<"comment", 'Int'>
    readonly content: FieldRef<"comment", 'String'>
    readonly image_user: FieldRef<"comment", 'String'>
    readonly parentId: FieldRef<"comment", 'Int'>
    readonly authorId: FieldRef<"comment", 'Int'>
    readonly artworkId: FieldRef<"comment", 'Int'>
    readonly createdAt: FieldRef<"comment", 'DateTime'>
    readonly name_user: FieldRef<"comment", 'String'>
    readonly isDeleted: FieldRef<"comment", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * comment findUnique
   */
  export type commentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter, which comment to fetch.
     */
    where: commentWhereUniqueInput
  }

  /**
   * comment findUniqueOrThrow
   */
  export type commentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter, which comment to fetch.
     */
    where: commentWhereUniqueInput
  }

  /**
   * comment findFirst
   */
  export type commentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter, which comment to fetch.
     */
    where?: commentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for comments.
     */
    cursor?: commentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of comments.
     */
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * comment findFirstOrThrow
   */
  export type commentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter, which comment to fetch.
     */
    where?: commentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for comments.
     */
    cursor?: commentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of comments.
     */
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * comment findMany
   */
  export type commentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter, which comments to fetch.
     */
    where?: commentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of comments to fetch.
     */
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing comments.
     */
    cursor?: commentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` comments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` comments.
     */
    skip?: number
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * comment create
   */
  export type commentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * The data needed to create a comment.
     */
    data: XOR<commentCreateInput, commentUncheckedCreateInput>
  }

  /**
   * comment createMany
   */
  export type commentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many comments.
     */
    data: commentCreateManyInput | commentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * comment update
   */
  export type commentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * The data needed to update a comment.
     */
    data: XOR<commentUpdateInput, commentUncheckedUpdateInput>
    /**
     * Choose, which comment to update.
     */
    where: commentWhereUniqueInput
  }

  /**
   * comment updateMany
   */
  export type commentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update comments.
     */
    data: XOR<commentUpdateManyMutationInput, commentUncheckedUpdateManyInput>
    /**
     * Filter which comments to update
     */
    where?: commentWhereInput
    /**
     * Limit how many comments to update.
     */
    limit?: number
  }

  /**
   * comment upsert
   */
  export type commentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * The filter to search for the comment to update in case it exists.
     */
    where: commentWhereUniqueInput
    /**
     * In case the comment found by the `where` argument doesn't exist, create a new comment with this data.
     */
    create: XOR<commentCreateInput, commentUncheckedCreateInput>
    /**
     * In case the comment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<commentUpdateInput, commentUncheckedUpdateInput>
  }

  /**
   * comment delete
   */
  export type commentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    /**
     * Filter which comment to delete.
     */
    where: commentWhereUniqueInput
  }

  /**
   * comment deleteMany
   */
  export type commentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which comments to delete
     */
    where?: commentWhereInput
    /**
     * Limit how many comments to delete.
     */
    limit?: number
  }

  /**
   * comment without action
   */
  export type commentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
  }


  /**
   * Model follows
   */

  export type AggregateFollows = {
    _count: FollowsCountAggregateOutputType | null
    _avg: FollowsAvgAggregateOutputType | null
    _sum: FollowsSumAggregateOutputType | null
    _min: FollowsMinAggregateOutputType | null
    _max: FollowsMaxAggregateOutputType | null
  }

  export type FollowsAvgAggregateOutputType = {
    followerId: number | null
    followingId: number | null
  }

  export type FollowsSumAggregateOutputType = {
    followerId: number | null
    followingId: number | null
  }

  export type FollowsMinAggregateOutputType = {
    followerId: number | null
    followingId: number | null
  }

  export type FollowsMaxAggregateOutputType = {
    followerId: number | null
    followingId: number | null
  }

  export type FollowsCountAggregateOutputType = {
    followerId: number
    followingId: number
    _all: number
  }


  export type FollowsAvgAggregateInputType = {
    followerId?: true
    followingId?: true
  }

  export type FollowsSumAggregateInputType = {
    followerId?: true
    followingId?: true
  }

  export type FollowsMinAggregateInputType = {
    followerId?: true
    followingId?: true
  }

  export type FollowsMaxAggregateInputType = {
    followerId?: true
    followingId?: true
  }

  export type FollowsCountAggregateInputType = {
    followerId?: true
    followingId?: true
    _all?: true
  }

  export type FollowsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which follows to aggregate.
     */
    where?: followsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of follows to fetch.
     */
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: followsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` follows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` follows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned follows
    **/
    _count?: true | FollowsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FollowsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FollowsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FollowsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FollowsMaxAggregateInputType
  }

  export type GetFollowsAggregateType<T extends FollowsAggregateArgs> = {
        [P in keyof T & keyof AggregateFollows]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFollows[P]>
      : GetScalarType<T[P], AggregateFollows[P]>
  }




  export type followsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: followsWhereInput
    orderBy?: followsOrderByWithAggregationInput | followsOrderByWithAggregationInput[]
    by: FollowsScalarFieldEnum[] | FollowsScalarFieldEnum
    having?: followsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FollowsCountAggregateInputType | true
    _avg?: FollowsAvgAggregateInputType
    _sum?: FollowsSumAggregateInputType
    _min?: FollowsMinAggregateInputType
    _max?: FollowsMaxAggregateInputType
  }

  export type FollowsGroupByOutputType = {
    followerId: number
    followingId: number
    _count: FollowsCountAggregateOutputType | null
    _avg: FollowsAvgAggregateOutputType | null
    _sum: FollowsSumAggregateOutputType | null
    _min: FollowsMinAggregateOutputType | null
    _max: FollowsMaxAggregateOutputType | null
  }

  type GetFollowsGroupByPayload<T extends followsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FollowsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FollowsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FollowsGroupByOutputType[P]>
            : GetScalarType<T[P], FollowsGroupByOutputType[P]>
        }
      >
    >


  export type followsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    followerId?: boolean
    followingId?: boolean
    user_follows_followerIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_follows_followingIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["follows"]>



  export type followsSelectScalar = {
    followerId?: boolean
    followingId?: boolean
  }

  export type followsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"followerId" | "followingId", ExtArgs["result"]["follows"]>
  export type followsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user_follows_followerIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_follows_followingIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }

  export type $followsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "follows"
    objects: {
      user_follows_followerIdTouser: Prisma.$userPayload<ExtArgs>
      user_follows_followingIdTouser: Prisma.$userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      followerId: number
      followingId: number
    }, ExtArgs["result"]["follows"]>
    composites: {}
  }

  type followsGetPayload<S extends boolean | null | undefined | followsDefaultArgs> = $Result.GetResult<Prisma.$followsPayload, S>

  type followsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<followsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FollowsCountAggregateInputType | true
    }

  export interface followsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['follows'], meta: { name: 'follows' } }
    /**
     * Find zero or one Follows that matches the filter.
     * @param {followsFindUniqueArgs} args - Arguments to find a Follows
     * @example
     * // Get one Follows
     * const follows = await prisma.follows.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends followsFindUniqueArgs>(args: SelectSubset<T, followsFindUniqueArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Follows that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {followsFindUniqueOrThrowArgs} args - Arguments to find a Follows
     * @example
     * // Get one Follows
     * const follows = await prisma.follows.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends followsFindUniqueOrThrowArgs>(args: SelectSubset<T, followsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Follows that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsFindFirstArgs} args - Arguments to find a Follows
     * @example
     * // Get one Follows
     * const follows = await prisma.follows.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends followsFindFirstArgs>(args?: SelectSubset<T, followsFindFirstArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Follows that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsFindFirstOrThrowArgs} args - Arguments to find a Follows
     * @example
     * // Get one Follows
     * const follows = await prisma.follows.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends followsFindFirstOrThrowArgs>(args?: SelectSubset<T, followsFindFirstOrThrowArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Follows that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Follows
     * const follows = await prisma.follows.findMany()
     * 
     * // Get first 10 Follows
     * const follows = await prisma.follows.findMany({ take: 10 })
     * 
     * // Only select the `followerId`
     * const followsWithFollowerIdOnly = await prisma.follows.findMany({ select: { followerId: true } })
     * 
     */
    findMany<T extends followsFindManyArgs>(args?: SelectSubset<T, followsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Follows.
     * @param {followsCreateArgs} args - Arguments to create a Follows.
     * @example
     * // Create one Follows
     * const Follows = await prisma.follows.create({
     *   data: {
     *     // ... data to create a Follows
     *   }
     * })
     * 
     */
    create<T extends followsCreateArgs>(args: SelectSubset<T, followsCreateArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Follows.
     * @param {followsCreateManyArgs} args - Arguments to create many Follows.
     * @example
     * // Create many Follows
     * const follows = await prisma.follows.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends followsCreateManyArgs>(args?: SelectSubset<T, followsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Follows.
     * @param {followsDeleteArgs} args - Arguments to delete one Follows.
     * @example
     * // Delete one Follows
     * const Follows = await prisma.follows.delete({
     *   where: {
     *     // ... filter to delete one Follows
     *   }
     * })
     * 
     */
    delete<T extends followsDeleteArgs>(args: SelectSubset<T, followsDeleteArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Follows.
     * @param {followsUpdateArgs} args - Arguments to update one Follows.
     * @example
     * // Update one Follows
     * const follows = await prisma.follows.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends followsUpdateArgs>(args: SelectSubset<T, followsUpdateArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Follows.
     * @param {followsDeleteManyArgs} args - Arguments to filter Follows to delete.
     * @example
     * // Delete a few Follows
     * const { count } = await prisma.follows.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends followsDeleteManyArgs>(args?: SelectSubset<T, followsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Follows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Follows
     * const follows = await prisma.follows.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends followsUpdateManyArgs>(args: SelectSubset<T, followsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Follows.
     * @param {followsUpsertArgs} args - Arguments to update or create a Follows.
     * @example
     * // Update or create a Follows
     * const follows = await prisma.follows.upsert({
     *   create: {
     *     // ... data to create a Follows
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Follows we want to update
     *   }
     * })
     */
    upsert<T extends followsUpsertArgs>(args: SelectSubset<T, followsUpsertArgs<ExtArgs>>): Prisma__followsClient<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Follows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsCountArgs} args - Arguments to filter Follows to count.
     * @example
     * // Count the number of Follows
     * const count = await prisma.follows.count({
     *   where: {
     *     // ... the filter for the Follows we want to count
     *   }
     * })
    **/
    count<T extends followsCountArgs>(
      args?: Subset<T, followsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FollowsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Follows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FollowsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FollowsAggregateArgs>(args: Subset<T, FollowsAggregateArgs>): Prisma.PrismaPromise<GetFollowsAggregateType<T>>

    /**
     * Group by Follows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {followsGroupByArgs} args - Group by arguments.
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
      T extends followsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: followsGroupByArgs['orderBy'] }
        : { orderBy?: followsGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, followsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFollowsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the follows model
   */
  readonly fields: followsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for follows.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__followsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user_follows_followerIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user_follows_followingIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the follows model
   */
  interface followsFieldRefs {
    readonly followerId: FieldRef<"follows", 'Int'>
    readonly followingId: FieldRef<"follows", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * follows findUnique
   */
  export type followsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter, which follows to fetch.
     */
    where: followsWhereUniqueInput
  }

  /**
   * follows findUniqueOrThrow
   */
  export type followsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter, which follows to fetch.
     */
    where: followsWhereUniqueInput
  }

  /**
   * follows findFirst
   */
  export type followsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter, which follows to fetch.
     */
    where?: followsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of follows to fetch.
     */
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for follows.
     */
    cursor?: followsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` follows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` follows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of follows.
     */
    distinct?: FollowsScalarFieldEnum | FollowsScalarFieldEnum[]
  }

  /**
   * follows findFirstOrThrow
   */
  export type followsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter, which follows to fetch.
     */
    where?: followsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of follows to fetch.
     */
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for follows.
     */
    cursor?: followsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` follows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` follows.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of follows.
     */
    distinct?: FollowsScalarFieldEnum | FollowsScalarFieldEnum[]
  }

  /**
   * follows findMany
   */
  export type followsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter, which follows to fetch.
     */
    where?: followsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of follows to fetch.
     */
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing follows.
     */
    cursor?: followsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` follows from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` follows.
     */
    skip?: number
    distinct?: FollowsScalarFieldEnum | FollowsScalarFieldEnum[]
  }

  /**
   * follows create
   */
  export type followsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * The data needed to create a follows.
     */
    data: XOR<followsCreateInput, followsUncheckedCreateInput>
  }

  /**
   * follows createMany
   */
  export type followsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many follows.
     */
    data: followsCreateManyInput | followsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * follows update
   */
  export type followsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * The data needed to update a follows.
     */
    data: XOR<followsUpdateInput, followsUncheckedUpdateInput>
    /**
     * Choose, which follows to update.
     */
    where: followsWhereUniqueInput
  }

  /**
   * follows updateMany
   */
  export type followsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update follows.
     */
    data: XOR<followsUpdateManyMutationInput, followsUncheckedUpdateManyInput>
    /**
     * Filter which follows to update
     */
    where?: followsWhereInput
    /**
     * Limit how many follows to update.
     */
    limit?: number
  }

  /**
   * follows upsert
   */
  export type followsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * The filter to search for the follows to update in case it exists.
     */
    where: followsWhereUniqueInput
    /**
     * In case the follows found by the `where` argument doesn't exist, create a new follows with this data.
     */
    create: XOR<followsCreateInput, followsUncheckedCreateInput>
    /**
     * In case the follows was found with the provided `where` argument, update it with this data.
     */
    update: XOR<followsUpdateInput, followsUncheckedUpdateInput>
  }

  /**
   * follows delete
   */
  export type followsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    /**
     * Filter which follows to delete.
     */
    where: followsWhereUniqueInput
  }

  /**
   * follows deleteMany
   */
  export type followsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which follows to delete
     */
    where?: followsWhereInput
    /**
     * Limit how many follows to delete.
     */
    limit?: number
  }

  /**
   * follows without action
   */
  export type followsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
  }


  /**
   * Model hashtag
   */

  export type AggregateHashtag = {
    _count: HashtagCountAggregateOutputType | null
    _avg: HashtagAvgAggregateOutputType | null
    _sum: HashtagSumAggregateOutputType | null
    _min: HashtagMinAggregateOutputType | null
    _max: HashtagMaxAggregateOutputType | null
  }

  export type HashtagAvgAggregateOutputType = {
    id: number | null
  }

  export type HashtagSumAggregateOutputType = {
    id: number | null
  }

  export type HashtagMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type HashtagMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type HashtagCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type HashtagAvgAggregateInputType = {
    id?: true
  }

  export type HashtagSumAggregateInputType = {
    id?: true
  }

  export type HashtagMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type HashtagMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type HashtagCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type HashtagAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which hashtag to aggregate.
     */
    where?: hashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of hashtags to fetch.
     */
    orderBy?: hashtagOrderByWithRelationInput | hashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: hashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` hashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` hashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned hashtags
    **/
    _count?: true | HashtagCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HashtagAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HashtagSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HashtagMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HashtagMaxAggregateInputType
  }

  export type GetHashtagAggregateType<T extends HashtagAggregateArgs> = {
        [P in keyof T & keyof AggregateHashtag]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHashtag[P]>
      : GetScalarType<T[P], AggregateHashtag[P]>
  }




  export type hashtagGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: hashtagWhereInput
    orderBy?: hashtagOrderByWithAggregationInput | hashtagOrderByWithAggregationInput[]
    by: HashtagScalarFieldEnum[] | HashtagScalarFieldEnum
    having?: hashtagScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HashtagCountAggregateInputType | true
    _avg?: HashtagAvgAggregateInputType
    _sum?: HashtagSumAggregateInputType
    _min?: HashtagMinAggregateInputType
    _max?: HashtagMaxAggregateInputType
  }

  export type HashtagGroupByOutputType = {
    id: number
    name: string
    _count: HashtagCountAggregateOutputType | null
    _avg: HashtagAvgAggregateOutputType | null
    _sum: HashtagSumAggregateOutputType | null
    _min: HashtagMinAggregateOutputType | null
    _max: HashtagMaxAggregateOutputType | null
  }

  type GetHashtagGroupByPayload<T extends hashtagGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HashtagGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HashtagGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HashtagGroupByOutputType[P]>
            : GetScalarType<T[P], HashtagGroupByOutputType[P]>
        }
      >
    >


  export type hashtagSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    artworkhashtag?: boolean | hashtag$artworkhashtagArgs<ExtArgs>
    _count?: boolean | HashtagCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["hashtag"]>



  export type hashtagSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type hashtagOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["hashtag"]>
  export type hashtagInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artworkhashtag?: boolean | hashtag$artworkhashtagArgs<ExtArgs>
    _count?: boolean | HashtagCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $hashtagPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "hashtag"
    objects: {
      artworkhashtag: Prisma.$artworkhashtagPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["hashtag"]>
    composites: {}
  }

  type hashtagGetPayload<S extends boolean | null | undefined | hashtagDefaultArgs> = $Result.GetResult<Prisma.$hashtagPayload, S>

  type hashtagCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<hashtagFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HashtagCountAggregateInputType | true
    }

  export interface hashtagDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['hashtag'], meta: { name: 'hashtag' } }
    /**
     * Find zero or one Hashtag that matches the filter.
     * @param {hashtagFindUniqueArgs} args - Arguments to find a Hashtag
     * @example
     * // Get one Hashtag
     * const hashtag = await prisma.hashtag.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends hashtagFindUniqueArgs>(args: SelectSubset<T, hashtagFindUniqueArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Hashtag that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {hashtagFindUniqueOrThrowArgs} args - Arguments to find a Hashtag
     * @example
     * // Get one Hashtag
     * const hashtag = await prisma.hashtag.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends hashtagFindUniqueOrThrowArgs>(args: SelectSubset<T, hashtagFindUniqueOrThrowArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Hashtag that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagFindFirstArgs} args - Arguments to find a Hashtag
     * @example
     * // Get one Hashtag
     * const hashtag = await prisma.hashtag.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends hashtagFindFirstArgs>(args?: SelectSubset<T, hashtagFindFirstArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Hashtag that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagFindFirstOrThrowArgs} args - Arguments to find a Hashtag
     * @example
     * // Get one Hashtag
     * const hashtag = await prisma.hashtag.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends hashtagFindFirstOrThrowArgs>(args?: SelectSubset<T, hashtagFindFirstOrThrowArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Hashtags that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Hashtags
     * const hashtags = await prisma.hashtag.findMany()
     * 
     * // Get first 10 Hashtags
     * const hashtags = await prisma.hashtag.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const hashtagWithIdOnly = await prisma.hashtag.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends hashtagFindManyArgs>(args?: SelectSubset<T, hashtagFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Hashtag.
     * @param {hashtagCreateArgs} args - Arguments to create a Hashtag.
     * @example
     * // Create one Hashtag
     * const Hashtag = await prisma.hashtag.create({
     *   data: {
     *     // ... data to create a Hashtag
     *   }
     * })
     * 
     */
    create<T extends hashtagCreateArgs>(args: SelectSubset<T, hashtagCreateArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Hashtags.
     * @param {hashtagCreateManyArgs} args - Arguments to create many Hashtags.
     * @example
     * // Create many Hashtags
     * const hashtag = await prisma.hashtag.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends hashtagCreateManyArgs>(args?: SelectSubset<T, hashtagCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Hashtag.
     * @param {hashtagDeleteArgs} args - Arguments to delete one Hashtag.
     * @example
     * // Delete one Hashtag
     * const Hashtag = await prisma.hashtag.delete({
     *   where: {
     *     // ... filter to delete one Hashtag
     *   }
     * })
     * 
     */
    delete<T extends hashtagDeleteArgs>(args: SelectSubset<T, hashtagDeleteArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Hashtag.
     * @param {hashtagUpdateArgs} args - Arguments to update one Hashtag.
     * @example
     * // Update one Hashtag
     * const hashtag = await prisma.hashtag.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends hashtagUpdateArgs>(args: SelectSubset<T, hashtagUpdateArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Hashtags.
     * @param {hashtagDeleteManyArgs} args - Arguments to filter Hashtags to delete.
     * @example
     * // Delete a few Hashtags
     * const { count } = await prisma.hashtag.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends hashtagDeleteManyArgs>(args?: SelectSubset<T, hashtagDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Hashtags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Hashtags
     * const hashtag = await prisma.hashtag.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends hashtagUpdateManyArgs>(args: SelectSubset<T, hashtagUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Hashtag.
     * @param {hashtagUpsertArgs} args - Arguments to update or create a Hashtag.
     * @example
     * // Update or create a Hashtag
     * const hashtag = await prisma.hashtag.upsert({
     *   create: {
     *     // ... data to create a Hashtag
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Hashtag we want to update
     *   }
     * })
     */
    upsert<T extends hashtagUpsertArgs>(args: SelectSubset<T, hashtagUpsertArgs<ExtArgs>>): Prisma__hashtagClient<$Result.GetResult<Prisma.$hashtagPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Hashtags.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagCountArgs} args - Arguments to filter Hashtags to count.
     * @example
     * // Count the number of Hashtags
     * const count = await prisma.hashtag.count({
     *   where: {
     *     // ... the filter for the Hashtags we want to count
     *   }
     * })
    **/
    count<T extends hashtagCountArgs>(
      args?: Subset<T, hashtagCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HashtagCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Hashtag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HashtagAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HashtagAggregateArgs>(args: Subset<T, HashtagAggregateArgs>): Prisma.PrismaPromise<GetHashtagAggregateType<T>>

    /**
     * Group by Hashtag.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {hashtagGroupByArgs} args - Group by arguments.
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
      T extends hashtagGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: hashtagGroupByArgs['orderBy'] }
        : { orderBy?: hashtagGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, hashtagGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHashtagGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the hashtag model
   */
  readonly fields: hashtagFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for hashtag.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__hashtagClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artworkhashtag<T extends hashtag$artworkhashtagArgs<ExtArgs> = {}>(args?: Subset<T, hashtag$artworkhashtagArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkhashtagPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the hashtag model
   */
  interface hashtagFieldRefs {
    readonly id: FieldRef<"hashtag", 'Int'>
    readonly name: FieldRef<"hashtag", 'String'>
  }
    

  // Custom InputTypes
  /**
   * hashtag findUnique
   */
  export type hashtagFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter, which hashtag to fetch.
     */
    where: hashtagWhereUniqueInput
  }

  /**
   * hashtag findUniqueOrThrow
   */
  export type hashtagFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter, which hashtag to fetch.
     */
    where: hashtagWhereUniqueInput
  }

  /**
   * hashtag findFirst
   */
  export type hashtagFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter, which hashtag to fetch.
     */
    where?: hashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of hashtags to fetch.
     */
    orderBy?: hashtagOrderByWithRelationInput | hashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for hashtags.
     */
    cursor?: hashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` hashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` hashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of hashtags.
     */
    distinct?: HashtagScalarFieldEnum | HashtagScalarFieldEnum[]
  }

  /**
   * hashtag findFirstOrThrow
   */
  export type hashtagFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter, which hashtag to fetch.
     */
    where?: hashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of hashtags to fetch.
     */
    orderBy?: hashtagOrderByWithRelationInput | hashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for hashtags.
     */
    cursor?: hashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` hashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` hashtags.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of hashtags.
     */
    distinct?: HashtagScalarFieldEnum | HashtagScalarFieldEnum[]
  }

  /**
   * hashtag findMany
   */
  export type hashtagFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter, which hashtags to fetch.
     */
    where?: hashtagWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of hashtags to fetch.
     */
    orderBy?: hashtagOrderByWithRelationInput | hashtagOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing hashtags.
     */
    cursor?: hashtagWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` hashtags from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` hashtags.
     */
    skip?: number
    distinct?: HashtagScalarFieldEnum | HashtagScalarFieldEnum[]
  }

  /**
   * hashtag create
   */
  export type hashtagCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * The data needed to create a hashtag.
     */
    data: XOR<hashtagCreateInput, hashtagUncheckedCreateInput>
  }

  /**
   * hashtag createMany
   */
  export type hashtagCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many hashtags.
     */
    data: hashtagCreateManyInput | hashtagCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * hashtag update
   */
  export type hashtagUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * The data needed to update a hashtag.
     */
    data: XOR<hashtagUpdateInput, hashtagUncheckedUpdateInput>
    /**
     * Choose, which hashtag to update.
     */
    where: hashtagWhereUniqueInput
  }

  /**
   * hashtag updateMany
   */
  export type hashtagUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update hashtags.
     */
    data: XOR<hashtagUpdateManyMutationInput, hashtagUncheckedUpdateManyInput>
    /**
     * Filter which hashtags to update
     */
    where?: hashtagWhereInput
    /**
     * Limit how many hashtags to update.
     */
    limit?: number
  }

  /**
   * hashtag upsert
   */
  export type hashtagUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * The filter to search for the hashtag to update in case it exists.
     */
    where: hashtagWhereUniqueInput
    /**
     * In case the hashtag found by the `where` argument doesn't exist, create a new hashtag with this data.
     */
    create: XOR<hashtagCreateInput, hashtagUncheckedCreateInput>
    /**
     * In case the hashtag was found with the provided `where` argument, update it with this data.
     */
    update: XOR<hashtagUpdateInput, hashtagUncheckedUpdateInput>
  }

  /**
   * hashtag delete
   */
  export type hashtagDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
    /**
     * Filter which hashtag to delete.
     */
    where: hashtagWhereUniqueInput
  }

  /**
   * hashtag deleteMany
   */
  export type hashtagDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which hashtags to delete
     */
    where?: hashtagWhereInput
    /**
     * Limit how many hashtags to delete.
     */
    limit?: number
  }

  /**
   * hashtag.artworkhashtag
   */
  export type hashtag$artworkhashtagArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artworkhashtag
     */
    select?: artworkhashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artworkhashtag
     */
    omit?: artworkhashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkhashtagInclude<ExtArgs> | null
    where?: artworkhashtagWhereInput
    orderBy?: artworkhashtagOrderByWithRelationInput | artworkhashtagOrderByWithRelationInput[]
    cursor?: artworkhashtagWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkhashtagScalarFieldEnum | ArtworkhashtagScalarFieldEnum[]
  }

  /**
   * hashtag without action
   */
  export type hashtagDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the hashtag
     */
    select?: hashtagSelect<ExtArgs> | null
    /**
     * Omit specific fields from the hashtag
     */
    omit?: hashtagOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: hashtagInclude<ExtArgs> | null
  }


  /**
   * Model message
   */

  export type AggregateMessage = {
    _count: MessageCountAggregateOutputType | null
    _avg: MessageAvgAggregateOutputType | null
    _sum: MessageSumAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  export type MessageAvgAggregateOutputType = {
    id: number | null
    senderId: number | null
    receiverId: number | null
  }

  export type MessageSumAggregateOutputType = {
    id: number | null
    senderId: number | null
    receiverId: number | null
  }

  export type MessageMinAggregateOutputType = {
    id: number | null
    content: string | null
    createdAt: Date | null
    senderId: number | null
    receiverId: number | null
    read: boolean | null
  }

  export type MessageMaxAggregateOutputType = {
    id: number | null
    content: string | null
    createdAt: Date | null
    senderId: number | null
    receiverId: number | null
    read: boolean | null
  }

  export type MessageCountAggregateOutputType = {
    id: number
    content: number
    createdAt: number
    senderId: number
    receiverId: number
    read: number
    _all: number
  }


  export type MessageAvgAggregateInputType = {
    id?: true
    senderId?: true
    receiverId?: true
  }

  export type MessageSumAggregateInputType = {
    id?: true
    senderId?: true
    receiverId?: true
  }

  export type MessageMinAggregateInputType = {
    id?: true
    content?: true
    createdAt?: true
    senderId?: true
    receiverId?: true
    read?: true
  }

  export type MessageMaxAggregateInputType = {
    id?: true
    content?: true
    createdAt?: true
    senderId?: true
    receiverId?: true
    read?: true
  }

  export type MessageCountAggregateInputType = {
    id?: true
    content?: true
    createdAt?: true
    senderId?: true
    receiverId?: true
    read?: true
    _all?: true
  }

  export type MessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which message to aggregate.
     */
    where?: messageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of messages to fetch.
     */
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: messageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned messages
    **/
    _count?: true | MessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MessageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MessageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MessageMaxAggregateInputType
  }

  export type GetMessageAggregateType<T extends MessageAggregateArgs> = {
        [P in keyof T & keyof AggregateMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMessage[P]>
      : GetScalarType<T[P], AggregateMessage[P]>
  }




  export type messageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: messageWhereInput
    orderBy?: messageOrderByWithAggregationInput | messageOrderByWithAggregationInput[]
    by: MessageScalarFieldEnum[] | MessageScalarFieldEnum
    having?: messageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MessageCountAggregateInputType | true
    _avg?: MessageAvgAggregateInputType
    _sum?: MessageSumAggregateInputType
    _min?: MessageMinAggregateInputType
    _max?: MessageMaxAggregateInputType
  }

  export type MessageGroupByOutputType = {
    id: number
    content: string
    createdAt: Date
    senderId: number
    receiverId: number
    read: boolean
    _count: MessageCountAggregateOutputType | null
    _avg: MessageAvgAggregateOutputType | null
    _sum: MessageSumAggregateOutputType | null
    _min: MessageMinAggregateOutputType | null
    _max: MessageMaxAggregateOutputType | null
  }

  type GetMessageGroupByPayload<T extends messageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MessageGroupByOutputType[P]>
            : GetScalarType<T[P], MessageGroupByOutputType[P]>
        }
      >
    >


  export type messageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    content?: boolean
    createdAt?: boolean
    senderId?: boolean
    receiverId?: boolean
    read?: boolean
    user_message_receiverIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_message_senderIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["message"]>



  export type messageSelectScalar = {
    id?: boolean
    content?: boolean
    createdAt?: boolean
    senderId?: boolean
    receiverId?: boolean
    read?: boolean
  }

  export type messageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "content" | "createdAt" | "senderId" | "receiverId" | "read", ExtArgs["result"]["message"]>
  export type messageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user_message_receiverIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_message_senderIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }

  export type $messagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "message"
    objects: {
      user_message_receiverIdTouser: Prisma.$userPayload<ExtArgs>
      user_message_senderIdTouser: Prisma.$userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      content: string
      createdAt: Date
      senderId: number
      receiverId: number
      read: boolean
    }, ExtArgs["result"]["message"]>
    composites: {}
  }

  type messageGetPayload<S extends boolean | null | undefined | messageDefaultArgs> = $Result.GetResult<Prisma.$messagePayload, S>

  type messageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<messageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MessageCountAggregateInputType | true
    }

  export interface messageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['message'], meta: { name: 'message' } }
    /**
     * Find zero or one Message that matches the filter.
     * @param {messageFindUniqueArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends messageFindUniqueArgs>(args: SelectSubset<T, messageFindUniqueArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Message that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {messageFindUniqueOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends messageFindUniqueOrThrowArgs>(args: SelectSubset<T, messageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Message that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageFindFirstArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends messageFindFirstArgs>(args?: SelectSubset<T, messageFindFirstArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Message that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageFindFirstOrThrowArgs} args - Arguments to find a Message
     * @example
     * // Get one Message
     * const message = await prisma.message.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends messageFindFirstOrThrowArgs>(args?: SelectSubset<T, messageFindFirstOrThrowArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Messages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Messages
     * const messages = await prisma.message.findMany()
     * 
     * // Get first 10 Messages
     * const messages = await prisma.message.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const messageWithIdOnly = await prisma.message.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends messageFindManyArgs>(args?: SelectSubset<T, messageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Message.
     * @param {messageCreateArgs} args - Arguments to create a Message.
     * @example
     * // Create one Message
     * const Message = await prisma.message.create({
     *   data: {
     *     // ... data to create a Message
     *   }
     * })
     * 
     */
    create<T extends messageCreateArgs>(args: SelectSubset<T, messageCreateArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Messages.
     * @param {messageCreateManyArgs} args - Arguments to create many Messages.
     * @example
     * // Create many Messages
     * const message = await prisma.message.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends messageCreateManyArgs>(args?: SelectSubset<T, messageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Message.
     * @param {messageDeleteArgs} args - Arguments to delete one Message.
     * @example
     * // Delete one Message
     * const Message = await prisma.message.delete({
     *   where: {
     *     // ... filter to delete one Message
     *   }
     * })
     * 
     */
    delete<T extends messageDeleteArgs>(args: SelectSubset<T, messageDeleteArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Message.
     * @param {messageUpdateArgs} args - Arguments to update one Message.
     * @example
     * // Update one Message
     * const message = await prisma.message.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends messageUpdateArgs>(args: SelectSubset<T, messageUpdateArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Messages.
     * @param {messageDeleteManyArgs} args - Arguments to filter Messages to delete.
     * @example
     * // Delete a few Messages
     * const { count } = await prisma.message.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends messageDeleteManyArgs>(args?: SelectSubset<T, messageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Messages
     * const message = await prisma.message.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends messageUpdateManyArgs>(args: SelectSubset<T, messageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Message.
     * @param {messageUpsertArgs} args - Arguments to update or create a Message.
     * @example
     * // Update or create a Message
     * const message = await prisma.message.upsert({
     *   create: {
     *     // ... data to create a Message
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Message we want to update
     *   }
     * })
     */
    upsert<T extends messageUpsertArgs>(args: SelectSubset<T, messageUpsertArgs<ExtArgs>>): Prisma__messageClient<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Messages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageCountArgs} args - Arguments to filter Messages to count.
     * @example
     * // Count the number of Messages
     * const count = await prisma.message.count({
     *   where: {
     *     // ... the filter for the Messages we want to count
     *   }
     * })
    **/
    count<T extends messageCountArgs>(
      args?: Subset<T, messageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MessageAggregateArgs>(args: Subset<T, MessageAggregateArgs>): Prisma.PrismaPromise<GetMessageAggregateType<T>>

    /**
     * Group by Message.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {messageGroupByArgs} args - Group by arguments.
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
      T extends messageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: messageGroupByArgs['orderBy'] }
        : { orderBy?: messageGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, messageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the message model
   */
  readonly fields: messageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for message.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__messageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user_message_receiverIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user_message_senderIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the message model
   */
  interface messageFieldRefs {
    readonly id: FieldRef<"message", 'Int'>
    readonly content: FieldRef<"message", 'String'>
    readonly createdAt: FieldRef<"message", 'DateTime'>
    readonly senderId: FieldRef<"message", 'Int'>
    readonly receiverId: FieldRef<"message", 'Int'>
    readonly read: FieldRef<"message", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * message findUnique
   */
  export type messageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter, which message to fetch.
     */
    where: messageWhereUniqueInput
  }

  /**
   * message findUniqueOrThrow
   */
  export type messageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter, which message to fetch.
     */
    where: messageWhereUniqueInput
  }

  /**
   * message findFirst
   */
  export type messageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter, which message to fetch.
     */
    where?: messageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of messages to fetch.
     */
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for messages.
     */
    cursor?: messageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * message findFirstOrThrow
   */
  export type messageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter, which message to fetch.
     */
    where?: messageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of messages to fetch.
     */
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for messages.
     */
    cursor?: messageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` messages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of messages.
     */
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * message findMany
   */
  export type messageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter, which messages to fetch.
     */
    where?: messageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of messages to fetch.
     */
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing messages.
     */
    cursor?: messageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` messages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` messages.
     */
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * message create
   */
  export type messageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * The data needed to create a message.
     */
    data: XOR<messageCreateInput, messageUncheckedCreateInput>
  }

  /**
   * message createMany
   */
  export type messageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many messages.
     */
    data: messageCreateManyInput | messageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * message update
   */
  export type messageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * The data needed to update a message.
     */
    data: XOR<messageUpdateInput, messageUncheckedUpdateInput>
    /**
     * Choose, which message to update.
     */
    where: messageWhereUniqueInput
  }

  /**
   * message updateMany
   */
  export type messageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update messages.
     */
    data: XOR<messageUpdateManyMutationInput, messageUncheckedUpdateManyInput>
    /**
     * Filter which messages to update
     */
    where?: messageWhereInput
    /**
     * Limit how many messages to update.
     */
    limit?: number
  }

  /**
   * message upsert
   */
  export type messageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * The filter to search for the message to update in case it exists.
     */
    where: messageWhereUniqueInput
    /**
     * In case the message found by the `where` argument doesn't exist, create a new message with this data.
     */
    create: XOR<messageCreateInput, messageUncheckedCreateInput>
    /**
     * In case the message was found with the provided `where` argument, update it with this data.
     */
    update: XOR<messageUpdateInput, messageUncheckedUpdateInput>
  }

  /**
   * message delete
   */
  export type messageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    /**
     * Filter which message to delete.
     */
    where: messageWhereUniqueInput
  }

  /**
   * message deleteMany
   */
  export type messageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which messages to delete
     */
    where?: messageWhereInput
    /**
     * Limit how many messages to delete.
     */
    limit?: number
  }

  /**
   * message without action
   */
  export type messageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
  }


  /**
   * Model notification
   */

  export type AggregateNotification = {
    _count: NotificationCountAggregateOutputType | null
    _avg: NotificationAvgAggregateOutputType | null
    _sum: NotificationSumAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  export type NotificationAvgAggregateOutputType = {
    id: number | null
    receiverId: number | null
    senderId: number | null
    entityId: number | null
  }

  export type NotificationSumAggregateOutputType = {
    id: number | null
    receiverId: number | null
    senderId: number | null
    entityId: number | null
  }

  export type NotificationMinAggregateOutputType = {
    id: number | null
    receiverId: number | null
    senderId: number | null
    type: string | null
    entityId: number | null
    read: boolean | null
    createdAt: Date | null
    title: string | null
    message: string | null
  }

  export type NotificationMaxAggregateOutputType = {
    id: number | null
    receiverId: number | null
    senderId: number | null
    type: string | null
    entityId: number | null
    read: boolean | null
    createdAt: Date | null
    title: string | null
    message: string | null
  }

  export type NotificationCountAggregateOutputType = {
    id: number
    receiverId: number
    senderId: number
    type: number
    entityId: number
    read: number
    createdAt: number
    title: number
    message: number
    _all: number
  }


  export type NotificationAvgAggregateInputType = {
    id?: true
    receiverId?: true
    senderId?: true
    entityId?: true
  }

  export type NotificationSumAggregateInputType = {
    id?: true
    receiverId?: true
    senderId?: true
    entityId?: true
  }

  export type NotificationMinAggregateInputType = {
    id?: true
    receiverId?: true
    senderId?: true
    type?: true
    entityId?: true
    read?: true
    createdAt?: true
    title?: true
    message?: true
  }

  export type NotificationMaxAggregateInputType = {
    id?: true
    receiverId?: true
    senderId?: true
    type?: true
    entityId?: true
    read?: true
    createdAt?: true
    title?: true
    message?: true
  }

  export type NotificationCountAggregateInputType = {
    id?: true
    receiverId?: true
    senderId?: true
    type?: true
    entityId?: true
    read?: true
    createdAt?: true
    title?: true
    message?: true
    _all?: true
  }

  export type NotificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notification to aggregate.
     */
    where?: notificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: notificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned notifications
    **/
    _count?: true | NotificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NotificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NotificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NotificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NotificationMaxAggregateInputType
  }

  export type GetNotificationAggregateType<T extends NotificationAggregateArgs> = {
        [P in keyof T & keyof AggregateNotification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNotification[P]>
      : GetScalarType<T[P], AggregateNotification[P]>
  }




  export type notificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: notificationWhereInput
    orderBy?: notificationOrderByWithAggregationInput | notificationOrderByWithAggregationInput[]
    by: NotificationScalarFieldEnum[] | NotificationScalarFieldEnum
    having?: notificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NotificationCountAggregateInputType | true
    _avg?: NotificationAvgAggregateInputType
    _sum?: NotificationSumAggregateInputType
    _min?: NotificationMinAggregateInputType
    _max?: NotificationMaxAggregateInputType
  }

  export type NotificationGroupByOutputType = {
    id: number
    receiverId: number
    senderId: number
    type: string
    entityId: number | null
    read: boolean
    createdAt: Date
    title: string
    message: string
    _count: NotificationCountAggregateOutputType | null
    _avg: NotificationAvgAggregateOutputType | null
    _sum: NotificationSumAggregateOutputType | null
    _min: NotificationMinAggregateOutputType | null
    _max: NotificationMaxAggregateOutputType | null
  }

  type GetNotificationGroupByPayload<T extends notificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NotificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NotificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NotificationGroupByOutputType[P]>
            : GetScalarType<T[P], NotificationGroupByOutputType[P]>
        }
      >
    >


  export type notificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    receiverId?: boolean
    senderId?: boolean
    type?: boolean
    entityId?: boolean
    read?: boolean
    createdAt?: boolean
    title?: boolean
    message?: boolean
    user_notification_receiverIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_notification_senderIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["notification"]>



  export type notificationSelectScalar = {
    id?: boolean
    receiverId?: boolean
    senderId?: boolean
    type?: boolean
    entityId?: boolean
    read?: boolean
    createdAt?: boolean
    title?: boolean
    message?: boolean
  }

  export type notificationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "receiverId" | "senderId" | "type" | "entityId" | "read" | "createdAt" | "title" | "message", ExtArgs["result"]["notification"]>
  export type notificationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user_notification_receiverIdTouser?: boolean | userDefaultArgs<ExtArgs>
    user_notification_senderIdTouser?: boolean | userDefaultArgs<ExtArgs>
  }

  export type $notificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "notification"
    objects: {
      user_notification_receiverIdTouser: Prisma.$userPayload<ExtArgs>
      user_notification_senderIdTouser: Prisma.$userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      receiverId: number
      senderId: number
      type: string
      entityId: number | null
      read: boolean
      createdAt: Date
      title: string
      message: string
    }, ExtArgs["result"]["notification"]>
    composites: {}
  }

  type notificationGetPayload<S extends boolean | null | undefined | notificationDefaultArgs> = $Result.GetResult<Prisma.$notificationPayload, S>

  type notificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<notificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NotificationCountAggregateInputType | true
    }

  export interface notificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['notification'], meta: { name: 'notification' } }
    /**
     * Find zero or one Notification that matches the filter.
     * @param {notificationFindUniqueArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends notificationFindUniqueArgs>(args: SelectSubset<T, notificationFindUniqueArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Notification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {notificationFindUniqueOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends notificationFindUniqueOrThrowArgs>(args: SelectSubset<T, notificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationFindFirstArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends notificationFindFirstArgs>(args?: SelectSubset<T, notificationFindFirstArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Notification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationFindFirstOrThrowArgs} args - Arguments to find a Notification
     * @example
     * // Get one Notification
     * const notification = await prisma.notification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends notificationFindFirstOrThrowArgs>(args?: SelectSubset<T, notificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Notifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Notifications
     * const notifications = await prisma.notification.findMany()
     * 
     * // Get first 10 Notifications
     * const notifications = await prisma.notification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const notificationWithIdOnly = await prisma.notification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends notificationFindManyArgs>(args?: SelectSubset<T, notificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Notification.
     * @param {notificationCreateArgs} args - Arguments to create a Notification.
     * @example
     * // Create one Notification
     * const Notification = await prisma.notification.create({
     *   data: {
     *     // ... data to create a Notification
     *   }
     * })
     * 
     */
    create<T extends notificationCreateArgs>(args: SelectSubset<T, notificationCreateArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Notifications.
     * @param {notificationCreateManyArgs} args - Arguments to create many Notifications.
     * @example
     * // Create many Notifications
     * const notification = await prisma.notification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends notificationCreateManyArgs>(args?: SelectSubset<T, notificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Notification.
     * @param {notificationDeleteArgs} args - Arguments to delete one Notification.
     * @example
     * // Delete one Notification
     * const Notification = await prisma.notification.delete({
     *   where: {
     *     // ... filter to delete one Notification
     *   }
     * })
     * 
     */
    delete<T extends notificationDeleteArgs>(args: SelectSubset<T, notificationDeleteArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Notification.
     * @param {notificationUpdateArgs} args - Arguments to update one Notification.
     * @example
     * // Update one Notification
     * const notification = await prisma.notification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends notificationUpdateArgs>(args: SelectSubset<T, notificationUpdateArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Notifications.
     * @param {notificationDeleteManyArgs} args - Arguments to filter Notifications to delete.
     * @example
     * // Delete a few Notifications
     * const { count } = await prisma.notification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends notificationDeleteManyArgs>(args?: SelectSubset<T, notificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Notifications
     * const notification = await prisma.notification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends notificationUpdateManyArgs>(args: SelectSubset<T, notificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Notification.
     * @param {notificationUpsertArgs} args - Arguments to update or create a Notification.
     * @example
     * // Update or create a Notification
     * const notification = await prisma.notification.upsert({
     *   create: {
     *     // ... data to create a Notification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Notification we want to update
     *   }
     * })
     */
    upsert<T extends notificationUpsertArgs>(args: SelectSubset<T, notificationUpsertArgs<ExtArgs>>): Prisma__notificationClient<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Notifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationCountArgs} args - Arguments to filter Notifications to count.
     * @example
     * // Count the number of Notifications
     * const count = await prisma.notification.count({
     *   where: {
     *     // ... the filter for the Notifications we want to count
     *   }
     * })
    **/
    count<T extends notificationCountArgs>(
      args?: Subset<T, notificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NotificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NotificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends NotificationAggregateArgs>(args: Subset<T, NotificationAggregateArgs>): Prisma.PrismaPromise<GetNotificationAggregateType<T>>

    /**
     * Group by Notification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {notificationGroupByArgs} args - Group by arguments.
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
      T extends notificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: notificationGroupByArgs['orderBy'] }
        : { orderBy?: notificationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, notificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the notification model
   */
  readonly fields: notificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for notification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__notificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user_notification_receiverIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user_notification_senderIdTouser<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the notification model
   */
  interface notificationFieldRefs {
    readonly id: FieldRef<"notification", 'Int'>
    readonly receiverId: FieldRef<"notification", 'Int'>
    readonly senderId: FieldRef<"notification", 'Int'>
    readonly type: FieldRef<"notification", 'String'>
    readonly entityId: FieldRef<"notification", 'Int'>
    readonly read: FieldRef<"notification", 'Boolean'>
    readonly createdAt: FieldRef<"notification", 'DateTime'>
    readonly title: FieldRef<"notification", 'String'>
    readonly message: FieldRef<"notification", 'String'>
  }
    

  // Custom InputTypes
  /**
   * notification findUnique
   */
  export type notificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter, which notification to fetch.
     */
    where: notificationWhereUniqueInput
  }

  /**
   * notification findUniqueOrThrow
   */
  export type notificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter, which notification to fetch.
     */
    where: notificationWhereUniqueInput
  }

  /**
   * notification findFirst
   */
  export type notificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter, which notification to fetch.
     */
    where?: notificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notifications.
     */
    cursor?: notificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * notification findFirstOrThrow
   */
  export type notificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter, which notification to fetch.
     */
    where?: notificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for notifications.
     */
    cursor?: notificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of notifications.
     */
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * notification findMany
   */
  export type notificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter, which notifications to fetch.
     */
    where?: notificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of notifications to fetch.
     */
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing notifications.
     */
    cursor?: notificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` notifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` notifications.
     */
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * notification create
   */
  export type notificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * The data needed to create a notification.
     */
    data: XOR<notificationCreateInput, notificationUncheckedCreateInput>
  }

  /**
   * notification createMany
   */
  export type notificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many notifications.
     */
    data: notificationCreateManyInput | notificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * notification update
   */
  export type notificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * The data needed to update a notification.
     */
    data: XOR<notificationUpdateInput, notificationUncheckedUpdateInput>
    /**
     * Choose, which notification to update.
     */
    where: notificationWhereUniqueInput
  }

  /**
   * notification updateMany
   */
  export type notificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update notifications.
     */
    data: XOR<notificationUpdateManyMutationInput, notificationUncheckedUpdateManyInput>
    /**
     * Filter which notifications to update
     */
    where?: notificationWhereInput
    /**
     * Limit how many notifications to update.
     */
    limit?: number
  }

  /**
   * notification upsert
   */
  export type notificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * The filter to search for the notification to update in case it exists.
     */
    where: notificationWhereUniqueInput
    /**
     * In case the notification found by the `where` argument doesn't exist, create a new notification with this data.
     */
    create: XOR<notificationCreateInput, notificationUncheckedCreateInput>
    /**
     * In case the notification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<notificationUpdateInput, notificationUncheckedUpdateInput>
  }

  /**
   * notification delete
   */
  export type notificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    /**
     * Filter which notification to delete.
     */
    where: notificationWhereUniqueInput
  }

  /**
   * notification deleteMany
   */
  export type notificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which notifications to delete
     */
    where?: notificationWhereInput
    /**
     * Limit how many notifications to delete.
     */
    limit?: number
  }

  /**
   * notification without action
   */
  export type notificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
  }


  /**
   * Model reaction
   */

  export type AggregateReaction = {
    _count: ReactionCountAggregateOutputType | null
    _avg: ReactionAvgAggregateOutputType | null
    _sum: ReactionSumAggregateOutputType | null
    _min: ReactionMinAggregateOutputType | null
    _max: ReactionMaxAggregateOutputType | null
  }

  export type ReactionAvgAggregateOutputType = {
    userId: number | null
    artworkId: number | null
    reactionTypeId: number | null
  }

  export type ReactionSumAggregateOutputType = {
    userId: number | null
    artworkId: number | null
    reactionTypeId: number | null
  }

  export type ReactionMinAggregateOutputType = {
    userId: number | null
    artworkId: number | null
    reactionTypeId: number | null
    createdAt: Date | null
  }

  export type ReactionMaxAggregateOutputType = {
    userId: number | null
    artworkId: number | null
    reactionTypeId: number | null
    createdAt: Date | null
  }

  export type ReactionCountAggregateOutputType = {
    userId: number
    artworkId: number
    reactionTypeId: number
    createdAt: number
    _all: number
  }


  export type ReactionAvgAggregateInputType = {
    userId?: true
    artworkId?: true
    reactionTypeId?: true
  }

  export type ReactionSumAggregateInputType = {
    userId?: true
    artworkId?: true
    reactionTypeId?: true
  }

  export type ReactionMinAggregateInputType = {
    userId?: true
    artworkId?: true
    reactionTypeId?: true
    createdAt?: true
  }

  export type ReactionMaxAggregateInputType = {
    userId?: true
    artworkId?: true
    reactionTypeId?: true
    createdAt?: true
  }

  export type ReactionCountAggregateInputType = {
    userId?: true
    artworkId?: true
    reactionTypeId?: true
    createdAt?: true
    _all?: true
  }

  export type ReactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reaction to aggregate.
     */
    where?: reactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactions to fetch.
     */
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: reactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned reactions
    **/
    _count?: true | ReactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReactionMaxAggregateInputType
  }

  export type GetReactionAggregateType<T extends ReactionAggregateArgs> = {
        [P in keyof T & keyof AggregateReaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReaction[P]>
      : GetScalarType<T[P], AggregateReaction[P]>
  }




  export type reactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reactionWhereInput
    orderBy?: reactionOrderByWithAggregationInput | reactionOrderByWithAggregationInput[]
    by: ReactionScalarFieldEnum[] | ReactionScalarFieldEnum
    having?: reactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReactionCountAggregateInputType | true
    _avg?: ReactionAvgAggregateInputType
    _sum?: ReactionSumAggregateInputType
    _min?: ReactionMinAggregateInputType
    _max?: ReactionMaxAggregateInputType
  }

  export type ReactionGroupByOutputType = {
    userId: number
    artworkId: number
    reactionTypeId: number
    createdAt: Date
    _count: ReactionCountAggregateOutputType | null
    _avg: ReactionAvgAggregateOutputType | null
    _sum: ReactionSumAggregateOutputType | null
    _min: ReactionMinAggregateOutputType | null
    _max: ReactionMaxAggregateOutputType | null
  }

  type GetReactionGroupByPayload<T extends reactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReactionGroupByOutputType[P]>
            : GetScalarType<T[P], ReactionGroupByOutputType[P]>
        }
      >
    >


  export type reactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    artworkId?: boolean
    reactionTypeId?: boolean
    createdAt?: boolean
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    reactiontype?: boolean | reactiontypeDefaultArgs<ExtArgs>
    user?: boolean | userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reaction"]>



  export type reactionSelectScalar = {
    userId?: boolean
    artworkId?: boolean
    reactionTypeId?: boolean
    createdAt?: boolean
  }

  export type reactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "artworkId" | "reactionTypeId" | "createdAt", ExtArgs["result"]["reaction"]>
  export type reactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | artworkDefaultArgs<ExtArgs>
    reactiontype?: boolean | reactiontypeDefaultArgs<ExtArgs>
    user?: boolean | userDefaultArgs<ExtArgs>
  }

  export type $reactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "reaction"
    objects: {
      artwork: Prisma.$artworkPayload<ExtArgs>
      reactiontype: Prisma.$reactiontypePayload<ExtArgs>
      user: Prisma.$userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      userId: number
      artworkId: number
      reactionTypeId: number
      createdAt: Date
    }, ExtArgs["result"]["reaction"]>
    composites: {}
  }

  type reactionGetPayload<S extends boolean | null | undefined | reactionDefaultArgs> = $Result.GetResult<Prisma.$reactionPayload, S>

  type reactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<reactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReactionCountAggregateInputType | true
    }

  export interface reactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['reaction'], meta: { name: 'reaction' } }
    /**
     * Find zero or one Reaction that matches the filter.
     * @param {reactionFindUniqueArgs} args - Arguments to find a Reaction
     * @example
     * // Get one Reaction
     * const reaction = await prisma.reaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends reactionFindUniqueArgs>(args: SelectSubset<T, reactionFindUniqueArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {reactionFindUniqueOrThrowArgs} args - Arguments to find a Reaction
     * @example
     * // Get one Reaction
     * const reaction = await prisma.reaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends reactionFindUniqueOrThrowArgs>(args: SelectSubset<T, reactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionFindFirstArgs} args - Arguments to find a Reaction
     * @example
     * // Get one Reaction
     * const reaction = await prisma.reaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends reactionFindFirstArgs>(args?: SelectSubset<T, reactionFindFirstArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionFindFirstOrThrowArgs} args - Arguments to find a Reaction
     * @example
     * // Get one Reaction
     * const reaction = await prisma.reaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends reactionFindFirstOrThrowArgs>(args?: SelectSubset<T, reactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reactions
     * const reactions = await prisma.reaction.findMany()
     * 
     * // Get first 10 Reactions
     * const reactions = await prisma.reaction.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const reactionWithUserIdOnly = await prisma.reaction.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends reactionFindManyArgs>(args?: SelectSubset<T, reactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reaction.
     * @param {reactionCreateArgs} args - Arguments to create a Reaction.
     * @example
     * // Create one Reaction
     * const Reaction = await prisma.reaction.create({
     *   data: {
     *     // ... data to create a Reaction
     *   }
     * })
     * 
     */
    create<T extends reactionCreateArgs>(args: SelectSubset<T, reactionCreateArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reactions.
     * @param {reactionCreateManyArgs} args - Arguments to create many Reactions.
     * @example
     * // Create many Reactions
     * const reaction = await prisma.reaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends reactionCreateManyArgs>(args?: SelectSubset<T, reactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Reaction.
     * @param {reactionDeleteArgs} args - Arguments to delete one Reaction.
     * @example
     * // Delete one Reaction
     * const Reaction = await prisma.reaction.delete({
     *   where: {
     *     // ... filter to delete one Reaction
     *   }
     * })
     * 
     */
    delete<T extends reactionDeleteArgs>(args: SelectSubset<T, reactionDeleteArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reaction.
     * @param {reactionUpdateArgs} args - Arguments to update one Reaction.
     * @example
     * // Update one Reaction
     * const reaction = await prisma.reaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends reactionUpdateArgs>(args: SelectSubset<T, reactionUpdateArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reactions.
     * @param {reactionDeleteManyArgs} args - Arguments to filter Reactions to delete.
     * @example
     * // Delete a few Reactions
     * const { count } = await prisma.reaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends reactionDeleteManyArgs>(args?: SelectSubset<T, reactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reactions
     * const reaction = await prisma.reaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends reactionUpdateManyArgs>(args: SelectSubset<T, reactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Reaction.
     * @param {reactionUpsertArgs} args - Arguments to update or create a Reaction.
     * @example
     * // Update or create a Reaction
     * const reaction = await prisma.reaction.upsert({
     *   create: {
     *     // ... data to create a Reaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reaction we want to update
     *   }
     * })
     */
    upsert<T extends reactionUpsertArgs>(args: SelectSubset<T, reactionUpsertArgs<ExtArgs>>): Prisma__reactionClient<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionCountArgs} args - Arguments to filter Reactions to count.
     * @example
     * // Count the number of Reactions
     * const count = await prisma.reaction.count({
     *   where: {
     *     // ... the filter for the Reactions we want to count
     *   }
     * })
    **/
    count<T extends reactionCountArgs>(
      args?: Subset<T, reactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReactionAggregateArgs>(args: Subset<T, ReactionAggregateArgs>): Prisma.PrismaPromise<GetReactionAggregateType<T>>

    /**
     * Group by Reaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactionGroupByArgs} args - Group by arguments.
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
      T extends reactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: reactionGroupByArgs['orderBy'] }
        : { orderBy?: reactionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, reactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the reaction model
   */
  readonly fields: reactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for reaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__reactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artwork<T extends artworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, artworkDefaultArgs<ExtArgs>>): Prisma__artworkClient<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    reactiontype<T extends reactiontypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, reactiontypeDefaultArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, userDefaultArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the reaction model
   */
  interface reactionFieldRefs {
    readonly userId: FieldRef<"reaction", 'Int'>
    readonly artworkId: FieldRef<"reaction", 'Int'>
    readonly reactionTypeId: FieldRef<"reaction", 'Int'>
    readonly createdAt: FieldRef<"reaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * reaction findUnique
   */
  export type reactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter, which reaction to fetch.
     */
    where: reactionWhereUniqueInput
  }

  /**
   * reaction findUniqueOrThrow
   */
  export type reactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter, which reaction to fetch.
     */
    where: reactionWhereUniqueInput
  }

  /**
   * reaction findFirst
   */
  export type reactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter, which reaction to fetch.
     */
    where?: reactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactions to fetch.
     */
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reactions.
     */
    cursor?: reactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reactions.
     */
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * reaction findFirstOrThrow
   */
  export type reactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter, which reaction to fetch.
     */
    where?: reactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactions to fetch.
     */
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reactions.
     */
    cursor?: reactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reactions.
     */
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * reaction findMany
   */
  export type reactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter, which reactions to fetch.
     */
    where?: reactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactions to fetch.
     */
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing reactions.
     */
    cursor?: reactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactions.
     */
    skip?: number
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * reaction create
   */
  export type reactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * The data needed to create a reaction.
     */
    data: XOR<reactionCreateInput, reactionUncheckedCreateInput>
  }

  /**
   * reaction createMany
   */
  export type reactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many reactions.
     */
    data: reactionCreateManyInput | reactionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * reaction update
   */
  export type reactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * The data needed to update a reaction.
     */
    data: XOR<reactionUpdateInput, reactionUncheckedUpdateInput>
    /**
     * Choose, which reaction to update.
     */
    where: reactionWhereUniqueInput
  }

  /**
   * reaction updateMany
   */
  export type reactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update reactions.
     */
    data: XOR<reactionUpdateManyMutationInput, reactionUncheckedUpdateManyInput>
    /**
     * Filter which reactions to update
     */
    where?: reactionWhereInput
    /**
     * Limit how many reactions to update.
     */
    limit?: number
  }

  /**
   * reaction upsert
   */
  export type reactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * The filter to search for the reaction to update in case it exists.
     */
    where: reactionWhereUniqueInput
    /**
     * In case the reaction found by the `where` argument doesn't exist, create a new reaction with this data.
     */
    create: XOR<reactionCreateInput, reactionUncheckedCreateInput>
    /**
     * In case the reaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<reactionUpdateInput, reactionUncheckedUpdateInput>
  }

  /**
   * reaction delete
   */
  export type reactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    /**
     * Filter which reaction to delete.
     */
    where: reactionWhereUniqueInput
  }

  /**
   * reaction deleteMany
   */
  export type reactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reactions to delete
     */
    where?: reactionWhereInput
    /**
     * Limit how many reactions to delete.
     */
    limit?: number
  }

  /**
   * reaction without action
   */
  export type reactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
  }


  /**
   * Model reactiontype
   */

  export type AggregateReactiontype = {
    _count: ReactiontypeCountAggregateOutputType | null
    _avg: ReactiontypeAvgAggregateOutputType | null
    _sum: ReactiontypeSumAggregateOutputType | null
    _min: ReactiontypeMinAggregateOutputType | null
    _max: ReactiontypeMaxAggregateOutputType | null
  }

  export type ReactiontypeAvgAggregateOutputType = {
    id: number | null
  }

  export type ReactiontypeSumAggregateOutputType = {
    id: number | null
  }

  export type ReactiontypeMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type ReactiontypeMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type ReactiontypeCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type ReactiontypeAvgAggregateInputType = {
    id?: true
  }

  export type ReactiontypeSumAggregateInputType = {
    id?: true
  }

  export type ReactiontypeMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type ReactiontypeMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type ReactiontypeCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type ReactiontypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reactiontype to aggregate.
     */
    where?: reactiontypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactiontypes to fetch.
     */
    orderBy?: reactiontypeOrderByWithRelationInput | reactiontypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: reactiontypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactiontypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactiontypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned reactiontypes
    **/
    _count?: true | ReactiontypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReactiontypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReactiontypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReactiontypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReactiontypeMaxAggregateInputType
  }

  export type GetReactiontypeAggregateType<T extends ReactiontypeAggregateArgs> = {
        [P in keyof T & keyof AggregateReactiontype]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReactiontype[P]>
      : GetScalarType<T[P], AggregateReactiontype[P]>
  }




  export type reactiontypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: reactiontypeWhereInput
    orderBy?: reactiontypeOrderByWithAggregationInput | reactiontypeOrderByWithAggregationInput[]
    by: ReactiontypeScalarFieldEnum[] | ReactiontypeScalarFieldEnum
    having?: reactiontypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReactiontypeCountAggregateInputType | true
    _avg?: ReactiontypeAvgAggregateInputType
    _sum?: ReactiontypeSumAggregateInputType
    _min?: ReactiontypeMinAggregateInputType
    _max?: ReactiontypeMaxAggregateInputType
  }

  export type ReactiontypeGroupByOutputType = {
    id: number
    name: string
    _count: ReactiontypeCountAggregateOutputType | null
    _avg: ReactiontypeAvgAggregateOutputType | null
    _sum: ReactiontypeSumAggregateOutputType | null
    _min: ReactiontypeMinAggregateOutputType | null
    _max: ReactiontypeMaxAggregateOutputType | null
  }

  type GetReactiontypeGroupByPayload<T extends reactiontypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReactiontypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReactiontypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReactiontypeGroupByOutputType[P]>
            : GetScalarType<T[P], ReactiontypeGroupByOutputType[P]>
        }
      >
    >


  export type reactiontypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    reaction?: boolean | reactiontype$reactionArgs<ExtArgs>
    _count?: boolean | ReactiontypeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["reactiontype"]>



  export type reactiontypeSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type reactiontypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["reactiontype"]>
  export type reactiontypeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reaction?: boolean | reactiontype$reactionArgs<ExtArgs>
    _count?: boolean | ReactiontypeCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $reactiontypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "reactiontype"
    objects: {
      reaction: Prisma.$reactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["reactiontype"]>
    composites: {}
  }

  type reactiontypeGetPayload<S extends boolean | null | undefined | reactiontypeDefaultArgs> = $Result.GetResult<Prisma.$reactiontypePayload, S>

  type reactiontypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<reactiontypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReactiontypeCountAggregateInputType | true
    }

  export interface reactiontypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['reactiontype'], meta: { name: 'reactiontype' } }
    /**
     * Find zero or one Reactiontype that matches the filter.
     * @param {reactiontypeFindUniqueArgs} args - Arguments to find a Reactiontype
     * @example
     * // Get one Reactiontype
     * const reactiontype = await prisma.reactiontype.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends reactiontypeFindUniqueArgs>(args: SelectSubset<T, reactiontypeFindUniqueArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Reactiontype that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {reactiontypeFindUniqueOrThrowArgs} args - Arguments to find a Reactiontype
     * @example
     * // Get one Reactiontype
     * const reactiontype = await prisma.reactiontype.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends reactiontypeFindUniqueOrThrowArgs>(args: SelectSubset<T, reactiontypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reactiontype that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeFindFirstArgs} args - Arguments to find a Reactiontype
     * @example
     * // Get one Reactiontype
     * const reactiontype = await prisma.reactiontype.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends reactiontypeFindFirstArgs>(args?: SelectSubset<T, reactiontypeFindFirstArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Reactiontype that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeFindFirstOrThrowArgs} args - Arguments to find a Reactiontype
     * @example
     * // Get one Reactiontype
     * const reactiontype = await prisma.reactiontype.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends reactiontypeFindFirstOrThrowArgs>(args?: SelectSubset<T, reactiontypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Reactiontypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reactiontypes
     * const reactiontypes = await prisma.reactiontype.findMany()
     * 
     * // Get first 10 Reactiontypes
     * const reactiontypes = await prisma.reactiontype.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reactiontypeWithIdOnly = await prisma.reactiontype.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends reactiontypeFindManyArgs>(args?: SelectSubset<T, reactiontypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Reactiontype.
     * @param {reactiontypeCreateArgs} args - Arguments to create a Reactiontype.
     * @example
     * // Create one Reactiontype
     * const Reactiontype = await prisma.reactiontype.create({
     *   data: {
     *     // ... data to create a Reactiontype
     *   }
     * })
     * 
     */
    create<T extends reactiontypeCreateArgs>(args: SelectSubset<T, reactiontypeCreateArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Reactiontypes.
     * @param {reactiontypeCreateManyArgs} args - Arguments to create many Reactiontypes.
     * @example
     * // Create many Reactiontypes
     * const reactiontype = await prisma.reactiontype.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends reactiontypeCreateManyArgs>(args?: SelectSubset<T, reactiontypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Reactiontype.
     * @param {reactiontypeDeleteArgs} args - Arguments to delete one Reactiontype.
     * @example
     * // Delete one Reactiontype
     * const Reactiontype = await prisma.reactiontype.delete({
     *   where: {
     *     // ... filter to delete one Reactiontype
     *   }
     * })
     * 
     */
    delete<T extends reactiontypeDeleteArgs>(args: SelectSubset<T, reactiontypeDeleteArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Reactiontype.
     * @param {reactiontypeUpdateArgs} args - Arguments to update one Reactiontype.
     * @example
     * // Update one Reactiontype
     * const reactiontype = await prisma.reactiontype.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends reactiontypeUpdateArgs>(args: SelectSubset<T, reactiontypeUpdateArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Reactiontypes.
     * @param {reactiontypeDeleteManyArgs} args - Arguments to filter Reactiontypes to delete.
     * @example
     * // Delete a few Reactiontypes
     * const { count } = await prisma.reactiontype.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends reactiontypeDeleteManyArgs>(args?: SelectSubset<T, reactiontypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reactiontypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reactiontypes
     * const reactiontype = await prisma.reactiontype.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends reactiontypeUpdateManyArgs>(args: SelectSubset<T, reactiontypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Reactiontype.
     * @param {reactiontypeUpsertArgs} args - Arguments to update or create a Reactiontype.
     * @example
     * // Update or create a Reactiontype
     * const reactiontype = await prisma.reactiontype.upsert({
     *   create: {
     *     // ... data to create a Reactiontype
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Reactiontype we want to update
     *   }
     * })
     */
    upsert<T extends reactiontypeUpsertArgs>(args: SelectSubset<T, reactiontypeUpsertArgs<ExtArgs>>): Prisma__reactiontypeClient<$Result.GetResult<Prisma.$reactiontypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Reactiontypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeCountArgs} args - Arguments to filter Reactiontypes to count.
     * @example
     * // Count the number of Reactiontypes
     * const count = await prisma.reactiontype.count({
     *   where: {
     *     // ... the filter for the Reactiontypes we want to count
     *   }
     * })
    **/
    count<T extends reactiontypeCountArgs>(
      args?: Subset<T, reactiontypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReactiontypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Reactiontype.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReactiontypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReactiontypeAggregateArgs>(args: Subset<T, ReactiontypeAggregateArgs>): Prisma.PrismaPromise<GetReactiontypeAggregateType<T>>

    /**
     * Group by Reactiontype.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {reactiontypeGroupByArgs} args - Group by arguments.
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
      T extends reactiontypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: reactiontypeGroupByArgs['orderBy'] }
        : { orderBy?: reactiontypeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, reactiontypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReactiontypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the reactiontype model
   */
  readonly fields: reactiontypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for reactiontype.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__reactiontypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    reaction<T extends reactiontype$reactionArgs<ExtArgs> = {}>(args?: Subset<T, reactiontype$reactionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the reactiontype model
   */
  interface reactiontypeFieldRefs {
    readonly id: FieldRef<"reactiontype", 'Int'>
    readonly name: FieldRef<"reactiontype", 'String'>
  }
    

  // Custom InputTypes
  /**
   * reactiontype findUnique
   */
  export type reactiontypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter, which reactiontype to fetch.
     */
    where: reactiontypeWhereUniqueInput
  }

  /**
   * reactiontype findUniqueOrThrow
   */
  export type reactiontypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter, which reactiontype to fetch.
     */
    where: reactiontypeWhereUniqueInput
  }

  /**
   * reactiontype findFirst
   */
  export type reactiontypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter, which reactiontype to fetch.
     */
    where?: reactiontypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactiontypes to fetch.
     */
    orderBy?: reactiontypeOrderByWithRelationInput | reactiontypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reactiontypes.
     */
    cursor?: reactiontypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactiontypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactiontypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reactiontypes.
     */
    distinct?: ReactiontypeScalarFieldEnum | ReactiontypeScalarFieldEnum[]
  }

  /**
   * reactiontype findFirstOrThrow
   */
  export type reactiontypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter, which reactiontype to fetch.
     */
    where?: reactiontypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactiontypes to fetch.
     */
    orderBy?: reactiontypeOrderByWithRelationInput | reactiontypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for reactiontypes.
     */
    cursor?: reactiontypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactiontypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactiontypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of reactiontypes.
     */
    distinct?: ReactiontypeScalarFieldEnum | ReactiontypeScalarFieldEnum[]
  }

  /**
   * reactiontype findMany
   */
  export type reactiontypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter, which reactiontypes to fetch.
     */
    where?: reactiontypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of reactiontypes to fetch.
     */
    orderBy?: reactiontypeOrderByWithRelationInput | reactiontypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing reactiontypes.
     */
    cursor?: reactiontypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` reactiontypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` reactiontypes.
     */
    skip?: number
    distinct?: ReactiontypeScalarFieldEnum | ReactiontypeScalarFieldEnum[]
  }

  /**
   * reactiontype create
   */
  export type reactiontypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * The data needed to create a reactiontype.
     */
    data: XOR<reactiontypeCreateInput, reactiontypeUncheckedCreateInput>
  }

  /**
   * reactiontype createMany
   */
  export type reactiontypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many reactiontypes.
     */
    data: reactiontypeCreateManyInput | reactiontypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * reactiontype update
   */
  export type reactiontypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * The data needed to update a reactiontype.
     */
    data: XOR<reactiontypeUpdateInput, reactiontypeUncheckedUpdateInput>
    /**
     * Choose, which reactiontype to update.
     */
    where: reactiontypeWhereUniqueInput
  }

  /**
   * reactiontype updateMany
   */
  export type reactiontypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update reactiontypes.
     */
    data: XOR<reactiontypeUpdateManyMutationInput, reactiontypeUncheckedUpdateManyInput>
    /**
     * Filter which reactiontypes to update
     */
    where?: reactiontypeWhereInput
    /**
     * Limit how many reactiontypes to update.
     */
    limit?: number
  }

  /**
   * reactiontype upsert
   */
  export type reactiontypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * The filter to search for the reactiontype to update in case it exists.
     */
    where: reactiontypeWhereUniqueInput
    /**
     * In case the reactiontype found by the `where` argument doesn't exist, create a new reactiontype with this data.
     */
    create: XOR<reactiontypeCreateInput, reactiontypeUncheckedCreateInput>
    /**
     * In case the reactiontype was found with the provided `where` argument, update it with this data.
     */
    update: XOR<reactiontypeUpdateInput, reactiontypeUncheckedUpdateInput>
  }

  /**
   * reactiontype delete
   */
  export type reactiontypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
    /**
     * Filter which reactiontype to delete.
     */
    where: reactiontypeWhereUniqueInput
  }

  /**
   * reactiontype deleteMany
   */
  export type reactiontypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which reactiontypes to delete
     */
    where?: reactiontypeWhereInput
    /**
     * Limit how many reactiontypes to delete.
     */
    limit?: number
  }

  /**
   * reactiontype.reaction
   */
  export type reactiontype$reactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    where?: reactionWhereInput
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    cursor?: reactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * reactiontype without action
   */
  export type reactiontypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reactiontype
     */
    select?: reactiontypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reactiontype
     */
    omit?: reactiontypeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactiontypeInclude<ExtArgs> | null
  }


  /**
   * Model role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleAvgAggregateOutputType = {
    id: number | null
  }

  export type RoleSumAggregateOutputType = {
    id: number | null
  }

  export type RoleMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
  }

  export type RoleMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    name: number
    description: number
    _all: number
  }


  export type RoleAvgAggregateInputType = {
    id?: true
  }

  export type RoleSumAggregateInputType = {
    id?: true
  }

  export type RoleMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which role to aggregate.
     */
    where?: roleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: roleOrderByWithRelationInput | roleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: roleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type roleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: roleWhereInput
    orderBy?: roleOrderByWithAggregationInput | roleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: roleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _avg?: RoleAvgAggregateInputType
    _sum?: RoleSumAggregateInputType
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: number
    name: string
    description: string | null
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends roleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type roleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    user?: boolean | role$userArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>



  export type roleSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
  }

  export type roleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description", ExtArgs["result"]["role"]>
  export type roleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | role$userArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $rolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "role"
    objects: {
      user: Prisma.$userPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string | null
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type roleGetPayload<S extends boolean | null | undefined | roleDefaultArgs> = $Result.GetResult<Prisma.$rolePayload, S>

  type roleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<roleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface roleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['role'], meta: { name: 'role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {roleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends roleFindUniqueArgs>(args: SelectSubset<T, roleFindUniqueArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {roleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends roleFindUniqueOrThrowArgs>(args: SelectSubset<T, roleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends roleFindFirstArgs>(args?: SelectSubset<T, roleFindFirstArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends roleFindFirstOrThrowArgs>(args?: SelectSubset<T, roleFindFirstOrThrowArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends roleFindManyArgs>(args?: SelectSubset<T, roleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {roleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends roleCreateArgs>(args: SelectSubset<T, roleCreateArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {roleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends roleCreateManyArgs>(args?: SelectSubset<T, roleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Role.
     * @param {roleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends roleDeleteArgs>(args: SelectSubset<T, roleDeleteArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {roleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends roleUpdateArgs>(args: SelectSubset<T, roleUpdateArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {roleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends roleDeleteManyArgs>(args?: SelectSubset<T, roleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends roleUpdateManyArgs>(args: SelectSubset<T, roleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Role.
     * @param {roleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends roleUpsertArgs>(args: SelectSubset<T, roleUpsertArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends roleCountArgs>(
      args?: Subset<T, roleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {roleGroupByArgs} args - Group by arguments.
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
      T extends roleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: roleGroupByArgs['orderBy'] }
        : { orderBy?: roleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, roleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the role model
   */
  readonly fields: roleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__roleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends role$userArgs<ExtArgs> = {}>(args?: Subset<T, role$userArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the role model
   */
  interface roleFieldRefs {
    readonly id: FieldRef<"role", 'Int'>
    readonly name: FieldRef<"role", 'String'>
    readonly description: FieldRef<"role", 'String'>
  }
    

  // Custom InputTypes
  /**
   * role findUnique
   */
  export type roleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter, which role to fetch.
     */
    where: roleWhereUniqueInput
  }

  /**
   * role findUniqueOrThrow
   */
  export type roleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter, which role to fetch.
     */
    where: roleWhereUniqueInput
  }

  /**
   * role findFirst
   */
  export type roleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter, which role to fetch.
     */
    where?: roleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: roleOrderByWithRelationInput | roleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: roleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * role findFirstOrThrow
   */
  export type roleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter, which role to fetch.
     */
    where?: roleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: roleOrderByWithRelationInput | roleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: roleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * role findMany
   */
  export type roleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: roleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: roleOrderByWithRelationInput | roleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing roles.
     */
    cursor?: roleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * role create
   */
  export type roleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * The data needed to create a role.
     */
    data: XOR<roleCreateInput, roleUncheckedCreateInput>
  }

  /**
   * role createMany
   */
  export type roleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many roles.
     */
    data: roleCreateManyInput | roleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * role update
   */
  export type roleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * The data needed to update a role.
     */
    data: XOR<roleUpdateInput, roleUncheckedUpdateInput>
    /**
     * Choose, which role to update.
     */
    where: roleWhereUniqueInput
  }

  /**
   * role updateMany
   */
  export type roleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update roles.
     */
    data: XOR<roleUpdateManyMutationInput, roleUncheckedUpdateManyInput>
    /**
     * Filter which roles to update
     */
    where?: roleWhereInput
    /**
     * Limit how many roles to update.
     */
    limit?: number
  }

  /**
   * role upsert
   */
  export type roleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * The filter to search for the role to update in case it exists.
     */
    where: roleWhereUniqueInput
    /**
     * In case the role found by the `where` argument doesn't exist, create a new role with this data.
     */
    create: XOR<roleCreateInput, roleUncheckedCreateInput>
    /**
     * In case the role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<roleUpdateInput, roleUncheckedUpdateInput>
  }

  /**
   * role delete
   */
  export type roleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
    /**
     * Filter which role to delete.
     */
    where: roleWhereUniqueInput
  }

  /**
   * role deleteMany
   */
  export type roleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which roles to delete
     */
    where?: roleWhereInput
    /**
     * Limit how many roles to delete.
     */
    limit?: number
  }

  /**
   * role.user
   */
  export type role$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    where?: userWhereInput
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    cursor?: userWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * role without action
   */
  export type roleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role
     */
    select?: roleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role
     */
    omit?: roleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: roleInclude<ExtArgs> | null
  }


  /**
   * Model user
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    avatarUrl: string | null
    phone: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    roleId: number | null
    bio: string | null
    coverPhotoUrl: string | null
    skills: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    avatarUrl: string | null
    phone: string | null
    email: string | null
    password: string | null
    createdAt: Date | null
    roleId: number | null
    bio: string | null
    coverPhotoUrl: string | null
    skills: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    avatarUrl: number
    phone: number
    email: number
    password: number
    createdAt: number
    roleId: number
    bio: number
    coverPhotoUrl: number
    skills: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    avatarUrl?: true
    phone?: true
    email?: true
    password?: true
    createdAt?: true
    roleId?: true
    bio?: true
    coverPhotoUrl?: true
    skills?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    avatarUrl?: true
    phone?: true
    email?: true
    password?: true
    createdAt?: true
    roleId?: true
    bio?: true
    coverPhotoUrl?: true
    skills?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    avatarUrl?: true
    phone?: true
    email?: true
    password?: true
    createdAt?: true
    roleId?: true
    bio?: true
    coverPhotoUrl?: true
    skills?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user to aggregate.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type userGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: userWhereInput
    orderBy?: userOrderByWithAggregationInput | userOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: userScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string
    avatarUrl: string | null
    phone: string | null
    email: string
    password: string
    createdAt: Date
    roleId: number
    bio: string | null
    coverPhotoUrl: string | null
    skills: string | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends userGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type userSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    avatarUrl?: boolean
    phone?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    roleId?: boolean
    bio?: boolean
    coverPhotoUrl?: boolean
    skills?: boolean
    artwork?: boolean | user$artworkArgs<ExtArgs>
    comment?: boolean | user$commentArgs<ExtArgs>
    follows_follows_followerIdTouser?: boolean | user$follows_follows_followerIdTouserArgs<ExtArgs>
    follows_follows_followingIdTouser?: boolean | user$follows_follows_followingIdTouserArgs<ExtArgs>
    message_message_receiverIdTouser?: boolean | user$message_message_receiverIdTouserArgs<ExtArgs>
    message_message_senderIdTouser?: boolean | user$message_message_senderIdTouserArgs<ExtArgs>
    notification_notification_receiverIdTouser?: boolean | user$notification_notification_receiverIdTouserArgs<ExtArgs>
    notification_notification_senderIdTouser?: boolean | user$notification_notification_senderIdTouserArgs<ExtArgs>
    reaction?: boolean | user$reactionArgs<ExtArgs>
    role?: boolean | roleDefaultArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>



  export type userSelectScalar = {
    id?: boolean
    name?: boolean
    avatarUrl?: boolean
    phone?: boolean
    email?: boolean
    password?: boolean
    createdAt?: boolean
    roleId?: boolean
    bio?: boolean
    coverPhotoUrl?: boolean
    skills?: boolean
  }

  export type userOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "avatarUrl" | "phone" | "email" | "password" | "createdAt" | "roleId" | "bio" | "coverPhotoUrl" | "skills", ExtArgs["result"]["user"]>
  export type userInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artwork?: boolean | user$artworkArgs<ExtArgs>
    comment?: boolean | user$commentArgs<ExtArgs>
    follows_follows_followerIdTouser?: boolean | user$follows_follows_followerIdTouserArgs<ExtArgs>
    follows_follows_followingIdTouser?: boolean | user$follows_follows_followingIdTouserArgs<ExtArgs>
    message_message_receiverIdTouser?: boolean | user$message_message_receiverIdTouserArgs<ExtArgs>
    message_message_senderIdTouser?: boolean | user$message_message_senderIdTouserArgs<ExtArgs>
    notification_notification_receiverIdTouser?: boolean | user$notification_notification_receiverIdTouserArgs<ExtArgs>
    notification_notification_senderIdTouser?: boolean | user$notification_notification_senderIdTouserArgs<ExtArgs>
    reaction?: boolean | user$reactionArgs<ExtArgs>
    role?: boolean | roleDefaultArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $userPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user"
    objects: {
      artwork: Prisma.$artworkPayload<ExtArgs>[]
      comment: Prisma.$commentPayload<ExtArgs>[]
      follows_follows_followerIdTouser: Prisma.$followsPayload<ExtArgs>[]
      follows_follows_followingIdTouser: Prisma.$followsPayload<ExtArgs>[]
      message_message_receiverIdTouser: Prisma.$messagePayload<ExtArgs>[]
      message_message_senderIdTouser: Prisma.$messagePayload<ExtArgs>[]
      notification_notification_receiverIdTouser: Prisma.$notificationPayload<ExtArgs>[]
      notification_notification_senderIdTouser: Prisma.$notificationPayload<ExtArgs>[]
      reaction: Prisma.$reactionPayload<ExtArgs>[]
      role: Prisma.$rolePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      avatarUrl: string | null
      phone: string | null
      email: string
      password: string
      createdAt: Date
      roleId: number
      bio: string | null
      coverPhotoUrl: string | null
      skills: string | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type userGetPayload<S extends boolean | null | undefined | userDefaultArgs> = $Result.GetResult<Prisma.$userPayload, S>

  type userCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface userDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user'], meta: { name: 'user' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {userFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends userFindUniqueArgs>(args: SelectSubset<T, userFindUniqueArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {userFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends userFindUniqueOrThrowArgs>(args: SelectSubset<T, userFindUniqueOrThrowArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends userFindFirstArgs>(args?: SelectSubset<T, userFindFirstArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends userFindFirstOrThrowArgs>(args?: SelectSubset<T, userFindFirstOrThrowArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends userFindManyArgs>(args?: SelectSubset<T, userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {userCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends userCreateArgs>(args: SelectSubset<T, userCreateArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {userCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends userCreateManyArgs>(args?: SelectSubset<T, userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {userDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends userDeleteArgs>(args: SelectSubset<T, userDeleteArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {userUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends userUpdateArgs>(args: SelectSubset<T, userUpdateArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {userDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends userDeleteManyArgs>(args?: SelectSubset<T, userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends userUpdateManyArgs>(args: SelectSubset<T, userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {userUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends userUpsertArgs>(args: SelectSubset<T, userUpsertArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends userCountArgs>(
      args?: Subset<T, userCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userGroupByArgs} args - Group by arguments.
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
      T extends userGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: userGroupByArgs['orderBy'] }
        : { orderBy?: userGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user model
   */
  readonly fields: userFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__userClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artwork<T extends user$artworkArgs<ExtArgs> = {}>(args?: Subset<T, user$artworkArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$artworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    comment<T extends user$commentArgs<ExtArgs> = {}>(args?: Subset<T, user$commentArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$commentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    follows_follows_followerIdTouser<T extends user$follows_follows_followerIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$follows_follows_followerIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    follows_follows_followingIdTouser<T extends user$follows_follows_followingIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$follows_follows_followingIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    message_message_receiverIdTouser<T extends user$message_message_receiverIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$message_message_receiverIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    message_message_senderIdTouser<T extends user$message_message_senderIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$message_message_senderIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$messagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notification_notification_receiverIdTouser<T extends user$notification_notification_receiverIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$notification_notification_receiverIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    notification_notification_senderIdTouser<T extends user$notification_notification_senderIdTouserArgs<ExtArgs> = {}>(args?: Subset<T, user$notification_notification_senderIdTouserArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$notificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    reaction<T extends user$reactionArgs<ExtArgs> = {}>(args?: Subset<T, user$reactionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$reactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    role<T extends roleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, roleDefaultArgs<ExtArgs>>): Prisma__roleClient<$Result.GetResult<Prisma.$rolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the user model
   */
  interface userFieldRefs {
    readonly id: FieldRef<"user", 'Int'>
    readonly name: FieldRef<"user", 'String'>
    readonly avatarUrl: FieldRef<"user", 'String'>
    readonly phone: FieldRef<"user", 'String'>
    readonly email: FieldRef<"user", 'String'>
    readonly password: FieldRef<"user", 'String'>
    readonly createdAt: FieldRef<"user", 'DateTime'>
    readonly roleId: FieldRef<"user", 'Int'>
    readonly bio: FieldRef<"user", 'String'>
    readonly coverPhotoUrl: FieldRef<"user", 'String'>
    readonly skills: FieldRef<"user", 'String'>
  }
    

  // Custom InputTypes
  /**
   * user findUnique
   */
  export type userFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where: userWhereUniqueInput
  }

  /**
   * user findUniqueOrThrow
   */
  export type userFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where: userWhereUniqueInput
  }

  /**
   * user findFirst
   */
  export type userFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user findFirstOrThrow
   */
  export type userFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user findMany
   */
  export type userFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user create
   */
  export type userCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The data needed to create a user.
     */
    data: XOR<userCreateInput, userUncheckedCreateInput>
  }

  /**
   * user createMany
   */
  export type userCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users.
     */
    data: userCreateManyInput | userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user update
   */
  export type userUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The data needed to update a user.
     */
    data: XOR<userUpdateInput, userUncheckedUpdateInput>
    /**
     * Choose, which user to update.
     */
    where: userWhereUniqueInput
  }

  /**
   * user updateMany
   */
  export type userUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users.
     */
    data: XOR<userUpdateManyMutationInput, userUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: userWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
  }

  /**
   * user upsert
   */
  export type userUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The filter to search for the user to update in case it exists.
     */
    where: userWhereUniqueInput
    /**
     * In case the user found by the `where` argument doesn't exist, create a new user with this data.
     */
    create: XOR<userCreateInput, userUncheckedCreateInput>
    /**
     * In case the user was found with the provided `where` argument, update it with this data.
     */
    update: XOR<userUpdateInput, userUncheckedUpdateInput>
  }

  /**
   * user delete
   */
  export type userDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter which user to delete.
     */
    where: userWhereUniqueInput
  }

  /**
   * user deleteMany
   */
  export type userDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to delete
     */
    where?: userWhereInput
    /**
     * Limit how many users to delete.
     */
    limit?: number
  }

  /**
   * user.artwork
   */
  export type user$artworkArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the artwork
     */
    select?: artworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the artwork
     */
    omit?: artworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: artworkInclude<ExtArgs> | null
    where?: artworkWhereInput
    orderBy?: artworkOrderByWithRelationInput | artworkOrderByWithRelationInput[]
    cursor?: artworkWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtworkScalarFieldEnum | ArtworkScalarFieldEnum[]
  }

  /**
   * user.comment
   */
  export type user$commentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the comment
     */
    select?: commentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the comment
     */
    omit?: commentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: commentInclude<ExtArgs> | null
    where?: commentWhereInput
    orderBy?: commentOrderByWithRelationInput | commentOrderByWithRelationInput[]
    cursor?: commentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommentScalarFieldEnum | CommentScalarFieldEnum[]
  }

  /**
   * user.follows_follows_followerIdTouser
   */
  export type user$follows_follows_followerIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    where?: followsWhereInput
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    cursor?: followsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FollowsScalarFieldEnum | FollowsScalarFieldEnum[]
  }

  /**
   * user.follows_follows_followingIdTouser
   */
  export type user$follows_follows_followingIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the follows
     */
    select?: followsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the follows
     */
    omit?: followsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: followsInclude<ExtArgs> | null
    where?: followsWhereInput
    orderBy?: followsOrderByWithRelationInput | followsOrderByWithRelationInput[]
    cursor?: followsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FollowsScalarFieldEnum | FollowsScalarFieldEnum[]
  }

  /**
   * user.message_message_receiverIdTouser
   */
  export type user$message_message_receiverIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    where?: messageWhereInput
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    cursor?: messageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * user.message_message_senderIdTouser
   */
  export type user$message_message_senderIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the message
     */
    select?: messageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the message
     */
    omit?: messageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: messageInclude<ExtArgs> | null
    where?: messageWhereInput
    orderBy?: messageOrderByWithRelationInput | messageOrderByWithRelationInput[]
    cursor?: messageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageScalarFieldEnum | MessageScalarFieldEnum[]
  }

  /**
   * user.notification_notification_receiverIdTouser
   */
  export type user$notification_notification_receiverIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    where?: notificationWhereInput
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    cursor?: notificationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * user.notification_notification_senderIdTouser
   */
  export type user$notification_notification_senderIdTouserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the notification
     */
    select?: notificationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the notification
     */
    omit?: notificationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: notificationInclude<ExtArgs> | null
    where?: notificationWhereInput
    orderBy?: notificationOrderByWithRelationInput | notificationOrderByWithRelationInput[]
    cursor?: notificationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NotificationScalarFieldEnum | NotificationScalarFieldEnum[]
  }

  /**
   * user.reaction
   */
  export type user$reactionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the reaction
     */
    select?: reactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the reaction
     */
    omit?: reactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: reactionInclude<ExtArgs> | null
    where?: reactionWhereInput
    orderBy?: reactionOrderByWithRelationInput | reactionOrderByWithRelationInput[]
    cursor?: reactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReactionScalarFieldEnum | ReactionScalarFieldEnum[]
  }

  /**
   * user without action
   */
  export type userDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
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


  export const ArtworkScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    price: 'price',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    dimensions: 'dimensions',
    imageUrls: 'imageUrls',
    authorId: 'authorId',
    categoryId: 'categoryId',
    views: 'views'
  };

  export type ArtworkScalarFieldEnum = (typeof ArtworkScalarFieldEnum)[keyof typeof ArtworkScalarFieldEnum]


  export const ArtworkhashtagScalarFieldEnum: {
    artworkId: 'artworkId',
    hashtagId: 'hashtagId'
  };

  export type ArtworkhashtagScalarFieldEnum = (typeof ArtworkhashtagScalarFieldEnum)[keyof typeof ArtworkhashtagScalarFieldEnum]


  export const CategoryScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum]


  export const CommentScalarFieldEnum: {
    id: 'id',
    content: 'content',
    image_user: 'image_user',
    parentId: 'parentId',
    authorId: 'authorId',
    artworkId: 'artworkId',
    createdAt: 'createdAt',
    name_user: 'name_user',
    isDeleted: 'isDeleted'
  };

  export type CommentScalarFieldEnum = (typeof CommentScalarFieldEnum)[keyof typeof CommentScalarFieldEnum]


  export const FollowsScalarFieldEnum: {
    followerId: 'followerId',
    followingId: 'followingId'
  };

  export type FollowsScalarFieldEnum = (typeof FollowsScalarFieldEnum)[keyof typeof FollowsScalarFieldEnum]


  export const HashtagScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type HashtagScalarFieldEnum = (typeof HashtagScalarFieldEnum)[keyof typeof HashtagScalarFieldEnum]


  export const MessageScalarFieldEnum: {
    id: 'id',
    content: 'content',
    createdAt: 'createdAt',
    senderId: 'senderId',
    receiverId: 'receiverId',
    read: 'read'
  };

  export type MessageScalarFieldEnum = (typeof MessageScalarFieldEnum)[keyof typeof MessageScalarFieldEnum]


  export const NotificationScalarFieldEnum: {
    id: 'id',
    receiverId: 'receiverId',
    senderId: 'senderId',
    type: 'type',
    entityId: 'entityId',
    read: 'read',
    createdAt: 'createdAt',
    title: 'title',
    message: 'message'
  };

  export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum]


  export const ReactionScalarFieldEnum: {
    userId: 'userId',
    artworkId: 'artworkId',
    reactionTypeId: 'reactionTypeId',
    createdAt: 'createdAt'
  };

  export type ReactionScalarFieldEnum = (typeof ReactionScalarFieldEnum)[keyof typeof ReactionScalarFieldEnum]


  export const ReactiontypeScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type ReactiontypeScalarFieldEnum = (typeof ReactiontypeScalarFieldEnum)[keyof typeof ReactiontypeScalarFieldEnum]


  export const RoleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    avatarUrl: 'avatarUrl',
    phone: 'phone',
    email: 'email',
    password: 'password',
    createdAt: 'createdAt',
    roleId: 'roleId',
    bio: 'bio',
    coverPhotoUrl: 'coverPhotoUrl',
    skills: 'skills'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const artworkOrderByRelevanceFieldEnum: {
    title: 'title',
    description: 'description',
    status: 'status',
    dimensions: 'dimensions',
    imageUrls: 'imageUrls'
  };

  export type artworkOrderByRelevanceFieldEnum = (typeof artworkOrderByRelevanceFieldEnum)[keyof typeof artworkOrderByRelevanceFieldEnum]


  export const categoryOrderByRelevanceFieldEnum: {
    name: 'name'
  };

  export type categoryOrderByRelevanceFieldEnum = (typeof categoryOrderByRelevanceFieldEnum)[keyof typeof categoryOrderByRelevanceFieldEnum]


  export const commentOrderByRelevanceFieldEnum: {
    content: 'content',
    image_user: 'image_user',
    name_user: 'name_user'
  };

  export type commentOrderByRelevanceFieldEnum = (typeof commentOrderByRelevanceFieldEnum)[keyof typeof commentOrderByRelevanceFieldEnum]


  export const hashtagOrderByRelevanceFieldEnum: {
    name: 'name'
  };

  export type hashtagOrderByRelevanceFieldEnum = (typeof hashtagOrderByRelevanceFieldEnum)[keyof typeof hashtagOrderByRelevanceFieldEnum]


  export const messageOrderByRelevanceFieldEnum: {
    content: 'content'
  };

  export type messageOrderByRelevanceFieldEnum = (typeof messageOrderByRelevanceFieldEnum)[keyof typeof messageOrderByRelevanceFieldEnum]


  export const notificationOrderByRelevanceFieldEnum: {
    type: 'type',
    title: 'title',
    message: 'message'
  };

  export type notificationOrderByRelevanceFieldEnum = (typeof notificationOrderByRelevanceFieldEnum)[keyof typeof notificationOrderByRelevanceFieldEnum]


  export const reactiontypeOrderByRelevanceFieldEnum: {
    name: 'name'
  };

  export type reactiontypeOrderByRelevanceFieldEnum = (typeof reactiontypeOrderByRelevanceFieldEnum)[keyof typeof reactiontypeOrderByRelevanceFieldEnum]


  export const roleOrderByRelevanceFieldEnum: {
    name: 'name',
    description: 'description'
  };

  export type roleOrderByRelevanceFieldEnum = (typeof roleOrderByRelevanceFieldEnum)[keyof typeof roleOrderByRelevanceFieldEnum]


  export const userOrderByRelevanceFieldEnum: {
    name: 'name',
    avatarUrl: 'avatarUrl',
    phone: 'phone',
    email: 'email',
    password: 'password',
    bio: 'bio',
    coverPhotoUrl: 'coverPhotoUrl',
    skills: 'skills'
  };

  export type userOrderByRelevanceFieldEnum = (typeof userOrderByRelevanceFieldEnum)[keyof typeof userOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type artworkWhereInput = {
    AND?: artworkWhereInput | artworkWhereInput[]
    OR?: artworkWhereInput[]
    NOT?: artworkWhereInput | artworkWhereInput[]
    id?: IntFilter<"artwork"> | number
    title?: StringFilter<"artwork"> | string
    description?: StringNullableFilter<"artwork"> | string | null
    price?: FloatNullableFilter<"artwork"> | number | null
    status?: StringFilter<"artwork"> | string
    createdAt?: DateTimeFilter<"artwork"> | Date | string
    updatedAt?: DateTimeFilter<"artwork"> | Date | string
    dimensions?: StringNullableFilter<"artwork"> | string | null
    imageUrls?: StringFilter<"artwork"> | string
    authorId?: IntFilter<"artwork"> | number
    categoryId?: IntFilter<"artwork"> | number
    views?: IntFilter<"artwork"> | number
    user?: XOR<UserScalarRelationFilter, userWhereInput>
    category?: XOR<CategoryScalarRelationFilter, categoryWhereInput>
    artworkhashtag?: ArtworkhashtagListRelationFilter
    comment?: CommentListRelationFilter
    reaction?: ReactionListRelationFilter
  }

  export type artworkOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dimensions?: SortOrderInput | SortOrder
    imageUrls?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
    user?: userOrderByWithRelationInput
    category?: categoryOrderByWithRelationInput
    artworkhashtag?: artworkhashtagOrderByRelationAggregateInput
    comment?: commentOrderByRelationAggregateInput
    reaction?: reactionOrderByRelationAggregateInput
    _relevance?: artworkOrderByRelevanceInput
  }

  export type artworkWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: artworkWhereInput | artworkWhereInput[]
    OR?: artworkWhereInput[]
    NOT?: artworkWhereInput | artworkWhereInput[]
    title?: StringFilter<"artwork"> | string
    description?: StringNullableFilter<"artwork"> | string | null
    price?: FloatNullableFilter<"artwork"> | number | null
    status?: StringFilter<"artwork"> | string
    createdAt?: DateTimeFilter<"artwork"> | Date | string
    updatedAt?: DateTimeFilter<"artwork"> | Date | string
    dimensions?: StringNullableFilter<"artwork"> | string | null
    imageUrls?: StringFilter<"artwork"> | string
    authorId?: IntFilter<"artwork"> | number
    categoryId?: IntFilter<"artwork"> | number
    views?: IntFilter<"artwork"> | number
    user?: XOR<UserScalarRelationFilter, userWhereInput>
    category?: XOR<CategoryScalarRelationFilter, categoryWhereInput>
    artworkhashtag?: ArtworkhashtagListRelationFilter
    comment?: CommentListRelationFilter
    reaction?: ReactionListRelationFilter
  }, "id">

  export type artworkOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    price?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dimensions?: SortOrderInput | SortOrder
    imageUrls?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
    _count?: artworkCountOrderByAggregateInput
    _avg?: artworkAvgOrderByAggregateInput
    _max?: artworkMaxOrderByAggregateInput
    _min?: artworkMinOrderByAggregateInput
    _sum?: artworkSumOrderByAggregateInput
  }

  export type artworkScalarWhereWithAggregatesInput = {
    AND?: artworkScalarWhereWithAggregatesInput | artworkScalarWhereWithAggregatesInput[]
    OR?: artworkScalarWhereWithAggregatesInput[]
    NOT?: artworkScalarWhereWithAggregatesInput | artworkScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"artwork"> | number
    title?: StringWithAggregatesFilter<"artwork"> | string
    description?: StringNullableWithAggregatesFilter<"artwork"> | string | null
    price?: FloatNullableWithAggregatesFilter<"artwork"> | number | null
    status?: StringWithAggregatesFilter<"artwork"> | string
    createdAt?: DateTimeWithAggregatesFilter<"artwork"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"artwork"> | Date | string
    dimensions?: StringNullableWithAggregatesFilter<"artwork"> | string | null
    imageUrls?: StringWithAggregatesFilter<"artwork"> | string
    authorId?: IntWithAggregatesFilter<"artwork"> | number
    categoryId?: IntWithAggregatesFilter<"artwork"> | number
    views?: IntWithAggregatesFilter<"artwork"> | number
  }

  export type artworkhashtagWhereInput = {
    AND?: artworkhashtagWhereInput | artworkhashtagWhereInput[]
    OR?: artworkhashtagWhereInput[]
    NOT?: artworkhashtagWhereInput | artworkhashtagWhereInput[]
    artworkId?: IntFilter<"artworkhashtag"> | number
    hashtagId?: IntFilter<"artworkhashtag"> | number
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    hashtag?: XOR<HashtagScalarRelationFilter, hashtagWhereInput>
  }

  export type artworkhashtagOrderByWithRelationInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
    artwork?: artworkOrderByWithRelationInput
    hashtag?: hashtagOrderByWithRelationInput
  }

  export type artworkhashtagWhereUniqueInput = Prisma.AtLeast<{
    artworkId_hashtagId?: artworkhashtagArtworkIdHashtagIdCompoundUniqueInput
    AND?: artworkhashtagWhereInput | artworkhashtagWhereInput[]
    OR?: artworkhashtagWhereInput[]
    NOT?: artworkhashtagWhereInput | artworkhashtagWhereInput[]
    artworkId?: IntFilter<"artworkhashtag"> | number
    hashtagId?: IntFilter<"artworkhashtag"> | number
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    hashtag?: XOR<HashtagScalarRelationFilter, hashtagWhereInput>
  }, "artworkId_hashtagId">

  export type artworkhashtagOrderByWithAggregationInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
    _count?: artworkhashtagCountOrderByAggregateInput
    _avg?: artworkhashtagAvgOrderByAggregateInput
    _max?: artworkhashtagMaxOrderByAggregateInput
    _min?: artworkhashtagMinOrderByAggregateInput
    _sum?: artworkhashtagSumOrderByAggregateInput
  }

  export type artworkhashtagScalarWhereWithAggregatesInput = {
    AND?: artworkhashtagScalarWhereWithAggregatesInput | artworkhashtagScalarWhereWithAggregatesInput[]
    OR?: artworkhashtagScalarWhereWithAggregatesInput[]
    NOT?: artworkhashtagScalarWhereWithAggregatesInput | artworkhashtagScalarWhereWithAggregatesInput[]
    artworkId?: IntWithAggregatesFilter<"artworkhashtag"> | number
    hashtagId?: IntWithAggregatesFilter<"artworkhashtag"> | number
  }

  export type categoryWhereInput = {
    AND?: categoryWhereInput | categoryWhereInput[]
    OR?: categoryWhereInput[]
    NOT?: categoryWhereInput | categoryWhereInput[]
    id?: IntFilter<"category"> | number
    name?: StringFilter<"category"> | string
    artwork?: ArtworkListRelationFilter
  }

  export type categoryOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    artwork?: artworkOrderByRelationAggregateInput
    _relevance?: categoryOrderByRelevanceInput
  }

  export type categoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: categoryWhereInput | categoryWhereInput[]
    OR?: categoryWhereInput[]
    NOT?: categoryWhereInput | categoryWhereInput[]
    artwork?: ArtworkListRelationFilter
  }, "id" | "name">

  export type categoryOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: categoryCountOrderByAggregateInput
    _avg?: categoryAvgOrderByAggregateInput
    _max?: categoryMaxOrderByAggregateInput
    _min?: categoryMinOrderByAggregateInput
    _sum?: categorySumOrderByAggregateInput
  }

  export type categoryScalarWhereWithAggregatesInput = {
    AND?: categoryScalarWhereWithAggregatesInput | categoryScalarWhereWithAggregatesInput[]
    OR?: categoryScalarWhereWithAggregatesInput[]
    NOT?: categoryScalarWhereWithAggregatesInput | categoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"category"> | number
    name?: StringWithAggregatesFilter<"category"> | string
  }

  export type commentWhereInput = {
    AND?: commentWhereInput | commentWhereInput[]
    OR?: commentWhereInput[]
    NOT?: commentWhereInput | commentWhereInput[]
    id?: IntFilter<"comment"> | number
    content?: StringFilter<"comment"> | string
    image_user?: StringFilter<"comment"> | string
    parentId?: IntFilter<"comment"> | number
    authorId?: IntFilter<"comment"> | number
    artworkId?: IntFilter<"comment"> | number
    createdAt?: DateTimeFilter<"comment"> | Date | string
    name_user?: StringFilter<"comment"> | string
    isDeleted?: BoolFilter<"comment"> | boolean
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    user?: XOR<UserScalarRelationFilter, userWhereInput>
  }

  export type commentOrderByWithRelationInput = {
    id?: SortOrder
    content?: SortOrder
    image_user?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    name_user?: SortOrder
    isDeleted?: SortOrder
    artwork?: artworkOrderByWithRelationInput
    user?: userOrderByWithRelationInput
    _relevance?: commentOrderByRelevanceInput
  }

  export type commentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: commentWhereInput | commentWhereInput[]
    OR?: commentWhereInput[]
    NOT?: commentWhereInput | commentWhereInput[]
    content?: StringFilter<"comment"> | string
    image_user?: StringFilter<"comment"> | string
    parentId?: IntFilter<"comment"> | number
    authorId?: IntFilter<"comment"> | number
    artworkId?: IntFilter<"comment"> | number
    createdAt?: DateTimeFilter<"comment"> | Date | string
    name_user?: StringFilter<"comment"> | string
    isDeleted?: BoolFilter<"comment"> | boolean
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    user?: XOR<UserScalarRelationFilter, userWhereInput>
  }, "id">

  export type commentOrderByWithAggregationInput = {
    id?: SortOrder
    content?: SortOrder
    image_user?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    name_user?: SortOrder
    isDeleted?: SortOrder
    _count?: commentCountOrderByAggregateInput
    _avg?: commentAvgOrderByAggregateInput
    _max?: commentMaxOrderByAggregateInput
    _min?: commentMinOrderByAggregateInput
    _sum?: commentSumOrderByAggregateInput
  }

  export type commentScalarWhereWithAggregatesInput = {
    AND?: commentScalarWhereWithAggregatesInput | commentScalarWhereWithAggregatesInput[]
    OR?: commentScalarWhereWithAggregatesInput[]
    NOT?: commentScalarWhereWithAggregatesInput | commentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"comment"> | number
    content?: StringWithAggregatesFilter<"comment"> | string
    image_user?: StringWithAggregatesFilter<"comment"> | string
    parentId?: IntWithAggregatesFilter<"comment"> | number
    authorId?: IntWithAggregatesFilter<"comment"> | number
    artworkId?: IntWithAggregatesFilter<"comment"> | number
    createdAt?: DateTimeWithAggregatesFilter<"comment"> | Date | string
    name_user?: StringWithAggregatesFilter<"comment"> | string
    isDeleted?: BoolWithAggregatesFilter<"comment"> | boolean
  }

  export type followsWhereInput = {
    AND?: followsWhereInput | followsWhereInput[]
    OR?: followsWhereInput[]
    NOT?: followsWhereInput | followsWhereInput[]
    followerId?: IntFilter<"follows"> | number
    followingId?: IntFilter<"follows"> | number
    user_follows_followerIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_follows_followingIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }

  export type followsOrderByWithRelationInput = {
    followerId?: SortOrder
    followingId?: SortOrder
    user_follows_followerIdTouser?: userOrderByWithRelationInput
    user_follows_followingIdTouser?: userOrderByWithRelationInput
  }

  export type followsWhereUniqueInput = Prisma.AtLeast<{
    followerId_followingId?: followsFollowerIdFollowingIdCompoundUniqueInput
    AND?: followsWhereInput | followsWhereInput[]
    OR?: followsWhereInput[]
    NOT?: followsWhereInput | followsWhereInput[]
    followerId?: IntFilter<"follows"> | number
    followingId?: IntFilter<"follows"> | number
    user_follows_followerIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_follows_followingIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }, "followerId_followingId">

  export type followsOrderByWithAggregationInput = {
    followerId?: SortOrder
    followingId?: SortOrder
    _count?: followsCountOrderByAggregateInput
    _avg?: followsAvgOrderByAggregateInput
    _max?: followsMaxOrderByAggregateInput
    _min?: followsMinOrderByAggregateInput
    _sum?: followsSumOrderByAggregateInput
  }

  export type followsScalarWhereWithAggregatesInput = {
    AND?: followsScalarWhereWithAggregatesInput | followsScalarWhereWithAggregatesInput[]
    OR?: followsScalarWhereWithAggregatesInput[]
    NOT?: followsScalarWhereWithAggregatesInput | followsScalarWhereWithAggregatesInput[]
    followerId?: IntWithAggregatesFilter<"follows"> | number
    followingId?: IntWithAggregatesFilter<"follows"> | number
  }

  export type hashtagWhereInput = {
    AND?: hashtagWhereInput | hashtagWhereInput[]
    OR?: hashtagWhereInput[]
    NOT?: hashtagWhereInput | hashtagWhereInput[]
    id?: IntFilter<"hashtag"> | number
    name?: StringFilter<"hashtag"> | string
    artworkhashtag?: ArtworkhashtagListRelationFilter
  }

  export type hashtagOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    artworkhashtag?: artworkhashtagOrderByRelationAggregateInput
    _relevance?: hashtagOrderByRelevanceInput
  }

  export type hashtagWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: hashtagWhereInput | hashtagWhereInput[]
    OR?: hashtagWhereInput[]
    NOT?: hashtagWhereInput | hashtagWhereInput[]
    artworkhashtag?: ArtworkhashtagListRelationFilter
  }, "id" | "name">

  export type hashtagOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: hashtagCountOrderByAggregateInput
    _avg?: hashtagAvgOrderByAggregateInput
    _max?: hashtagMaxOrderByAggregateInput
    _min?: hashtagMinOrderByAggregateInput
    _sum?: hashtagSumOrderByAggregateInput
  }

  export type hashtagScalarWhereWithAggregatesInput = {
    AND?: hashtagScalarWhereWithAggregatesInput | hashtagScalarWhereWithAggregatesInput[]
    OR?: hashtagScalarWhereWithAggregatesInput[]
    NOT?: hashtagScalarWhereWithAggregatesInput | hashtagScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"hashtag"> | number
    name?: StringWithAggregatesFilter<"hashtag"> | string
  }

  export type messageWhereInput = {
    AND?: messageWhereInput | messageWhereInput[]
    OR?: messageWhereInput[]
    NOT?: messageWhereInput | messageWhereInput[]
    id?: IntFilter<"message"> | number
    content?: StringFilter<"message"> | string
    createdAt?: DateTimeFilter<"message"> | Date | string
    senderId?: IntFilter<"message"> | number
    receiverId?: IntFilter<"message"> | number
    read?: BoolFilter<"message"> | boolean
    user_message_receiverIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_message_senderIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }

  export type messageOrderByWithRelationInput = {
    id?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    read?: SortOrder
    user_message_receiverIdTouser?: userOrderByWithRelationInput
    user_message_senderIdTouser?: userOrderByWithRelationInput
    _relevance?: messageOrderByRelevanceInput
  }

  export type messageWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: messageWhereInput | messageWhereInput[]
    OR?: messageWhereInput[]
    NOT?: messageWhereInput | messageWhereInput[]
    content?: StringFilter<"message"> | string
    createdAt?: DateTimeFilter<"message"> | Date | string
    senderId?: IntFilter<"message"> | number
    receiverId?: IntFilter<"message"> | number
    read?: BoolFilter<"message"> | boolean
    user_message_receiverIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_message_senderIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }, "id">

  export type messageOrderByWithAggregationInput = {
    id?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    read?: SortOrder
    _count?: messageCountOrderByAggregateInput
    _avg?: messageAvgOrderByAggregateInput
    _max?: messageMaxOrderByAggregateInput
    _min?: messageMinOrderByAggregateInput
    _sum?: messageSumOrderByAggregateInput
  }

  export type messageScalarWhereWithAggregatesInput = {
    AND?: messageScalarWhereWithAggregatesInput | messageScalarWhereWithAggregatesInput[]
    OR?: messageScalarWhereWithAggregatesInput[]
    NOT?: messageScalarWhereWithAggregatesInput | messageScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"message"> | number
    content?: StringWithAggregatesFilter<"message"> | string
    createdAt?: DateTimeWithAggregatesFilter<"message"> | Date | string
    senderId?: IntWithAggregatesFilter<"message"> | number
    receiverId?: IntWithAggregatesFilter<"message"> | number
    read?: BoolWithAggregatesFilter<"message"> | boolean
  }

  export type notificationWhereInput = {
    AND?: notificationWhereInput | notificationWhereInput[]
    OR?: notificationWhereInput[]
    NOT?: notificationWhereInput | notificationWhereInput[]
    id?: IntFilter<"notification"> | number
    receiverId?: IntFilter<"notification"> | number
    senderId?: IntFilter<"notification"> | number
    type?: StringFilter<"notification"> | string
    entityId?: IntNullableFilter<"notification"> | number | null
    read?: BoolFilter<"notification"> | boolean
    createdAt?: DateTimeFilter<"notification"> | Date | string
    title?: StringFilter<"notification"> | string
    message?: StringFilter<"notification"> | string
    user_notification_receiverIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_notification_senderIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }

  export type notificationOrderByWithRelationInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    type?: SortOrder
    entityId?: SortOrderInput | SortOrder
    read?: SortOrder
    createdAt?: SortOrder
    title?: SortOrder
    message?: SortOrder
    user_notification_receiverIdTouser?: userOrderByWithRelationInput
    user_notification_senderIdTouser?: userOrderByWithRelationInput
    _relevance?: notificationOrderByRelevanceInput
  }

  export type notificationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: notificationWhereInput | notificationWhereInput[]
    OR?: notificationWhereInput[]
    NOT?: notificationWhereInput | notificationWhereInput[]
    receiverId?: IntFilter<"notification"> | number
    senderId?: IntFilter<"notification"> | number
    type?: StringFilter<"notification"> | string
    entityId?: IntNullableFilter<"notification"> | number | null
    read?: BoolFilter<"notification"> | boolean
    createdAt?: DateTimeFilter<"notification"> | Date | string
    title?: StringFilter<"notification"> | string
    message?: StringFilter<"notification"> | string
    user_notification_receiverIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
    user_notification_senderIdTouser?: XOR<UserScalarRelationFilter, userWhereInput>
  }, "id">

  export type notificationOrderByWithAggregationInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    type?: SortOrder
    entityId?: SortOrderInput | SortOrder
    read?: SortOrder
    createdAt?: SortOrder
    title?: SortOrder
    message?: SortOrder
    _count?: notificationCountOrderByAggregateInput
    _avg?: notificationAvgOrderByAggregateInput
    _max?: notificationMaxOrderByAggregateInput
    _min?: notificationMinOrderByAggregateInput
    _sum?: notificationSumOrderByAggregateInput
  }

  export type notificationScalarWhereWithAggregatesInput = {
    AND?: notificationScalarWhereWithAggregatesInput | notificationScalarWhereWithAggregatesInput[]
    OR?: notificationScalarWhereWithAggregatesInput[]
    NOT?: notificationScalarWhereWithAggregatesInput | notificationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"notification"> | number
    receiverId?: IntWithAggregatesFilter<"notification"> | number
    senderId?: IntWithAggregatesFilter<"notification"> | number
    type?: StringWithAggregatesFilter<"notification"> | string
    entityId?: IntNullableWithAggregatesFilter<"notification"> | number | null
    read?: BoolWithAggregatesFilter<"notification"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"notification"> | Date | string
    title?: StringWithAggregatesFilter<"notification"> | string
    message?: StringWithAggregatesFilter<"notification"> | string
  }

  export type reactionWhereInput = {
    AND?: reactionWhereInput | reactionWhereInput[]
    OR?: reactionWhereInput[]
    NOT?: reactionWhereInput | reactionWhereInput[]
    userId?: IntFilter<"reaction"> | number
    artworkId?: IntFilter<"reaction"> | number
    reactionTypeId?: IntFilter<"reaction"> | number
    createdAt?: DateTimeFilter<"reaction"> | Date | string
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    reactiontype?: XOR<ReactiontypeScalarRelationFilter, reactiontypeWhereInput>
    user?: XOR<UserScalarRelationFilter, userWhereInput>
  }

  export type reactionOrderByWithRelationInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
    createdAt?: SortOrder
    artwork?: artworkOrderByWithRelationInput
    reactiontype?: reactiontypeOrderByWithRelationInput
    user?: userOrderByWithRelationInput
  }

  export type reactionWhereUniqueInput = Prisma.AtLeast<{
    userId_artworkId?: reactionUserIdArtworkIdCompoundUniqueInput
    AND?: reactionWhereInput | reactionWhereInput[]
    OR?: reactionWhereInput[]
    NOT?: reactionWhereInput | reactionWhereInput[]
    userId?: IntFilter<"reaction"> | number
    artworkId?: IntFilter<"reaction"> | number
    reactionTypeId?: IntFilter<"reaction"> | number
    createdAt?: DateTimeFilter<"reaction"> | Date | string
    artwork?: XOR<ArtworkScalarRelationFilter, artworkWhereInput>
    reactiontype?: XOR<ReactiontypeScalarRelationFilter, reactiontypeWhereInput>
    user?: XOR<UserScalarRelationFilter, userWhereInput>
  }, "userId_artworkId">

  export type reactionOrderByWithAggregationInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
    createdAt?: SortOrder
    _count?: reactionCountOrderByAggregateInput
    _avg?: reactionAvgOrderByAggregateInput
    _max?: reactionMaxOrderByAggregateInput
    _min?: reactionMinOrderByAggregateInput
    _sum?: reactionSumOrderByAggregateInput
  }

  export type reactionScalarWhereWithAggregatesInput = {
    AND?: reactionScalarWhereWithAggregatesInput | reactionScalarWhereWithAggregatesInput[]
    OR?: reactionScalarWhereWithAggregatesInput[]
    NOT?: reactionScalarWhereWithAggregatesInput | reactionScalarWhereWithAggregatesInput[]
    userId?: IntWithAggregatesFilter<"reaction"> | number
    artworkId?: IntWithAggregatesFilter<"reaction"> | number
    reactionTypeId?: IntWithAggregatesFilter<"reaction"> | number
    createdAt?: DateTimeWithAggregatesFilter<"reaction"> | Date | string
  }

  export type reactiontypeWhereInput = {
    AND?: reactiontypeWhereInput | reactiontypeWhereInput[]
    OR?: reactiontypeWhereInput[]
    NOT?: reactiontypeWhereInput | reactiontypeWhereInput[]
    id?: IntFilter<"reactiontype"> | number
    name?: StringFilter<"reactiontype"> | string
    reaction?: ReactionListRelationFilter
  }

  export type reactiontypeOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    reaction?: reactionOrderByRelationAggregateInput
    _relevance?: reactiontypeOrderByRelevanceInput
  }

  export type reactiontypeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: reactiontypeWhereInput | reactiontypeWhereInput[]
    OR?: reactiontypeWhereInput[]
    NOT?: reactiontypeWhereInput | reactiontypeWhereInput[]
    reaction?: ReactionListRelationFilter
  }, "id" | "name">

  export type reactiontypeOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: reactiontypeCountOrderByAggregateInput
    _avg?: reactiontypeAvgOrderByAggregateInput
    _max?: reactiontypeMaxOrderByAggregateInput
    _min?: reactiontypeMinOrderByAggregateInput
    _sum?: reactiontypeSumOrderByAggregateInput
  }

  export type reactiontypeScalarWhereWithAggregatesInput = {
    AND?: reactiontypeScalarWhereWithAggregatesInput | reactiontypeScalarWhereWithAggregatesInput[]
    OR?: reactiontypeScalarWhereWithAggregatesInput[]
    NOT?: reactiontypeScalarWhereWithAggregatesInput | reactiontypeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"reactiontype"> | number
    name?: StringWithAggregatesFilter<"reactiontype"> | string
  }

  export type roleWhereInput = {
    AND?: roleWhereInput | roleWhereInput[]
    OR?: roleWhereInput[]
    NOT?: roleWhereInput | roleWhereInput[]
    id?: IntFilter<"role"> | number
    name?: StringFilter<"role"> | string
    description?: StringNullableFilter<"role"> | string | null
    user?: UserListRelationFilter
  }

  export type roleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    user?: userOrderByRelationAggregateInput
    _relevance?: roleOrderByRelevanceInput
  }

  export type roleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: roleWhereInput | roleWhereInput[]
    OR?: roleWhereInput[]
    NOT?: roleWhereInput | roleWhereInput[]
    description?: StringNullableFilter<"role"> | string | null
    user?: UserListRelationFilter
  }, "id" | "name">

  export type roleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    _count?: roleCountOrderByAggregateInput
    _avg?: roleAvgOrderByAggregateInput
    _max?: roleMaxOrderByAggregateInput
    _min?: roleMinOrderByAggregateInput
    _sum?: roleSumOrderByAggregateInput
  }

  export type roleScalarWhereWithAggregatesInput = {
    AND?: roleScalarWhereWithAggregatesInput | roleScalarWhereWithAggregatesInput[]
    OR?: roleScalarWhereWithAggregatesInput[]
    NOT?: roleScalarWhereWithAggregatesInput | roleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"role"> | number
    name?: StringWithAggregatesFilter<"role"> | string
    description?: StringNullableWithAggregatesFilter<"role"> | string | null
  }

  export type userWhereInput = {
    AND?: userWhereInput | userWhereInput[]
    OR?: userWhereInput[]
    NOT?: userWhereInput | userWhereInput[]
    id?: IntFilter<"user"> | number
    name?: StringFilter<"user"> | string
    avatarUrl?: StringNullableFilter<"user"> | string | null
    phone?: StringNullableFilter<"user"> | string | null
    email?: StringFilter<"user"> | string
    password?: StringFilter<"user"> | string
    createdAt?: DateTimeFilter<"user"> | Date | string
    roleId?: IntFilter<"user"> | number
    bio?: StringNullableFilter<"user"> | string | null
    coverPhotoUrl?: StringNullableFilter<"user"> | string | null
    skills?: StringNullableFilter<"user"> | string | null
    artwork?: ArtworkListRelationFilter
    comment?: CommentListRelationFilter
    follows_follows_followerIdTouser?: FollowsListRelationFilter
    follows_follows_followingIdTouser?: FollowsListRelationFilter
    message_message_receiverIdTouser?: MessageListRelationFilter
    message_message_senderIdTouser?: MessageListRelationFilter
    notification_notification_receiverIdTouser?: NotificationListRelationFilter
    notification_notification_senderIdTouser?: NotificationListRelationFilter
    reaction?: ReactionListRelationFilter
    role?: XOR<RoleScalarRelationFilter, roleWhereInput>
  }

  export type userOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    roleId?: SortOrder
    bio?: SortOrderInput | SortOrder
    coverPhotoUrl?: SortOrderInput | SortOrder
    skills?: SortOrderInput | SortOrder
    artwork?: artworkOrderByRelationAggregateInput
    comment?: commentOrderByRelationAggregateInput
    follows_follows_followerIdTouser?: followsOrderByRelationAggregateInput
    follows_follows_followingIdTouser?: followsOrderByRelationAggregateInput
    message_message_receiverIdTouser?: messageOrderByRelationAggregateInput
    message_message_senderIdTouser?: messageOrderByRelationAggregateInput
    notification_notification_receiverIdTouser?: notificationOrderByRelationAggregateInput
    notification_notification_senderIdTouser?: notificationOrderByRelationAggregateInput
    reaction?: reactionOrderByRelationAggregateInput
    role?: roleOrderByWithRelationInput
    _relevance?: userOrderByRelevanceInput
  }

  export type userWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    phone?: string
    email?: string
    AND?: userWhereInput | userWhereInput[]
    OR?: userWhereInput[]
    NOT?: userWhereInput | userWhereInput[]
    name?: StringFilter<"user"> | string
    avatarUrl?: StringNullableFilter<"user"> | string | null
    password?: StringFilter<"user"> | string
    createdAt?: DateTimeFilter<"user"> | Date | string
    roleId?: IntFilter<"user"> | number
    bio?: StringNullableFilter<"user"> | string | null
    coverPhotoUrl?: StringNullableFilter<"user"> | string | null
    skills?: StringNullableFilter<"user"> | string | null
    artwork?: ArtworkListRelationFilter
    comment?: CommentListRelationFilter
    follows_follows_followerIdTouser?: FollowsListRelationFilter
    follows_follows_followingIdTouser?: FollowsListRelationFilter
    message_message_receiverIdTouser?: MessageListRelationFilter
    message_message_senderIdTouser?: MessageListRelationFilter
    notification_notification_receiverIdTouser?: NotificationListRelationFilter
    notification_notification_senderIdTouser?: NotificationListRelationFilter
    reaction?: ReactionListRelationFilter
    role?: XOR<RoleScalarRelationFilter, roleWhereInput>
  }, "id" | "phone" | "email">

  export type userOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    roleId?: SortOrder
    bio?: SortOrderInput | SortOrder
    coverPhotoUrl?: SortOrderInput | SortOrder
    skills?: SortOrderInput | SortOrder
    _count?: userCountOrderByAggregateInput
    _avg?: userAvgOrderByAggregateInput
    _max?: userMaxOrderByAggregateInput
    _min?: userMinOrderByAggregateInput
    _sum?: userSumOrderByAggregateInput
  }

  export type userScalarWhereWithAggregatesInput = {
    AND?: userScalarWhereWithAggregatesInput | userScalarWhereWithAggregatesInput[]
    OR?: userScalarWhereWithAggregatesInput[]
    NOT?: userScalarWhereWithAggregatesInput | userScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"user"> | number
    name?: StringWithAggregatesFilter<"user"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"user"> | string | null
    phone?: StringNullableWithAggregatesFilter<"user"> | string | null
    email?: StringWithAggregatesFilter<"user"> | string
    password?: StringWithAggregatesFilter<"user"> | string
    createdAt?: DateTimeWithAggregatesFilter<"user"> | Date | string
    roleId?: IntWithAggregatesFilter<"user"> | number
    bio?: StringNullableWithAggregatesFilter<"user"> | string | null
    coverPhotoUrl?: StringNullableWithAggregatesFilter<"user"> | string | null
    skills?: StringNullableWithAggregatesFilter<"user"> | string | null
  }

  export type artworkCreateInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    user: userCreateNestedOneWithoutArtworkInput
    category: categoryCreateNestedOneWithoutArtworkInput
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutArtworkInput
    comment?: commentCreateNestedManyWithoutArtworkInput
    reaction?: reactionCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views?: number
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput
    comment?: commentUncheckedCreateNestedManyWithoutArtworkInput
    reaction?: reactionUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    user?: userUpdateOneRequiredWithoutArtworkNestedInput
    category?: categoryUpdateOneRequiredWithoutArtworkNestedInput
    artworkhashtag?: artworkhashtagUpdateManyWithoutArtworkNestedInput
    comment?: commentUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput
    comment?: commentUncheckedUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type artworkCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views?: number
  }

  export type artworkUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
  }

  export type artworkUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
  }

  export type artworkhashtagCreateInput = {
    artwork: artworkCreateNestedOneWithoutArtworkhashtagInput
    hashtag: hashtagCreateNestedOneWithoutArtworkhashtagInput
  }

  export type artworkhashtagUncheckedCreateInput = {
    artworkId: number
    hashtagId: number
  }

  export type artworkhashtagUpdateInput = {
    artwork?: artworkUpdateOneRequiredWithoutArtworkhashtagNestedInput
    hashtag?: hashtagUpdateOneRequiredWithoutArtworkhashtagNestedInput
  }

  export type artworkhashtagUncheckedUpdateInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
    hashtagId?: IntFieldUpdateOperationsInput | number
  }

  export type artworkhashtagCreateManyInput = {
    artworkId: number
    hashtagId: number
  }

  export type artworkhashtagUpdateManyMutationInput = {

  }

  export type artworkhashtagUncheckedUpdateManyInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
    hashtagId?: IntFieldUpdateOperationsInput | number
  }

  export type categoryCreateInput = {
    name: string
    artwork?: artworkCreateNestedManyWithoutCategoryInput
  }

  export type categoryUncheckedCreateInput = {
    id?: number
    name: string
    artwork?: artworkUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type categoryUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    artwork?: artworkUpdateManyWithoutCategoryNestedInput
  }

  export type categoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    artwork?: artworkUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type categoryCreateManyInput = {
    id?: number
    name: string
  }

  export type categoryUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type categoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type commentCreateInput = {
    content: string
    image_user: string
    parentId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
    artwork: artworkCreateNestedOneWithoutCommentInput
    user: userCreateNestedOneWithoutCommentInput
  }

  export type commentUncheckedCreateInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    authorId: number
    artworkId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type commentUpdateInput = {
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    artwork?: artworkUpdateOneRequiredWithoutCommentNestedInput
    user?: userUpdateOneRequiredWithoutCommentNestedInput
  }

  export type commentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    authorId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type commentCreateManyInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    authorId: number
    artworkId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type commentUpdateManyMutationInput = {
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type commentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    authorId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type followsCreateInput = {
    user_follows_followerIdTouser: userCreateNestedOneWithoutFollows_follows_followerIdTouserInput
    user_follows_followingIdTouser: userCreateNestedOneWithoutFollows_follows_followingIdTouserInput
  }

  export type followsUncheckedCreateInput = {
    followerId: number
    followingId: number
  }

  export type followsUpdateInput = {
    user_follows_followerIdTouser?: userUpdateOneRequiredWithoutFollows_follows_followerIdTouserNestedInput
    user_follows_followingIdTouser?: userUpdateOneRequiredWithoutFollows_follows_followingIdTouserNestedInput
  }

  export type followsUncheckedUpdateInput = {
    followerId?: IntFieldUpdateOperationsInput | number
    followingId?: IntFieldUpdateOperationsInput | number
  }

  export type followsCreateManyInput = {
    followerId: number
    followingId: number
  }

  export type followsUpdateManyMutationInput = {

  }

  export type followsUncheckedUpdateManyInput = {
    followerId?: IntFieldUpdateOperationsInput | number
    followingId?: IntFieldUpdateOperationsInput | number
  }

  export type hashtagCreateInput = {
    name: string
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutHashtagInput
  }

  export type hashtagUncheckedCreateInput = {
    id?: number
    name: string
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutHashtagInput
  }

  export type hashtagUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    artworkhashtag?: artworkhashtagUpdateManyWithoutHashtagNestedInput
  }

  export type hashtagUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutHashtagNestedInput
  }

  export type hashtagCreateManyInput = {
    id?: number
    name: string
  }

  export type hashtagUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type hashtagUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type messageCreateInput = {
    content: string
    createdAt?: Date | string
    read?: boolean
    user_message_receiverIdTouser: userCreateNestedOneWithoutMessage_message_receiverIdTouserInput
    user_message_senderIdTouser: userCreateNestedOneWithoutMessage_message_senderIdTouserInput
  }

  export type messageUncheckedCreateInput = {
    id?: number
    content: string
    createdAt?: Date | string
    senderId: number
    receiverId: number
    read?: boolean
  }

  export type messageUpdateInput = {
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    read?: BoolFieldUpdateOperationsInput | boolean
    user_message_receiverIdTouser?: userUpdateOneRequiredWithoutMessage_message_receiverIdTouserNestedInput
    user_message_senderIdTouser?: userUpdateOneRequiredWithoutMessage_message_senderIdTouserNestedInput
  }

  export type messageUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type messageCreateManyInput = {
    id?: number
    content: string
    createdAt?: Date | string
    senderId: number
    receiverId: number
    read?: boolean
  }

  export type messageUpdateManyMutationInput = {
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type messageUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type notificationCreateInput = {
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
    user_notification_receiverIdTouser: userCreateNestedOneWithoutNotification_notification_receiverIdTouserInput
    user_notification_senderIdTouser: userCreateNestedOneWithoutNotification_notification_senderIdTouserInput
  }

  export type notificationUncheckedCreateInput = {
    id?: number
    receiverId: number
    senderId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type notificationUpdateInput = {
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    user_notification_receiverIdTouser?: userUpdateOneRequiredWithoutNotification_notification_receiverIdTouserNestedInput
    user_notification_senderIdTouser?: userUpdateOneRequiredWithoutNotification_notification_senderIdTouserNestedInput
  }

  export type notificationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type notificationCreateManyInput = {
    id?: number
    receiverId: number
    senderId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type notificationUpdateManyMutationInput = {
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type notificationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type reactionCreateInput = {
    createdAt?: Date | string
    artwork: artworkCreateNestedOneWithoutReactionInput
    reactiontype: reactiontypeCreateNestedOneWithoutReactionInput
    user: userCreateNestedOneWithoutReactionInput
  }

  export type reactionUncheckedCreateInput = {
    userId: number
    artworkId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type reactionUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artwork?: artworkUpdateOneRequiredWithoutReactionNestedInput
    reactiontype?: reactiontypeUpdateOneRequiredWithoutReactionNestedInput
    user?: userUpdateOneRequiredWithoutReactionNestedInput
  }

  export type reactionUncheckedUpdateInput = {
    userId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactionCreateManyInput = {
    userId: number
    artworkId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type reactionUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactionUncheckedUpdateManyInput = {
    userId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactiontypeCreateInput = {
    name: string
    reaction?: reactionCreateNestedManyWithoutReactiontypeInput
  }

  export type reactiontypeUncheckedCreateInput = {
    id?: number
    name: string
    reaction?: reactionUncheckedCreateNestedManyWithoutReactiontypeInput
  }

  export type reactiontypeUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    reaction?: reactionUpdateManyWithoutReactiontypeNestedInput
  }

  export type reactiontypeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    reaction?: reactionUncheckedUpdateManyWithoutReactiontypeNestedInput
  }

  export type reactiontypeCreateManyInput = {
    id?: number
    name: string
  }

  export type reactiontypeUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type reactiontypeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type roleCreateInput = {
    name: string
    description?: string | null
    user?: userCreateNestedManyWithoutRoleInput
  }

  export type roleUncheckedCreateInput = {
    id?: number
    name: string
    description?: string | null
    user?: userUncheckedCreateNestedManyWithoutRoleInput
  }

  export type roleUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    user?: userUpdateManyWithoutRoleNestedInput
  }

  export type roleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    user?: userUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type roleCreateManyInput = {
    id?: number
    name: string
    description?: string | null
  }

  export type roleUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type roleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type userCreateInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userCreateManyInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
  }

  export type userUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type userUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type UserScalarRelationFilter = {
    is?: userWhereInput
    isNot?: userWhereInput
  }

  export type CategoryScalarRelationFilter = {
    is?: categoryWhereInput
    isNot?: categoryWhereInput
  }

  export type ArtworkhashtagListRelationFilter = {
    every?: artworkhashtagWhereInput
    some?: artworkhashtagWhereInput
    none?: artworkhashtagWhereInput
  }

  export type CommentListRelationFilter = {
    every?: commentWhereInput
    some?: commentWhereInput
    none?: commentWhereInput
  }

  export type ReactionListRelationFilter = {
    every?: reactionWhereInput
    some?: reactionWhereInput
    none?: reactionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type artworkhashtagOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type commentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type reactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type artworkOrderByRelevanceInput = {
    fields: artworkOrderByRelevanceFieldEnum | artworkOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type artworkCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dimensions?: SortOrder
    imageUrls?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
  }

  export type artworkAvgOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
  }

  export type artworkMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dimensions?: SortOrder
    imageUrls?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
  }

  export type artworkMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    price?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    dimensions?: SortOrder
    imageUrls?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
  }

  export type artworkSumOrderByAggregateInput = {
    id?: SortOrder
    price?: SortOrder
    authorId?: SortOrder
    categoryId?: SortOrder
    views?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ArtworkScalarRelationFilter = {
    is?: artworkWhereInput
    isNot?: artworkWhereInput
  }

  export type HashtagScalarRelationFilter = {
    is?: hashtagWhereInput
    isNot?: hashtagWhereInput
  }

  export type artworkhashtagArtworkIdHashtagIdCompoundUniqueInput = {
    artworkId: number
    hashtagId: number
  }

  export type artworkhashtagCountOrderByAggregateInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
  }

  export type artworkhashtagAvgOrderByAggregateInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
  }

  export type artworkhashtagMaxOrderByAggregateInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
  }

  export type artworkhashtagMinOrderByAggregateInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
  }

  export type artworkhashtagSumOrderByAggregateInput = {
    artworkId?: SortOrder
    hashtagId?: SortOrder
  }

  export type ArtworkListRelationFilter = {
    every?: artworkWhereInput
    some?: artworkWhereInput
    none?: artworkWhereInput
  }

  export type artworkOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type categoryOrderByRelevanceInput = {
    fields: categoryOrderByRelevanceFieldEnum | categoryOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type categoryCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type categoryAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type categoryMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type categoryMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type categorySumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type commentOrderByRelevanceInput = {
    fields: commentOrderByRelevanceFieldEnum | commentOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type commentCountOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    image_user?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    name_user?: SortOrder
    isDeleted?: SortOrder
  }

  export type commentAvgOrderByAggregateInput = {
    id?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
  }

  export type commentMaxOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    image_user?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    name_user?: SortOrder
    isDeleted?: SortOrder
  }

  export type commentMinOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    image_user?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
    createdAt?: SortOrder
    name_user?: SortOrder
    isDeleted?: SortOrder
  }

  export type commentSumOrderByAggregateInput = {
    id?: SortOrder
    parentId?: SortOrder
    authorId?: SortOrder
    artworkId?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type followsFollowerIdFollowingIdCompoundUniqueInput = {
    followerId: number
    followingId: number
  }

  export type followsCountOrderByAggregateInput = {
    followerId?: SortOrder
    followingId?: SortOrder
  }

  export type followsAvgOrderByAggregateInput = {
    followerId?: SortOrder
    followingId?: SortOrder
  }

  export type followsMaxOrderByAggregateInput = {
    followerId?: SortOrder
    followingId?: SortOrder
  }

  export type followsMinOrderByAggregateInput = {
    followerId?: SortOrder
    followingId?: SortOrder
  }

  export type followsSumOrderByAggregateInput = {
    followerId?: SortOrder
    followingId?: SortOrder
  }

  export type hashtagOrderByRelevanceInput = {
    fields: hashtagOrderByRelevanceFieldEnum | hashtagOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type hashtagCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type hashtagAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type hashtagMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type hashtagMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type hashtagSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type messageOrderByRelevanceInput = {
    fields: messageOrderByRelevanceFieldEnum | messageOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type messageCountOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    read?: SortOrder
  }

  export type messageAvgOrderByAggregateInput = {
    id?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
  }

  export type messageMaxOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    read?: SortOrder
  }

  export type messageMinOrderByAggregateInput = {
    id?: SortOrder
    content?: SortOrder
    createdAt?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    read?: SortOrder
  }

  export type messageSumOrderByAggregateInput = {
    id?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type notificationOrderByRelevanceInput = {
    fields: notificationOrderByRelevanceFieldEnum | notificationOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type notificationCountOrderByAggregateInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    type?: SortOrder
    entityId?: SortOrder
    read?: SortOrder
    createdAt?: SortOrder
    title?: SortOrder
    message?: SortOrder
  }

  export type notificationAvgOrderByAggregateInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    entityId?: SortOrder
  }

  export type notificationMaxOrderByAggregateInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    type?: SortOrder
    entityId?: SortOrder
    read?: SortOrder
    createdAt?: SortOrder
    title?: SortOrder
    message?: SortOrder
  }

  export type notificationMinOrderByAggregateInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    type?: SortOrder
    entityId?: SortOrder
    read?: SortOrder
    createdAt?: SortOrder
    title?: SortOrder
    message?: SortOrder
  }

  export type notificationSumOrderByAggregateInput = {
    id?: SortOrder
    receiverId?: SortOrder
    senderId?: SortOrder
    entityId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ReactiontypeScalarRelationFilter = {
    is?: reactiontypeWhereInput
    isNot?: reactiontypeWhereInput
  }

  export type reactionUserIdArtworkIdCompoundUniqueInput = {
    userId: number
    artworkId: number
  }

  export type reactionCountOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
    createdAt?: SortOrder
  }

  export type reactionAvgOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
  }

  export type reactionMaxOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
    createdAt?: SortOrder
  }

  export type reactionMinOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
    createdAt?: SortOrder
  }

  export type reactionSumOrderByAggregateInput = {
    userId?: SortOrder
    artworkId?: SortOrder
    reactionTypeId?: SortOrder
  }

  export type reactiontypeOrderByRelevanceInput = {
    fields: reactiontypeOrderByRelevanceFieldEnum | reactiontypeOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type reactiontypeCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type reactiontypeAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type reactiontypeMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type reactiontypeMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type reactiontypeSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserListRelationFilter = {
    every?: userWhereInput
    some?: userWhereInput
    none?: userWhereInput
  }

  export type userOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type roleOrderByRelevanceInput = {
    fields: roleOrderByRelevanceFieldEnum | roleOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type roleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
  }

  export type roleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type roleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
  }

  export type roleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
  }

  export type roleSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FollowsListRelationFilter = {
    every?: followsWhereInput
    some?: followsWhereInput
    none?: followsWhereInput
  }

  export type MessageListRelationFilter = {
    every?: messageWhereInput
    some?: messageWhereInput
    none?: messageWhereInput
  }

  export type NotificationListRelationFilter = {
    every?: notificationWhereInput
    some?: notificationWhereInput
    none?: notificationWhereInput
  }

  export type RoleScalarRelationFilter = {
    is?: roleWhereInput
    isNot?: roleWhereInput
  }

  export type followsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type messageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type notificationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type userOrderByRelevanceInput = {
    fields: userOrderByRelevanceFieldEnum | userOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type userCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    roleId?: SortOrder
    bio?: SortOrder
    coverPhotoUrl?: SortOrder
    skills?: SortOrder
  }

  export type userAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type userMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    roleId?: SortOrder
    bio?: SortOrder
    coverPhotoUrl?: SortOrder
    skills?: SortOrder
  }

  export type userMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    avatarUrl?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    password?: SortOrder
    createdAt?: SortOrder
    roleId?: SortOrder
    bio?: SortOrder
    coverPhotoUrl?: SortOrder
    skills?: SortOrder
  }

  export type userSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type userCreateNestedOneWithoutArtworkInput = {
    create?: XOR<userCreateWithoutArtworkInput, userUncheckedCreateWithoutArtworkInput>
    connectOrCreate?: userCreateOrConnectWithoutArtworkInput
    connect?: userWhereUniqueInput
  }

  export type categoryCreateNestedOneWithoutArtworkInput = {
    create?: XOR<categoryCreateWithoutArtworkInput, categoryUncheckedCreateWithoutArtworkInput>
    connectOrCreate?: categoryCreateOrConnectWithoutArtworkInput
    connect?: categoryWhereUniqueInput
  }

  export type artworkhashtagCreateNestedManyWithoutArtworkInput = {
    create?: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput> | artworkhashtagCreateWithoutArtworkInput[] | artworkhashtagUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutArtworkInput | artworkhashtagCreateOrConnectWithoutArtworkInput[]
    createMany?: artworkhashtagCreateManyArtworkInputEnvelope
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
  }

  export type commentCreateNestedManyWithoutArtworkInput = {
    create?: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput> | commentCreateWithoutArtworkInput[] | commentUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: commentCreateOrConnectWithoutArtworkInput | commentCreateOrConnectWithoutArtworkInput[]
    createMany?: commentCreateManyArtworkInputEnvelope
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
  }

  export type reactionCreateNestedManyWithoutArtworkInput = {
    create?: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput> | reactionCreateWithoutArtworkInput[] | reactionUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutArtworkInput | reactionCreateOrConnectWithoutArtworkInput[]
    createMany?: reactionCreateManyArtworkInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput = {
    create?: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput> | artworkhashtagCreateWithoutArtworkInput[] | artworkhashtagUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutArtworkInput | artworkhashtagCreateOrConnectWithoutArtworkInput[]
    createMany?: artworkhashtagCreateManyArtworkInputEnvelope
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
  }

  export type commentUncheckedCreateNestedManyWithoutArtworkInput = {
    create?: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput> | commentCreateWithoutArtworkInput[] | commentUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: commentCreateOrConnectWithoutArtworkInput | commentCreateOrConnectWithoutArtworkInput[]
    createMany?: commentCreateManyArtworkInputEnvelope
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
  }

  export type reactionUncheckedCreateNestedManyWithoutArtworkInput = {
    create?: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput> | reactionCreateWithoutArtworkInput[] | reactionUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutArtworkInput | reactionCreateOrConnectWithoutArtworkInput[]
    createMany?: reactionCreateManyArtworkInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type userUpdateOneRequiredWithoutArtworkNestedInput = {
    create?: XOR<userCreateWithoutArtworkInput, userUncheckedCreateWithoutArtworkInput>
    connectOrCreate?: userCreateOrConnectWithoutArtworkInput
    upsert?: userUpsertWithoutArtworkInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutArtworkInput, userUpdateWithoutArtworkInput>, userUncheckedUpdateWithoutArtworkInput>
  }

  export type categoryUpdateOneRequiredWithoutArtworkNestedInput = {
    create?: XOR<categoryCreateWithoutArtworkInput, categoryUncheckedCreateWithoutArtworkInput>
    connectOrCreate?: categoryCreateOrConnectWithoutArtworkInput
    upsert?: categoryUpsertWithoutArtworkInput
    connect?: categoryWhereUniqueInput
    update?: XOR<XOR<categoryUpdateToOneWithWhereWithoutArtworkInput, categoryUpdateWithoutArtworkInput>, categoryUncheckedUpdateWithoutArtworkInput>
  }

  export type artworkhashtagUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput> | artworkhashtagCreateWithoutArtworkInput[] | artworkhashtagUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutArtworkInput | artworkhashtagCreateOrConnectWithoutArtworkInput[]
    upsert?: artworkhashtagUpsertWithWhereUniqueWithoutArtworkInput | artworkhashtagUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: artworkhashtagCreateManyArtworkInputEnvelope
    set?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    disconnect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    delete?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    update?: artworkhashtagUpdateWithWhereUniqueWithoutArtworkInput | artworkhashtagUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: artworkhashtagUpdateManyWithWhereWithoutArtworkInput | artworkhashtagUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
  }

  export type commentUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput> | commentCreateWithoutArtworkInput[] | commentUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: commentCreateOrConnectWithoutArtworkInput | commentCreateOrConnectWithoutArtworkInput[]
    upsert?: commentUpsertWithWhereUniqueWithoutArtworkInput | commentUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: commentCreateManyArtworkInputEnvelope
    set?: commentWhereUniqueInput | commentWhereUniqueInput[]
    disconnect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    delete?: commentWhereUniqueInput | commentWhereUniqueInput[]
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    update?: commentUpdateWithWhereUniqueWithoutArtworkInput | commentUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: commentUpdateManyWithWhereWithoutArtworkInput | commentUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: commentScalarWhereInput | commentScalarWhereInput[]
  }

  export type reactionUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput> | reactionCreateWithoutArtworkInput[] | reactionUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutArtworkInput | reactionCreateOrConnectWithoutArtworkInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutArtworkInput | reactionUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: reactionCreateManyArtworkInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutArtworkInput | reactionUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutArtworkInput | reactionUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput> | artworkhashtagCreateWithoutArtworkInput[] | artworkhashtagUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutArtworkInput | artworkhashtagCreateOrConnectWithoutArtworkInput[]
    upsert?: artworkhashtagUpsertWithWhereUniqueWithoutArtworkInput | artworkhashtagUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: artworkhashtagCreateManyArtworkInputEnvelope
    set?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    disconnect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    delete?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    update?: artworkhashtagUpdateWithWhereUniqueWithoutArtworkInput | artworkhashtagUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: artworkhashtagUpdateManyWithWhereWithoutArtworkInput | artworkhashtagUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
  }

  export type commentUncheckedUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput> | commentCreateWithoutArtworkInput[] | commentUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: commentCreateOrConnectWithoutArtworkInput | commentCreateOrConnectWithoutArtworkInput[]
    upsert?: commentUpsertWithWhereUniqueWithoutArtworkInput | commentUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: commentCreateManyArtworkInputEnvelope
    set?: commentWhereUniqueInput | commentWhereUniqueInput[]
    disconnect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    delete?: commentWhereUniqueInput | commentWhereUniqueInput[]
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    update?: commentUpdateWithWhereUniqueWithoutArtworkInput | commentUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: commentUpdateManyWithWhereWithoutArtworkInput | commentUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: commentScalarWhereInput | commentScalarWhereInput[]
  }

  export type reactionUncheckedUpdateManyWithoutArtworkNestedInput = {
    create?: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput> | reactionCreateWithoutArtworkInput[] | reactionUncheckedCreateWithoutArtworkInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutArtworkInput | reactionCreateOrConnectWithoutArtworkInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutArtworkInput | reactionUpsertWithWhereUniqueWithoutArtworkInput[]
    createMany?: reactionCreateManyArtworkInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutArtworkInput | reactionUpdateWithWhereUniqueWithoutArtworkInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutArtworkInput | reactionUpdateManyWithWhereWithoutArtworkInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type artworkCreateNestedOneWithoutArtworkhashtagInput = {
    create?: XOR<artworkCreateWithoutArtworkhashtagInput, artworkUncheckedCreateWithoutArtworkhashtagInput>
    connectOrCreate?: artworkCreateOrConnectWithoutArtworkhashtagInput
    connect?: artworkWhereUniqueInput
  }

  export type hashtagCreateNestedOneWithoutArtworkhashtagInput = {
    create?: XOR<hashtagCreateWithoutArtworkhashtagInput, hashtagUncheckedCreateWithoutArtworkhashtagInput>
    connectOrCreate?: hashtagCreateOrConnectWithoutArtworkhashtagInput
    connect?: hashtagWhereUniqueInput
  }

  export type artworkUpdateOneRequiredWithoutArtworkhashtagNestedInput = {
    create?: XOR<artworkCreateWithoutArtworkhashtagInput, artworkUncheckedCreateWithoutArtworkhashtagInput>
    connectOrCreate?: artworkCreateOrConnectWithoutArtworkhashtagInput
    upsert?: artworkUpsertWithoutArtworkhashtagInput
    connect?: artworkWhereUniqueInput
    update?: XOR<XOR<artworkUpdateToOneWithWhereWithoutArtworkhashtagInput, artworkUpdateWithoutArtworkhashtagInput>, artworkUncheckedUpdateWithoutArtworkhashtagInput>
  }

  export type hashtagUpdateOneRequiredWithoutArtworkhashtagNestedInput = {
    create?: XOR<hashtagCreateWithoutArtworkhashtagInput, hashtagUncheckedCreateWithoutArtworkhashtagInput>
    connectOrCreate?: hashtagCreateOrConnectWithoutArtworkhashtagInput
    upsert?: hashtagUpsertWithoutArtworkhashtagInput
    connect?: hashtagWhereUniqueInput
    update?: XOR<XOR<hashtagUpdateToOneWithWhereWithoutArtworkhashtagInput, hashtagUpdateWithoutArtworkhashtagInput>, hashtagUncheckedUpdateWithoutArtworkhashtagInput>
  }

  export type artworkCreateNestedManyWithoutCategoryInput = {
    create?: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput> | artworkCreateWithoutCategoryInput[] | artworkUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutCategoryInput | artworkCreateOrConnectWithoutCategoryInput[]
    createMany?: artworkCreateManyCategoryInputEnvelope
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
  }

  export type artworkUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput> | artworkCreateWithoutCategoryInput[] | artworkUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutCategoryInput | artworkCreateOrConnectWithoutCategoryInput[]
    createMany?: artworkCreateManyCategoryInputEnvelope
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
  }

  export type artworkUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput> | artworkCreateWithoutCategoryInput[] | artworkUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutCategoryInput | artworkCreateOrConnectWithoutCategoryInput[]
    upsert?: artworkUpsertWithWhereUniqueWithoutCategoryInput | artworkUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: artworkCreateManyCategoryInputEnvelope
    set?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    disconnect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    delete?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    update?: artworkUpdateWithWhereUniqueWithoutCategoryInput | artworkUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: artworkUpdateManyWithWhereWithoutCategoryInput | artworkUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: artworkScalarWhereInput | artworkScalarWhereInput[]
  }

  export type artworkUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput> | artworkCreateWithoutCategoryInput[] | artworkUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutCategoryInput | artworkCreateOrConnectWithoutCategoryInput[]
    upsert?: artworkUpsertWithWhereUniqueWithoutCategoryInput | artworkUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: artworkCreateManyCategoryInputEnvelope
    set?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    disconnect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    delete?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    update?: artworkUpdateWithWhereUniqueWithoutCategoryInput | artworkUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: artworkUpdateManyWithWhereWithoutCategoryInput | artworkUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: artworkScalarWhereInput | artworkScalarWhereInput[]
  }

  export type artworkCreateNestedOneWithoutCommentInput = {
    create?: XOR<artworkCreateWithoutCommentInput, artworkUncheckedCreateWithoutCommentInput>
    connectOrCreate?: artworkCreateOrConnectWithoutCommentInput
    connect?: artworkWhereUniqueInput
  }

  export type userCreateNestedOneWithoutCommentInput = {
    create?: XOR<userCreateWithoutCommentInput, userUncheckedCreateWithoutCommentInput>
    connectOrCreate?: userCreateOrConnectWithoutCommentInput
    connect?: userWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type artworkUpdateOneRequiredWithoutCommentNestedInput = {
    create?: XOR<artworkCreateWithoutCommentInput, artworkUncheckedCreateWithoutCommentInput>
    connectOrCreate?: artworkCreateOrConnectWithoutCommentInput
    upsert?: artworkUpsertWithoutCommentInput
    connect?: artworkWhereUniqueInput
    update?: XOR<XOR<artworkUpdateToOneWithWhereWithoutCommentInput, artworkUpdateWithoutCommentInput>, artworkUncheckedUpdateWithoutCommentInput>
  }

  export type userUpdateOneRequiredWithoutCommentNestedInput = {
    create?: XOR<userCreateWithoutCommentInput, userUncheckedCreateWithoutCommentInput>
    connectOrCreate?: userCreateOrConnectWithoutCommentInput
    upsert?: userUpsertWithoutCommentInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutCommentInput, userUpdateWithoutCommentInput>, userUncheckedUpdateWithoutCommentInput>
  }

  export type userCreateNestedOneWithoutFollows_follows_followerIdTouserInput = {
    create?: XOR<userCreateWithoutFollows_follows_followerIdTouserInput, userUncheckedCreateWithoutFollows_follows_followerIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutFollows_follows_followerIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type userCreateNestedOneWithoutFollows_follows_followingIdTouserInput = {
    create?: XOR<userCreateWithoutFollows_follows_followingIdTouserInput, userUncheckedCreateWithoutFollows_follows_followingIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutFollows_follows_followingIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type userUpdateOneRequiredWithoutFollows_follows_followerIdTouserNestedInput = {
    create?: XOR<userCreateWithoutFollows_follows_followerIdTouserInput, userUncheckedCreateWithoutFollows_follows_followerIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutFollows_follows_followerIdTouserInput
    upsert?: userUpsertWithoutFollows_follows_followerIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutFollows_follows_followerIdTouserInput, userUpdateWithoutFollows_follows_followerIdTouserInput>, userUncheckedUpdateWithoutFollows_follows_followerIdTouserInput>
  }

  export type userUpdateOneRequiredWithoutFollows_follows_followingIdTouserNestedInput = {
    create?: XOR<userCreateWithoutFollows_follows_followingIdTouserInput, userUncheckedCreateWithoutFollows_follows_followingIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutFollows_follows_followingIdTouserInput
    upsert?: userUpsertWithoutFollows_follows_followingIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutFollows_follows_followingIdTouserInput, userUpdateWithoutFollows_follows_followingIdTouserInput>, userUncheckedUpdateWithoutFollows_follows_followingIdTouserInput>
  }

  export type artworkhashtagCreateNestedManyWithoutHashtagInput = {
    create?: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput> | artworkhashtagCreateWithoutHashtagInput[] | artworkhashtagUncheckedCreateWithoutHashtagInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutHashtagInput | artworkhashtagCreateOrConnectWithoutHashtagInput[]
    createMany?: artworkhashtagCreateManyHashtagInputEnvelope
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
  }

  export type artworkhashtagUncheckedCreateNestedManyWithoutHashtagInput = {
    create?: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput> | artworkhashtagCreateWithoutHashtagInput[] | artworkhashtagUncheckedCreateWithoutHashtagInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutHashtagInput | artworkhashtagCreateOrConnectWithoutHashtagInput[]
    createMany?: artworkhashtagCreateManyHashtagInputEnvelope
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
  }

  export type artworkhashtagUpdateManyWithoutHashtagNestedInput = {
    create?: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput> | artworkhashtagCreateWithoutHashtagInput[] | artworkhashtagUncheckedCreateWithoutHashtagInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutHashtagInput | artworkhashtagCreateOrConnectWithoutHashtagInput[]
    upsert?: artworkhashtagUpsertWithWhereUniqueWithoutHashtagInput | artworkhashtagUpsertWithWhereUniqueWithoutHashtagInput[]
    createMany?: artworkhashtagCreateManyHashtagInputEnvelope
    set?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    disconnect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    delete?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    update?: artworkhashtagUpdateWithWhereUniqueWithoutHashtagInput | artworkhashtagUpdateWithWhereUniqueWithoutHashtagInput[]
    updateMany?: artworkhashtagUpdateManyWithWhereWithoutHashtagInput | artworkhashtagUpdateManyWithWhereWithoutHashtagInput[]
    deleteMany?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
  }

  export type artworkhashtagUncheckedUpdateManyWithoutHashtagNestedInput = {
    create?: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput> | artworkhashtagCreateWithoutHashtagInput[] | artworkhashtagUncheckedCreateWithoutHashtagInput[]
    connectOrCreate?: artworkhashtagCreateOrConnectWithoutHashtagInput | artworkhashtagCreateOrConnectWithoutHashtagInput[]
    upsert?: artworkhashtagUpsertWithWhereUniqueWithoutHashtagInput | artworkhashtagUpsertWithWhereUniqueWithoutHashtagInput[]
    createMany?: artworkhashtagCreateManyHashtagInputEnvelope
    set?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    disconnect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    delete?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    connect?: artworkhashtagWhereUniqueInput | artworkhashtagWhereUniqueInput[]
    update?: artworkhashtagUpdateWithWhereUniqueWithoutHashtagInput | artworkhashtagUpdateWithWhereUniqueWithoutHashtagInput[]
    updateMany?: artworkhashtagUpdateManyWithWhereWithoutHashtagInput | artworkhashtagUpdateManyWithWhereWithoutHashtagInput[]
    deleteMany?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
  }

  export type userCreateNestedOneWithoutMessage_message_receiverIdTouserInput = {
    create?: XOR<userCreateWithoutMessage_message_receiverIdTouserInput, userUncheckedCreateWithoutMessage_message_receiverIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutMessage_message_receiverIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type userCreateNestedOneWithoutMessage_message_senderIdTouserInput = {
    create?: XOR<userCreateWithoutMessage_message_senderIdTouserInput, userUncheckedCreateWithoutMessage_message_senderIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutMessage_message_senderIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type userUpdateOneRequiredWithoutMessage_message_receiverIdTouserNestedInput = {
    create?: XOR<userCreateWithoutMessage_message_receiverIdTouserInput, userUncheckedCreateWithoutMessage_message_receiverIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutMessage_message_receiverIdTouserInput
    upsert?: userUpsertWithoutMessage_message_receiverIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutMessage_message_receiverIdTouserInput, userUpdateWithoutMessage_message_receiverIdTouserInput>, userUncheckedUpdateWithoutMessage_message_receiverIdTouserInput>
  }

  export type userUpdateOneRequiredWithoutMessage_message_senderIdTouserNestedInput = {
    create?: XOR<userCreateWithoutMessage_message_senderIdTouserInput, userUncheckedCreateWithoutMessage_message_senderIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutMessage_message_senderIdTouserInput
    upsert?: userUpsertWithoutMessage_message_senderIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutMessage_message_senderIdTouserInput, userUpdateWithoutMessage_message_senderIdTouserInput>, userUncheckedUpdateWithoutMessage_message_senderIdTouserInput>
  }

  export type userCreateNestedOneWithoutNotification_notification_receiverIdTouserInput = {
    create?: XOR<userCreateWithoutNotification_notification_receiverIdTouserInput, userUncheckedCreateWithoutNotification_notification_receiverIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutNotification_notification_receiverIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type userCreateNestedOneWithoutNotification_notification_senderIdTouserInput = {
    create?: XOR<userCreateWithoutNotification_notification_senderIdTouserInput, userUncheckedCreateWithoutNotification_notification_senderIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutNotification_notification_senderIdTouserInput
    connect?: userWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type userUpdateOneRequiredWithoutNotification_notification_receiverIdTouserNestedInput = {
    create?: XOR<userCreateWithoutNotification_notification_receiverIdTouserInput, userUncheckedCreateWithoutNotification_notification_receiverIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutNotification_notification_receiverIdTouserInput
    upsert?: userUpsertWithoutNotification_notification_receiverIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutNotification_notification_receiverIdTouserInput, userUpdateWithoutNotification_notification_receiverIdTouserInput>, userUncheckedUpdateWithoutNotification_notification_receiverIdTouserInput>
  }

  export type userUpdateOneRequiredWithoutNotification_notification_senderIdTouserNestedInput = {
    create?: XOR<userCreateWithoutNotification_notification_senderIdTouserInput, userUncheckedCreateWithoutNotification_notification_senderIdTouserInput>
    connectOrCreate?: userCreateOrConnectWithoutNotification_notification_senderIdTouserInput
    upsert?: userUpsertWithoutNotification_notification_senderIdTouserInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutNotification_notification_senderIdTouserInput, userUpdateWithoutNotification_notification_senderIdTouserInput>, userUncheckedUpdateWithoutNotification_notification_senderIdTouserInput>
  }

  export type artworkCreateNestedOneWithoutReactionInput = {
    create?: XOR<artworkCreateWithoutReactionInput, artworkUncheckedCreateWithoutReactionInput>
    connectOrCreate?: artworkCreateOrConnectWithoutReactionInput
    connect?: artworkWhereUniqueInput
  }

  export type reactiontypeCreateNestedOneWithoutReactionInput = {
    create?: XOR<reactiontypeCreateWithoutReactionInput, reactiontypeUncheckedCreateWithoutReactionInput>
    connectOrCreate?: reactiontypeCreateOrConnectWithoutReactionInput
    connect?: reactiontypeWhereUniqueInput
  }

  export type userCreateNestedOneWithoutReactionInput = {
    create?: XOR<userCreateWithoutReactionInput, userUncheckedCreateWithoutReactionInput>
    connectOrCreate?: userCreateOrConnectWithoutReactionInput
    connect?: userWhereUniqueInput
  }

  export type artworkUpdateOneRequiredWithoutReactionNestedInput = {
    create?: XOR<artworkCreateWithoutReactionInput, artworkUncheckedCreateWithoutReactionInput>
    connectOrCreate?: artworkCreateOrConnectWithoutReactionInput
    upsert?: artworkUpsertWithoutReactionInput
    connect?: artworkWhereUniqueInput
    update?: XOR<XOR<artworkUpdateToOneWithWhereWithoutReactionInput, artworkUpdateWithoutReactionInput>, artworkUncheckedUpdateWithoutReactionInput>
  }

  export type reactiontypeUpdateOneRequiredWithoutReactionNestedInput = {
    create?: XOR<reactiontypeCreateWithoutReactionInput, reactiontypeUncheckedCreateWithoutReactionInput>
    connectOrCreate?: reactiontypeCreateOrConnectWithoutReactionInput
    upsert?: reactiontypeUpsertWithoutReactionInput
    connect?: reactiontypeWhereUniqueInput
    update?: XOR<XOR<reactiontypeUpdateToOneWithWhereWithoutReactionInput, reactiontypeUpdateWithoutReactionInput>, reactiontypeUncheckedUpdateWithoutReactionInput>
  }

  export type userUpdateOneRequiredWithoutReactionNestedInput = {
    create?: XOR<userCreateWithoutReactionInput, userUncheckedCreateWithoutReactionInput>
    connectOrCreate?: userCreateOrConnectWithoutReactionInput
    upsert?: userUpsertWithoutReactionInput
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutReactionInput, userUpdateWithoutReactionInput>, userUncheckedUpdateWithoutReactionInput>
  }

  export type reactionCreateNestedManyWithoutReactiontypeInput = {
    create?: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput> | reactionCreateWithoutReactiontypeInput[] | reactionUncheckedCreateWithoutReactiontypeInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutReactiontypeInput | reactionCreateOrConnectWithoutReactiontypeInput[]
    createMany?: reactionCreateManyReactiontypeInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type reactionUncheckedCreateNestedManyWithoutReactiontypeInput = {
    create?: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput> | reactionCreateWithoutReactiontypeInput[] | reactionUncheckedCreateWithoutReactiontypeInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutReactiontypeInput | reactionCreateOrConnectWithoutReactiontypeInput[]
    createMany?: reactionCreateManyReactiontypeInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type reactionUpdateManyWithoutReactiontypeNestedInput = {
    create?: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput> | reactionCreateWithoutReactiontypeInput[] | reactionUncheckedCreateWithoutReactiontypeInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutReactiontypeInput | reactionCreateOrConnectWithoutReactiontypeInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutReactiontypeInput | reactionUpsertWithWhereUniqueWithoutReactiontypeInput[]
    createMany?: reactionCreateManyReactiontypeInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutReactiontypeInput | reactionUpdateWithWhereUniqueWithoutReactiontypeInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutReactiontypeInput | reactionUpdateManyWithWhereWithoutReactiontypeInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type reactionUncheckedUpdateManyWithoutReactiontypeNestedInput = {
    create?: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput> | reactionCreateWithoutReactiontypeInput[] | reactionUncheckedCreateWithoutReactiontypeInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutReactiontypeInput | reactionCreateOrConnectWithoutReactiontypeInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutReactiontypeInput | reactionUpsertWithWhereUniqueWithoutReactiontypeInput[]
    createMany?: reactionCreateManyReactiontypeInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutReactiontypeInput | reactionUpdateWithWhereUniqueWithoutReactiontypeInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutReactiontypeInput | reactionUpdateManyWithWhereWithoutReactiontypeInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type userCreateNestedManyWithoutRoleInput = {
    create?: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput> | userCreateWithoutRoleInput[] | userUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: userCreateOrConnectWithoutRoleInput | userCreateOrConnectWithoutRoleInput[]
    createMany?: userCreateManyRoleInputEnvelope
    connect?: userWhereUniqueInput | userWhereUniqueInput[]
  }

  export type userUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput> | userCreateWithoutRoleInput[] | userUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: userCreateOrConnectWithoutRoleInput | userCreateOrConnectWithoutRoleInput[]
    createMany?: userCreateManyRoleInputEnvelope
    connect?: userWhereUniqueInput | userWhereUniqueInput[]
  }

  export type userUpdateManyWithoutRoleNestedInput = {
    create?: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput> | userCreateWithoutRoleInput[] | userUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: userCreateOrConnectWithoutRoleInput | userCreateOrConnectWithoutRoleInput[]
    upsert?: userUpsertWithWhereUniqueWithoutRoleInput | userUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: userCreateManyRoleInputEnvelope
    set?: userWhereUniqueInput | userWhereUniqueInput[]
    disconnect?: userWhereUniqueInput | userWhereUniqueInput[]
    delete?: userWhereUniqueInput | userWhereUniqueInput[]
    connect?: userWhereUniqueInput | userWhereUniqueInput[]
    update?: userUpdateWithWhereUniqueWithoutRoleInput | userUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: userUpdateManyWithWhereWithoutRoleInput | userUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: userScalarWhereInput | userScalarWhereInput[]
  }

  export type userUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput> | userCreateWithoutRoleInput[] | userUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: userCreateOrConnectWithoutRoleInput | userCreateOrConnectWithoutRoleInput[]
    upsert?: userUpsertWithWhereUniqueWithoutRoleInput | userUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: userCreateManyRoleInputEnvelope
    set?: userWhereUniqueInput | userWhereUniqueInput[]
    disconnect?: userWhereUniqueInput | userWhereUniqueInput[]
    delete?: userWhereUniqueInput | userWhereUniqueInput[]
    connect?: userWhereUniqueInput | userWhereUniqueInput[]
    update?: userUpdateWithWhereUniqueWithoutRoleInput | userUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: userUpdateManyWithWhereWithoutRoleInput | userUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: userScalarWhereInput | userScalarWhereInput[]
  }

  export type artworkCreateNestedManyWithoutUserInput = {
    create?: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput> | artworkCreateWithoutUserInput[] | artworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutUserInput | artworkCreateOrConnectWithoutUserInput[]
    createMany?: artworkCreateManyUserInputEnvelope
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
  }

  export type commentCreateNestedManyWithoutUserInput = {
    create?: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput> | commentCreateWithoutUserInput[] | commentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: commentCreateOrConnectWithoutUserInput | commentCreateOrConnectWithoutUserInput[]
    createMany?: commentCreateManyUserInputEnvelope
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
  }

  export type followsCreateNestedManyWithoutUser_follows_followerIdTouserInput = {
    create?: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput> | followsCreateWithoutUser_follows_followerIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followerIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followerIdTouserInput | followsCreateOrConnectWithoutUser_follows_followerIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followerIdTouserInputEnvelope
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
  }

  export type followsCreateNestedManyWithoutUser_follows_followingIdTouserInput = {
    create?: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput> | followsCreateWithoutUser_follows_followingIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followingIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followingIdTouserInput | followsCreateOrConnectWithoutUser_follows_followingIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followingIdTouserInputEnvelope
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
  }

  export type messageCreateNestedManyWithoutUser_message_receiverIdTouserInput = {
    create?: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput> | messageCreateWithoutUser_message_receiverIdTouserInput[] | messageUncheckedCreateWithoutUser_message_receiverIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_receiverIdTouserInput | messageCreateOrConnectWithoutUser_message_receiverIdTouserInput[]
    createMany?: messageCreateManyUser_message_receiverIdTouserInputEnvelope
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
  }

  export type messageCreateNestedManyWithoutUser_message_senderIdTouserInput = {
    create?: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput> | messageCreateWithoutUser_message_senderIdTouserInput[] | messageUncheckedCreateWithoutUser_message_senderIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_senderIdTouserInput | messageCreateOrConnectWithoutUser_message_senderIdTouserInput[]
    createMany?: messageCreateManyUser_message_senderIdTouserInputEnvelope
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
  }

  export type notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput = {
    create?: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput> | notificationCreateWithoutUser_notification_receiverIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput | notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_receiverIdTouserInputEnvelope
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
  }

  export type notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput = {
    create?: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput> | notificationCreateWithoutUser_notification_senderIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput | notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_senderIdTouserInputEnvelope
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
  }

  export type reactionCreateNestedManyWithoutUserInput = {
    create?: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput> | reactionCreateWithoutUserInput[] | reactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutUserInput | reactionCreateOrConnectWithoutUserInput[]
    createMany?: reactionCreateManyUserInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type roleCreateNestedOneWithoutUserInput = {
    create?: XOR<roleCreateWithoutUserInput, roleUncheckedCreateWithoutUserInput>
    connectOrCreate?: roleCreateOrConnectWithoutUserInput
    connect?: roleWhereUniqueInput
  }

  export type artworkUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput> | artworkCreateWithoutUserInput[] | artworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutUserInput | artworkCreateOrConnectWithoutUserInput[]
    createMany?: artworkCreateManyUserInputEnvelope
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
  }

  export type commentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput> | commentCreateWithoutUserInput[] | commentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: commentCreateOrConnectWithoutUserInput | commentCreateOrConnectWithoutUserInput[]
    createMany?: commentCreateManyUserInputEnvelope
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
  }

  export type followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput = {
    create?: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput> | followsCreateWithoutUser_follows_followerIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followerIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followerIdTouserInput | followsCreateOrConnectWithoutUser_follows_followerIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followerIdTouserInputEnvelope
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
  }

  export type followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput = {
    create?: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput> | followsCreateWithoutUser_follows_followingIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followingIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followingIdTouserInput | followsCreateOrConnectWithoutUser_follows_followingIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followingIdTouserInputEnvelope
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
  }

  export type messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput = {
    create?: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput> | messageCreateWithoutUser_message_receiverIdTouserInput[] | messageUncheckedCreateWithoutUser_message_receiverIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_receiverIdTouserInput | messageCreateOrConnectWithoutUser_message_receiverIdTouserInput[]
    createMany?: messageCreateManyUser_message_receiverIdTouserInputEnvelope
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
  }

  export type messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput = {
    create?: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput> | messageCreateWithoutUser_message_senderIdTouserInput[] | messageUncheckedCreateWithoutUser_message_senderIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_senderIdTouserInput | messageCreateOrConnectWithoutUser_message_senderIdTouserInput[]
    createMany?: messageCreateManyUser_message_senderIdTouserInputEnvelope
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
  }

  export type notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput = {
    create?: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput> | notificationCreateWithoutUser_notification_receiverIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput | notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_receiverIdTouserInputEnvelope
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
  }

  export type notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput = {
    create?: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput> | notificationCreateWithoutUser_notification_senderIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput | notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_senderIdTouserInputEnvelope
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
  }

  export type reactionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput> | reactionCreateWithoutUserInput[] | reactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutUserInput | reactionCreateOrConnectWithoutUserInput[]
    createMany?: reactionCreateManyUserInputEnvelope
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
  }

  export type artworkUpdateManyWithoutUserNestedInput = {
    create?: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput> | artworkCreateWithoutUserInput[] | artworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutUserInput | artworkCreateOrConnectWithoutUserInput[]
    upsert?: artworkUpsertWithWhereUniqueWithoutUserInput | artworkUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: artworkCreateManyUserInputEnvelope
    set?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    disconnect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    delete?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    update?: artworkUpdateWithWhereUniqueWithoutUserInput | artworkUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: artworkUpdateManyWithWhereWithoutUserInput | artworkUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: artworkScalarWhereInput | artworkScalarWhereInput[]
  }

  export type commentUpdateManyWithoutUserNestedInput = {
    create?: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput> | commentCreateWithoutUserInput[] | commentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: commentCreateOrConnectWithoutUserInput | commentCreateOrConnectWithoutUserInput[]
    upsert?: commentUpsertWithWhereUniqueWithoutUserInput | commentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: commentCreateManyUserInputEnvelope
    set?: commentWhereUniqueInput | commentWhereUniqueInput[]
    disconnect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    delete?: commentWhereUniqueInput | commentWhereUniqueInput[]
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    update?: commentUpdateWithWhereUniqueWithoutUserInput | commentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: commentUpdateManyWithWhereWithoutUserInput | commentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: commentScalarWhereInput | commentScalarWhereInput[]
  }

  export type followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput = {
    create?: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput> | followsCreateWithoutUser_follows_followerIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followerIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followerIdTouserInput | followsCreateOrConnectWithoutUser_follows_followerIdTouserInput[]
    upsert?: followsUpsertWithWhereUniqueWithoutUser_follows_followerIdTouserInput | followsUpsertWithWhereUniqueWithoutUser_follows_followerIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followerIdTouserInputEnvelope
    set?: followsWhereUniqueInput | followsWhereUniqueInput[]
    disconnect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    delete?: followsWhereUniqueInput | followsWhereUniqueInput[]
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    update?: followsUpdateWithWhereUniqueWithoutUser_follows_followerIdTouserInput | followsUpdateWithWhereUniqueWithoutUser_follows_followerIdTouserInput[]
    updateMany?: followsUpdateManyWithWhereWithoutUser_follows_followerIdTouserInput | followsUpdateManyWithWhereWithoutUser_follows_followerIdTouserInput[]
    deleteMany?: followsScalarWhereInput | followsScalarWhereInput[]
  }

  export type followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput = {
    create?: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput> | followsCreateWithoutUser_follows_followingIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followingIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followingIdTouserInput | followsCreateOrConnectWithoutUser_follows_followingIdTouserInput[]
    upsert?: followsUpsertWithWhereUniqueWithoutUser_follows_followingIdTouserInput | followsUpsertWithWhereUniqueWithoutUser_follows_followingIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followingIdTouserInputEnvelope
    set?: followsWhereUniqueInput | followsWhereUniqueInput[]
    disconnect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    delete?: followsWhereUniqueInput | followsWhereUniqueInput[]
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    update?: followsUpdateWithWhereUniqueWithoutUser_follows_followingIdTouserInput | followsUpdateWithWhereUniqueWithoutUser_follows_followingIdTouserInput[]
    updateMany?: followsUpdateManyWithWhereWithoutUser_follows_followingIdTouserInput | followsUpdateManyWithWhereWithoutUser_follows_followingIdTouserInput[]
    deleteMany?: followsScalarWhereInput | followsScalarWhereInput[]
  }

  export type messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput = {
    create?: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput> | messageCreateWithoutUser_message_receiverIdTouserInput[] | messageUncheckedCreateWithoutUser_message_receiverIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_receiverIdTouserInput | messageCreateOrConnectWithoutUser_message_receiverIdTouserInput[]
    upsert?: messageUpsertWithWhereUniqueWithoutUser_message_receiverIdTouserInput | messageUpsertWithWhereUniqueWithoutUser_message_receiverIdTouserInput[]
    createMany?: messageCreateManyUser_message_receiverIdTouserInputEnvelope
    set?: messageWhereUniqueInput | messageWhereUniqueInput[]
    disconnect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    delete?: messageWhereUniqueInput | messageWhereUniqueInput[]
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    update?: messageUpdateWithWhereUniqueWithoutUser_message_receiverIdTouserInput | messageUpdateWithWhereUniqueWithoutUser_message_receiverIdTouserInput[]
    updateMany?: messageUpdateManyWithWhereWithoutUser_message_receiverIdTouserInput | messageUpdateManyWithWhereWithoutUser_message_receiverIdTouserInput[]
    deleteMany?: messageScalarWhereInput | messageScalarWhereInput[]
  }

  export type messageUpdateManyWithoutUser_message_senderIdTouserNestedInput = {
    create?: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput> | messageCreateWithoutUser_message_senderIdTouserInput[] | messageUncheckedCreateWithoutUser_message_senderIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_senderIdTouserInput | messageCreateOrConnectWithoutUser_message_senderIdTouserInput[]
    upsert?: messageUpsertWithWhereUniqueWithoutUser_message_senderIdTouserInput | messageUpsertWithWhereUniqueWithoutUser_message_senderIdTouserInput[]
    createMany?: messageCreateManyUser_message_senderIdTouserInputEnvelope
    set?: messageWhereUniqueInput | messageWhereUniqueInput[]
    disconnect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    delete?: messageWhereUniqueInput | messageWhereUniqueInput[]
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    update?: messageUpdateWithWhereUniqueWithoutUser_message_senderIdTouserInput | messageUpdateWithWhereUniqueWithoutUser_message_senderIdTouserInput[]
    updateMany?: messageUpdateManyWithWhereWithoutUser_message_senderIdTouserInput | messageUpdateManyWithWhereWithoutUser_message_senderIdTouserInput[]
    deleteMany?: messageScalarWhereInput | messageScalarWhereInput[]
  }

  export type notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput = {
    create?: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput> | notificationCreateWithoutUser_notification_receiverIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput | notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput[]
    upsert?: notificationUpsertWithWhereUniqueWithoutUser_notification_receiverIdTouserInput | notificationUpsertWithWhereUniqueWithoutUser_notification_receiverIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_receiverIdTouserInputEnvelope
    set?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    disconnect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    delete?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    update?: notificationUpdateWithWhereUniqueWithoutUser_notification_receiverIdTouserInput | notificationUpdateWithWhereUniqueWithoutUser_notification_receiverIdTouserInput[]
    updateMany?: notificationUpdateManyWithWhereWithoutUser_notification_receiverIdTouserInput | notificationUpdateManyWithWhereWithoutUser_notification_receiverIdTouserInput[]
    deleteMany?: notificationScalarWhereInput | notificationScalarWhereInput[]
  }

  export type notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput = {
    create?: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput> | notificationCreateWithoutUser_notification_senderIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput | notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput[]
    upsert?: notificationUpsertWithWhereUniqueWithoutUser_notification_senderIdTouserInput | notificationUpsertWithWhereUniqueWithoutUser_notification_senderIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_senderIdTouserInputEnvelope
    set?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    disconnect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    delete?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    update?: notificationUpdateWithWhereUniqueWithoutUser_notification_senderIdTouserInput | notificationUpdateWithWhereUniqueWithoutUser_notification_senderIdTouserInput[]
    updateMany?: notificationUpdateManyWithWhereWithoutUser_notification_senderIdTouserInput | notificationUpdateManyWithWhereWithoutUser_notification_senderIdTouserInput[]
    deleteMany?: notificationScalarWhereInput | notificationScalarWhereInput[]
  }

  export type reactionUpdateManyWithoutUserNestedInput = {
    create?: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput> | reactionCreateWithoutUserInput[] | reactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutUserInput | reactionCreateOrConnectWithoutUserInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutUserInput | reactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: reactionCreateManyUserInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutUserInput | reactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutUserInput | reactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type roleUpdateOneRequiredWithoutUserNestedInput = {
    create?: XOR<roleCreateWithoutUserInput, roleUncheckedCreateWithoutUserInput>
    connectOrCreate?: roleCreateOrConnectWithoutUserInput
    upsert?: roleUpsertWithoutUserInput
    connect?: roleWhereUniqueInput
    update?: XOR<XOR<roleUpdateToOneWithWhereWithoutUserInput, roleUpdateWithoutUserInput>, roleUncheckedUpdateWithoutUserInput>
  }

  export type artworkUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput> | artworkCreateWithoutUserInput[] | artworkUncheckedCreateWithoutUserInput[]
    connectOrCreate?: artworkCreateOrConnectWithoutUserInput | artworkCreateOrConnectWithoutUserInput[]
    upsert?: artworkUpsertWithWhereUniqueWithoutUserInput | artworkUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: artworkCreateManyUserInputEnvelope
    set?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    disconnect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    delete?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    connect?: artworkWhereUniqueInput | artworkWhereUniqueInput[]
    update?: artworkUpdateWithWhereUniqueWithoutUserInput | artworkUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: artworkUpdateManyWithWhereWithoutUserInput | artworkUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: artworkScalarWhereInput | artworkScalarWhereInput[]
  }

  export type commentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput> | commentCreateWithoutUserInput[] | commentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: commentCreateOrConnectWithoutUserInput | commentCreateOrConnectWithoutUserInput[]
    upsert?: commentUpsertWithWhereUniqueWithoutUserInput | commentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: commentCreateManyUserInputEnvelope
    set?: commentWhereUniqueInput | commentWhereUniqueInput[]
    disconnect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    delete?: commentWhereUniqueInput | commentWhereUniqueInput[]
    connect?: commentWhereUniqueInput | commentWhereUniqueInput[]
    update?: commentUpdateWithWhereUniqueWithoutUserInput | commentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: commentUpdateManyWithWhereWithoutUserInput | commentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: commentScalarWhereInput | commentScalarWhereInput[]
  }

  export type followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput = {
    create?: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput> | followsCreateWithoutUser_follows_followerIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followerIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followerIdTouserInput | followsCreateOrConnectWithoutUser_follows_followerIdTouserInput[]
    upsert?: followsUpsertWithWhereUniqueWithoutUser_follows_followerIdTouserInput | followsUpsertWithWhereUniqueWithoutUser_follows_followerIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followerIdTouserInputEnvelope
    set?: followsWhereUniqueInput | followsWhereUniqueInput[]
    disconnect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    delete?: followsWhereUniqueInput | followsWhereUniqueInput[]
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    update?: followsUpdateWithWhereUniqueWithoutUser_follows_followerIdTouserInput | followsUpdateWithWhereUniqueWithoutUser_follows_followerIdTouserInput[]
    updateMany?: followsUpdateManyWithWhereWithoutUser_follows_followerIdTouserInput | followsUpdateManyWithWhereWithoutUser_follows_followerIdTouserInput[]
    deleteMany?: followsScalarWhereInput | followsScalarWhereInput[]
  }

  export type followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput = {
    create?: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput> | followsCreateWithoutUser_follows_followingIdTouserInput[] | followsUncheckedCreateWithoutUser_follows_followingIdTouserInput[]
    connectOrCreate?: followsCreateOrConnectWithoutUser_follows_followingIdTouserInput | followsCreateOrConnectWithoutUser_follows_followingIdTouserInput[]
    upsert?: followsUpsertWithWhereUniqueWithoutUser_follows_followingIdTouserInput | followsUpsertWithWhereUniqueWithoutUser_follows_followingIdTouserInput[]
    createMany?: followsCreateManyUser_follows_followingIdTouserInputEnvelope
    set?: followsWhereUniqueInput | followsWhereUniqueInput[]
    disconnect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    delete?: followsWhereUniqueInput | followsWhereUniqueInput[]
    connect?: followsWhereUniqueInput | followsWhereUniqueInput[]
    update?: followsUpdateWithWhereUniqueWithoutUser_follows_followingIdTouserInput | followsUpdateWithWhereUniqueWithoutUser_follows_followingIdTouserInput[]
    updateMany?: followsUpdateManyWithWhereWithoutUser_follows_followingIdTouserInput | followsUpdateManyWithWhereWithoutUser_follows_followingIdTouserInput[]
    deleteMany?: followsScalarWhereInput | followsScalarWhereInput[]
  }

  export type messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput = {
    create?: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput> | messageCreateWithoutUser_message_receiverIdTouserInput[] | messageUncheckedCreateWithoutUser_message_receiverIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_receiverIdTouserInput | messageCreateOrConnectWithoutUser_message_receiverIdTouserInput[]
    upsert?: messageUpsertWithWhereUniqueWithoutUser_message_receiverIdTouserInput | messageUpsertWithWhereUniqueWithoutUser_message_receiverIdTouserInput[]
    createMany?: messageCreateManyUser_message_receiverIdTouserInputEnvelope
    set?: messageWhereUniqueInput | messageWhereUniqueInput[]
    disconnect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    delete?: messageWhereUniqueInput | messageWhereUniqueInput[]
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    update?: messageUpdateWithWhereUniqueWithoutUser_message_receiverIdTouserInput | messageUpdateWithWhereUniqueWithoutUser_message_receiverIdTouserInput[]
    updateMany?: messageUpdateManyWithWhereWithoutUser_message_receiverIdTouserInput | messageUpdateManyWithWhereWithoutUser_message_receiverIdTouserInput[]
    deleteMany?: messageScalarWhereInput | messageScalarWhereInput[]
  }

  export type messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput = {
    create?: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput> | messageCreateWithoutUser_message_senderIdTouserInput[] | messageUncheckedCreateWithoutUser_message_senderIdTouserInput[]
    connectOrCreate?: messageCreateOrConnectWithoutUser_message_senderIdTouserInput | messageCreateOrConnectWithoutUser_message_senderIdTouserInput[]
    upsert?: messageUpsertWithWhereUniqueWithoutUser_message_senderIdTouserInput | messageUpsertWithWhereUniqueWithoutUser_message_senderIdTouserInput[]
    createMany?: messageCreateManyUser_message_senderIdTouserInputEnvelope
    set?: messageWhereUniqueInput | messageWhereUniqueInput[]
    disconnect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    delete?: messageWhereUniqueInput | messageWhereUniqueInput[]
    connect?: messageWhereUniqueInput | messageWhereUniqueInput[]
    update?: messageUpdateWithWhereUniqueWithoutUser_message_senderIdTouserInput | messageUpdateWithWhereUniqueWithoutUser_message_senderIdTouserInput[]
    updateMany?: messageUpdateManyWithWhereWithoutUser_message_senderIdTouserInput | messageUpdateManyWithWhereWithoutUser_message_senderIdTouserInput[]
    deleteMany?: messageScalarWhereInput | messageScalarWhereInput[]
  }

  export type notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput = {
    create?: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput> | notificationCreateWithoutUser_notification_receiverIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput | notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput[]
    upsert?: notificationUpsertWithWhereUniqueWithoutUser_notification_receiverIdTouserInput | notificationUpsertWithWhereUniqueWithoutUser_notification_receiverIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_receiverIdTouserInputEnvelope
    set?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    disconnect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    delete?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    update?: notificationUpdateWithWhereUniqueWithoutUser_notification_receiverIdTouserInput | notificationUpdateWithWhereUniqueWithoutUser_notification_receiverIdTouserInput[]
    updateMany?: notificationUpdateManyWithWhereWithoutUser_notification_receiverIdTouserInput | notificationUpdateManyWithWhereWithoutUser_notification_receiverIdTouserInput[]
    deleteMany?: notificationScalarWhereInput | notificationScalarWhereInput[]
  }

  export type notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput = {
    create?: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput> | notificationCreateWithoutUser_notification_senderIdTouserInput[] | notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput[]
    connectOrCreate?: notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput | notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput[]
    upsert?: notificationUpsertWithWhereUniqueWithoutUser_notification_senderIdTouserInput | notificationUpsertWithWhereUniqueWithoutUser_notification_senderIdTouserInput[]
    createMany?: notificationCreateManyUser_notification_senderIdTouserInputEnvelope
    set?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    disconnect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    delete?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    connect?: notificationWhereUniqueInput | notificationWhereUniqueInput[]
    update?: notificationUpdateWithWhereUniqueWithoutUser_notification_senderIdTouserInput | notificationUpdateWithWhereUniqueWithoutUser_notification_senderIdTouserInput[]
    updateMany?: notificationUpdateManyWithWhereWithoutUser_notification_senderIdTouserInput | notificationUpdateManyWithWhereWithoutUser_notification_senderIdTouserInput[]
    deleteMany?: notificationScalarWhereInput | notificationScalarWhereInput[]
  }

  export type reactionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput> | reactionCreateWithoutUserInput[] | reactionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: reactionCreateOrConnectWithoutUserInput | reactionCreateOrConnectWithoutUserInput[]
    upsert?: reactionUpsertWithWhereUniqueWithoutUserInput | reactionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: reactionCreateManyUserInputEnvelope
    set?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    disconnect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    delete?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    connect?: reactionWhereUniqueInput | reactionWhereUniqueInput[]
    update?: reactionUpdateWithWhereUniqueWithoutUserInput | reactionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: reactionUpdateManyWithWhereWithoutUserInput | reactionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: reactionScalarWhereInput | reactionScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type userCreateWithoutArtworkInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutArtworkInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutArtworkInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutArtworkInput, userUncheckedCreateWithoutArtworkInput>
  }

  export type categoryCreateWithoutArtworkInput = {
    name: string
  }

  export type categoryUncheckedCreateWithoutArtworkInput = {
    id?: number
    name: string
  }

  export type categoryCreateOrConnectWithoutArtworkInput = {
    where: categoryWhereUniqueInput
    create: XOR<categoryCreateWithoutArtworkInput, categoryUncheckedCreateWithoutArtworkInput>
  }

  export type artworkhashtagCreateWithoutArtworkInput = {
    hashtag: hashtagCreateNestedOneWithoutArtworkhashtagInput
  }

  export type artworkhashtagUncheckedCreateWithoutArtworkInput = {
    hashtagId: number
  }

  export type artworkhashtagCreateOrConnectWithoutArtworkInput = {
    where: artworkhashtagWhereUniqueInput
    create: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput>
  }

  export type artworkhashtagCreateManyArtworkInputEnvelope = {
    data: artworkhashtagCreateManyArtworkInput | artworkhashtagCreateManyArtworkInput[]
    skipDuplicates?: boolean
  }

  export type commentCreateWithoutArtworkInput = {
    content: string
    image_user: string
    parentId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
    user: userCreateNestedOneWithoutCommentInput
  }

  export type commentUncheckedCreateWithoutArtworkInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    authorId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type commentCreateOrConnectWithoutArtworkInput = {
    where: commentWhereUniqueInput
    create: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput>
  }

  export type commentCreateManyArtworkInputEnvelope = {
    data: commentCreateManyArtworkInput | commentCreateManyArtworkInput[]
    skipDuplicates?: boolean
  }

  export type reactionCreateWithoutArtworkInput = {
    createdAt?: Date | string
    reactiontype: reactiontypeCreateNestedOneWithoutReactionInput
    user: userCreateNestedOneWithoutReactionInput
  }

  export type reactionUncheckedCreateWithoutArtworkInput = {
    userId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type reactionCreateOrConnectWithoutArtworkInput = {
    where: reactionWhereUniqueInput
    create: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput>
  }

  export type reactionCreateManyArtworkInputEnvelope = {
    data: reactionCreateManyArtworkInput | reactionCreateManyArtworkInput[]
    skipDuplicates?: boolean
  }

  export type userUpsertWithoutArtworkInput = {
    update: XOR<userUpdateWithoutArtworkInput, userUncheckedUpdateWithoutArtworkInput>
    create: XOR<userCreateWithoutArtworkInput, userUncheckedCreateWithoutArtworkInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutArtworkInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutArtworkInput, userUncheckedUpdateWithoutArtworkInput>
  }

  export type userUpdateWithoutArtworkInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutArtworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type categoryUpsertWithoutArtworkInput = {
    update: XOR<categoryUpdateWithoutArtworkInput, categoryUncheckedUpdateWithoutArtworkInput>
    create: XOR<categoryCreateWithoutArtworkInput, categoryUncheckedCreateWithoutArtworkInput>
    where?: categoryWhereInput
  }

  export type categoryUpdateToOneWithWhereWithoutArtworkInput = {
    where?: categoryWhereInput
    data: XOR<categoryUpdateWithoutArtworkInput, categoryUncheckedUpdateWithoutArtworkInput>
  }

  export type categoryUpdateWithoutArtworkInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type categoryUncheckedUpdateWithoutArtworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type artworkhashtagUpsertWithWhereUniqueWithoutArtworkInput = {
    where: artworkhashtagWhereUniqueInput
    update: XOR<artworkhashtagUpdateWithoutArtworkInput, artworkhashtagUncheckedUpdateWithoutArtworkInput>
    create: XOR<artworkhashtagCreateWithoutArtworkInput, artworkhashtagUncheckedCreateWithoutArtworkInput>
  }

  export type artworkhashtagUpdateWithWhereUniqueWithoutArtworkInput = {
    where: artworkhashtagWhereUniqueInput
    data: XOR<artworkhashtagUpdateWithoutArtworkInput, artworkhashtagUncheckedUpdateWithoutArtworkInput>
  }

  export type artworkhashtagUpdateManyWithWhereWithoutArtworkInput = {
    where: artworkhashtagScalarWhereInput
    data: XOR<artworkhashtagUpdateManyMutationInput, artworkhashtagUncheckedUpdateManyWithoutArtworkInput>
  }

  export type artworkhashtagScalarWhereInput = {
    AND?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
    OR?: artworkhashtagScalarWhereInput[]
    NOT?: artworkhashtagScalarWhereInput | artworkhashtagScalarWhereInput[]
    artworkId?: IntFilter<"artworkhashtag"> | number
    hashtagId?: IntFilter<"artworkhashtag"> | number
  }

  export type commentUpsertWithWhereUniqueWithoutArtworkInput = {
    where: commentWhereUniqueInput
    update: XOR<commentUpdateWithoutArtworkInput, commentUncheckedUpdateWithoutArtworkInput>
    create: XOR<commentCreateWithoutArtworkInput, commentUncheckedCreateWithoutArtworkInput>
  }

  export type commentUpdateWithWhereUniqueWithoutArtworkInput = {
    where: commentWhereUniqueInput
    data: XOR<commentUpdateWithoutArtworkInput, commentUncheckedUpdateWithoutArtworkInput>
  }

  export type commentUpdateManyWithWhereWithoutArtworkInput = {
    where: commentScalarWhereInput
    data: XOR<commentUpdateManyMutationInput, commentUncheckedUpdateManyWithoutArtworkInput>
  }

  export type commentScalarWhereInput = {
    AND?: commentScalarWhereInput | commentScalarWhereInput[]
    OR?: commentScalarWhereInput[]
    NOT?: commentScalarWhereInput | commentScalarWhereInput[]
    id?: IntFilter<"comment"> | number
    content?: StringFilter<"comment"> | string
    image_user?: StringFilter<"comment"> | string
    parentId?: IntFilter<"comment"> | number
    authorId?: IntFilter<"comment"> | number
    artworkId?: IntFilter<"comment"> | number
    createdAt?: DateTimeFilter<"comment"> | Date | string
    name_user?: StringFilter<"comment"> | string
    isDeleted?: BoolFilter<"comment"> | boolean
  }

  export type reactionUpsertWithWhereUniqueWithoutArtworkInput = {
    where: reactionWhereUniqueInput
    update: XOR<reactionUpdateWithoutArtworkInput, reactionUncheckedUpdateWithoutArtworkInput>
    create: XOR<reactionCreateWithoutArtworkInput, reactionUncheckedCreateWithoutArtworkInput>
  }

  export type reactionUpdateWithWhereUniqueWithoutArtworkInput = {
    where: reactionWhereUniqueInput
    data: XOR<reactionUpdateWithoutArtworkInput, reactionUncheckedUpdateWithoutArtworkInput>
  }

  export type reactionUpdateManyWithWhereWithoutArtworkInput = {
    where: reactionScalarWhereInput
    data: XOR<reactionUpdateManyMutationInput, reactionUncheckedUpdateManyWithoutArtworkInput>
  }

  export type reactionScalarWhereInput = {
    AND?: reactionScalarWhereInput | reactionScalarWhereInput[]
    OR?: reactionScalarWhereInput[]
    NOT?: reactionScalarWhereInput | reactionScalarWhereInput[]
    userId?: IntFilter<"reaction"> | number
    artworkId?: IntFilter<"reaction"> | number
    reactionTypeId?: IntFilter<"reaction"> | number
    createdAt?: DateTimeFilter<"reaction"> | Date | string
  }

  export type artworkCreateWithoutArtworkhashtagInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    user: userCreateNestedOneWithoutArtworkInput
    category: categoryCreateNestedOneWithoutArtworkInput
    comment?: commentCreateNestedManyWithoutArtworkInput
    reaction?: reactionCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateWithoutArtworkhashtagInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views?: number
    comment?: commentUncheckedCreateNestedManyWithoutArtworkInput
    reaction?: reactionUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkCreateOrConnectWithoutArtworkhashtagInput = {
    where: artworkWhereUniqueInput
    create: XOR<artworkCreateWithoutArtworkhashtagInput, artworkUncheckedCreateWithoutArtworkhashtagInput>
  }

  export type hashtagCreateWithoutArtworkhashtagInput = {
    name: string
  }

  export type hashtagUncheckedCreateWithoutArtworkhashtagInput = {
    id?: number
    name: string
  }

  export type hashtagCreateOrConnectWithoutArtworkhashtagInput = {
    where: hashtagWhereUniqueInput
    create: XOR<hashtagCreateWithoutArtworkhashtagInput, hashtagUncheckedCreateWithoutArtworkhashtagInput>
  }

  export type artworkUpsertWithoutArtworkhashtagInput = {
    update: XOR<artworkUpdateWithoutArtworkhashtagInput, artworkUncheckedUpdateWithoutArtworkhashtagInput>
    create: XOR<artworkCreateWithoutArtworkhashtagInput, artworkUncheckedCreateWithoutArtworkhashtagInput>
    where?: artworkWhereInput
  }

  export type artworkUpdateToOneWithWhereWithoutArtworkhashtagInput = {
    where?: artworkWhereInput
    data: XOR<artworkUpdateWithoutArtworkhashtagInput, artworkUncheckedUpdateWithoutArtworkhashtagInput>
  }

  export type artworkUpdateWithoutArtworkhashtagInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    user?: userUpdateOneRequiredWithoutArtworkNestedInput
    category?: categoryUpdateOneRequiredWithoutArtworkNestedInput
    comment?: commentUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateWithoutArtworkhashtagInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    comment?: commentUncheckedUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type hashtagUpsertWithoutArtworkhashtagInput = {
    update: XOR<hashtagUpdateWithoutArtworkhashtagInput, hashtagUncheckedUpdateWithoutArtworkhashtagInput>
    create: XOR<hashtagCreateWithoutArtworkhashtagInput, hashtagUncheckedCreateWithoutArtworkhashtagInput>
    where?: hashtagWhereInput
  }

  export type hashtagUpdateToOneWithWhereWithoutArtworkhashtagInput = {
    where?: hashtagWhereInput
    data: XOR<hashtagUpdateWithoutArtworkhashtagInput, hashtagUncheckedUpdateWithoutArtworkhashtagInput>
  }

  export type hashtagUpdateWithoutArtworkhashtagInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type hashtagUncheckedUpdateWithoutArtworkhashtagInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type artworkCreateWithoutCategoryInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    user: userCreateNestedOneWithoutArtworkInput
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutArtworkInput
    comment?: commentCreateNestedManyWithoutArtworkInput
    reaction?: reactionCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateWithoutCategoryInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    views?: number
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput
    comment?: commentUncheckedCreateNestedManyWithoutArtworkInput
    reaction?: reactionUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkCreateOrConnectWithoutCategoryInput = {
    where: artworkWhereUniqueInput
    create: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput>
  }

  export type artworkCreateManyCategoryInputEnvelope = {
    data: artworkCreateManyCategoryInput | artworkCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type artworkUpsertWithWhereUniqueWithoutCategoryInput = {
    where: artworkWhereUniqueInput
    update: XOR<artworkUpdateWithoutCategoryInput, artworkUncheckedUpdateWithoutCategoryInput>
    create: XOR<artworkCreateWithoutCategoryInput, artworkUncheckedCreateWithoutCategoryInput>
  }

  export type artworkUpdateWithWhereUniqueWithoutCategoryInput = {
    where: artworkWhereUniqueInput
    data: XOR<artworkUpdateWithoutCategoryInput, artworkUncheckedUpdateWithoutCategoryInput>
  }

  export type artworkUpdateManyWithWhereWithoutCategoryInput = {
    where: artworkScalarWhereInput
    data: XOR<artworkUpdateManyMutationInput, artworkUncheckedUpdateManyWithoutCategoryInput>
  }

  export type artworkScalarWhereInput = {
    AND?: artworkScalarWhereInput | artworkScalarWhereInput[]
    OR?: artworkScalarWhereInput[]
    NOT?: artworkScalarWhereInput | artworkScalarWhereInput[]
    id?: IntFilter<"artwork"> | number
    title?: StringFilter<"artwork"> | string
    description?: StringNullableFilter<"artwork"> | string | null
    price?: FloatNullableFilter<"artwork"> | number | null
    status?: StringFilter<"artwork"> | string
    createdAt?: DateTimeFilter<"artwork"> | Date | string
    updatedAt?: DateTimeFilter<"artwork"> | Date | string
    dimensions?: StringNullableFilter<"artwork"> | string | null
    imageUrls?: StringFilter<"artwork"> | string
    authorId?: IntFilter<"artwork"> | number
    categoryId?: IntFilter<"artwork"> | number
    views?: IntFilter<"artwork"> | number
  }

  export type artworkCreateWithoutCommentInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    user: userCreateNestedOneWithoutArtworkInput
    category: categoryCreateNestedOneWithoutArtworkInput
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutArtworkInput
    reaction?: reactionCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateWithoutCommentInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views?: number
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput
    reaction?: reactionUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkCreateOrConnectWithoutCommentInput = {
    where: artworkWhereUniqueInput
    create: XOR<artworkCreateWithoutCommentInput, artworkUncheckedCreateWithoutCommentInput>
  }

  export type userCreateWithoutCommentInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutCommentInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutCommentInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutCommentInput, userUncheckedCreateWithoutCommentInput>
  }

  export type artworkUpsertWithoutCommentInput = {
    update: XOR<artworkUpdateWithoutCommentInput, artworkUncheckedUpdateWithoutCommentInput>
    create: XOR<artworkCreateWithoutCommentInput, artworkUncheckedCreateWithoutCommentInput>
    where?: artworkWhereInput
  }

  export type artworkUpdateToOneWithWhereWithoutCommentInput = {
    where?: artworkWhereInput
    data: XOR<artworkUpdateWithoutCommentInput, artworkUncheckedUpdateWithoutCommentInput>
  }

  export type artworkUpdateWithoutCommentInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    user?: userUpdateOneRequiredWithoutArtworkNestedInput
    category?: categoryUpdateOneRequiredWithoutArtworkNestedInput
    artworkhashtag?: artworkhashtagUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateWithoutCommentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type userUpsertWithoutCommentInput = {
    update: XOR<userUpdateWithoutCommentInput, userUncheckedUpdateWithoutCommentInput>
    create: XOR<userCreateWithoutCommentInput, userUncheckedCreateWithoutCommentInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutCommentInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutCommentInput, userUncheckedUpdateWithoutCommentInput>
  }

  export type userUpdateWithoutCommentInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutCommentInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userCreateWithoutFollows_follows_followerIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutFollows_follows_followerIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutFollows_follows_followerIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutFollows_follows_followerIdTouserInput, userUncheckedCreateWithoutFollows_follows_followerIdTouserInput>
  }

  export type userCreateWithoutFollows_follows_followingIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutFollows_follows_followingIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutFollows_follows_followingIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutFollows_follows_followingIdTouserInput, userUncheckedCreateWithoutFollows_follows_followingIdTouserInput>
  }

  export type userUpsertWithoutFollows_follows_followerIdTouserInput = {
    update: XOR<userUpdateWithoutFollows_follows_followerIdTouserInput, userUncheckedUpdateWithoutFollows_follows_followerIdTouserInput>
    create: XOR<userCreateWithoutFollows_follows_followerIdTouserInput, userUncheckedCreateWithoutFollows_follows_followerIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutFollows_follows_followerIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutFollows_follows_followerIdTouserInput, userUncheckedUpdateWithoutFollows_follows_followerIdTouserInput>
  }

  export type userUpdateWithoutFollows_follows_followerIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutFollows_follows_followerIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userUpsertWithoutFollows_follows_followingIdTouserInput = {
    update: XOR<userUpdateWithoutFollows_follows_followingIdTouserInput, userUncheckedUpdateWithoutFollows_follows_followingIdTouserInput>
    create: XOR<userCreateWithoutFollows_follows_followingIdTouserInput, userUncheckedCreateWithoutFollows_follows_followingIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutFollows_follows_followingIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutFollows_follows_followingIdTouserInput, userUncheckedUpdateWithoutFollows_follows_followingIdTouserInput>
  }

  export type userUpdateWithoutFollows_follows_followingIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutFollows_follows_followingIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type artworkhashtagCreateWithoutHashtagInput = {
    artwork: artworkCreateNestedOneWithoutArtworkhashtagInput
  }

  export type artworkhashtagUncheckedCreateWithoutHashtagInput = {
    artworkId: number
  }

  export type artworkhashtagCreateOrConnectWithoutHashtagInput = {
    where: artworkhashtagWhereUniqueInput
    create: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput>
  }

  export type artworkhashtagCreateManyHashtagInputEnvelope = {
    data: artworkhashtagCreateManyHashtagInput | artworkhashtagCreateManyHashtagInput[]
    skipDuplicates?: boolean
  }

  export type artworkhashtagUpsertWithWhereUniqueWithoutHashtagInput = {
    where: artworkhashtagWhereUniqueInput
    update: XOR<artworkhashtagUpdateWithoutHashtagInput, artworkhashtagUncheckedUpdateWithoutHashtagInput>
    create: XOR<artworkhashtagCreateWithoutHashtagInput, artworkhashtagUncheckedCreateWithoutHashtagInput>
  }

  export type artworkhashtagUpdateWithWhereUniqueWithoutHashtagInput = {
    where: artworkhashtagWhereUniqueInput
    data: XOR<artworkhashtagUpdateWithoutHashtagInput, artworkhashtagUncheckedUpdateWithoutHashtagInput>
  }

  export type artworkhashtagUpdateManyWithWhereWithoutHashtagInput = {
    where: artworkhashtagScalarWhereInput
    data: XOR<artworkhashtagUpdateManyMutationInput, artworkhashtagUncheckedUpdateManyWithoutHashtagInput>
  }

  export type userCreateWithoutMessage_message_receiverIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutMessage_message_receiverIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutMessage_message_receiverIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutMessage_message_receiverIdTouserInput, userUncheckedCreateWithoutMessage_message_receiverIdTouserInput>
  }

  export type userCreateWithoutMessage_message_senderIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutMessage_message_senderIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutMessage_message_senderIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutMessage_message_senderIdTouserInput, userUncheckedCreateWithoutMessage_message_senderIdTouserInput>
  }

  export type userUpsertWithoutMessage_message_receiverIdTouserInput = {
    update: XOR<userUpdateWithoutMessage_message_receiverIdTouserInput, userUncheckedUpdateWithoutMessage_message_receiverIdTouserInput>
    create: XOR<userCreateWithoutMessage_message_receiverIdTouserInput, userUncheckedCreateWithoutMessage_message_receiverIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutMessage_message_receiverIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutMessage_message_receiverIdTouserInput, userUncheckedUpdateWithoutMessage_message_receiverIdTouserInput>
  }

  export type userUpdateWithoutMessage_message_receiverIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutMessage_message_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userUpsertWithoutMessage_message_senderIdTouserInput = {
    update: XOR<userUpdateWithoutMessage_message_senderIdTouserInput, userUncheckedUpdateWithoutMessage_message_senderIdTouserInput>
    create: XOR<userCreateWithoutMessage_message_senderIdTouserInput, userUncheckedCreateWithoutMessage_message_senderIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutMessage_message_senderIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutMessage_message_senderIdTouserInput, userUncheckedUpdateWithoutMessage_message_senderIdTouserInput>
  }

  export type userUpdateWithoutMessage_message_senderIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutMessage_message_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userCreateWithoutNotification_notification_receiverIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutNotification_notification_receiverIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutNotification_notification_receiverIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutNotification_notification_receiverIdTouserInput, userUncheckedCreateWithoutNotification_notification_receiverIdTouserInput>
  }

  export type userCreateWithoutNotification_notification_senderIdTouserInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutNotification_notification_senderIdTouserInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutNotification_notification_senderIdTouserInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutNotification_notification_senderIdTouserInput, userUncheckedCreateWithoutNotification_notification_senderIdTouserInput>
  }

  export type userUpsertWithoutNotification_notification_receiverIdTouserInput = {
    update: XOR<userUpdateWithoutNotification_notification_receiverIdTouserInput, userUncheckedUpdateWithoutNotification_notification_receiverIdTouserInput>
    create: XOR<userCreateWithoutNotification_notification_receiverIdTouserInput, userUncheckedCreateWithoutNotification_notification_receiverIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutNotification_notification_receiverIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutNotification_notification_receiverIdTouserInput, userUncheckedUpdateWithoutNotification_notification_receiverIdTouserInput>
  }

  export type userUpdateWithoutNotification_notification_receiverIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutNotification_notification_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userUpsertWithoutNotification_notification_senderIdTouserInput = {
    update: XOR<userUpdateWithoutNotification_notification_senderIdTouserInput, userUncheckedUpdateWithoutNotification_notification_senderIdTouserInput>
    create: XOR<userCreateWithoutNotification_notification_senderIdTouserInput, userUncheckedCreateWithoutNotification_notification_senderIdTouserInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutNotification_notification_senderIdTouserInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutNotification_notification_senderIdTouserInput, userUncheckedUpdateWithoutNotification_notification_senderIdTouserInput>
  }

  export type userUpdateWithoutNotification_notification_senderIdTouserInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutNotification_notification_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type artworkCreateWithoutReactionInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    user: userCreateNestedOneWithoutArtworkInput
    category: categoryCreateNestedOneWithoutArtworkInput
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutArtworkInput
    comment?: commentCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateWithoutReactionInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    categoryId: number
    views?: number
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput
    comment?: commentUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkCreateOrConnectWithoutReactionInput = {
    where: artworkWhereUniqueInput
    create: XOR<artworkCreateWithoutReactionInput, artworkUncheckedCreateWithoutReactionInput>
  }

  export type reactiontypeCreateWithoutReactionInput = {
    name: string
  }

  export type reactiontypeUncheckedCreateWithoutReactionInput = {
    id?: number
    name: string
  }

  export type reactiontypeCreateOrConnectWithoutReactionInput = {
    where: reactiontypeWhereUniqueInput
    create: XOR<reactiontypeCreateWithoutReactionInput, reactiontypeUncheckedCreateWithoutReactionInput>
  }

  export type userCreateWithoutReactionInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    role: roleCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutReactionInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    roleId: number
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
  }

  export type userCreateOrConnectWithoutReactionInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutReactionInput, userUncheckedCreateWithoutReactionInput>
  }

  export type artworkUpsertWithoutReactionInput = {
    update: XOR<artworkUpdateWithoutReactionInput, artworkUncheckedUpdateWithoutReactionInput>
    create: XOR<artworkCreateWithoutReactionInput, artworkUncheckedCreateWithoutReactionInput>
    where?: artworkWhereInput
  }

  export type artworkUpdateToOneWithWhereWithoutReactionInput = {
    where?: artworkWhereInput
    data: XOR<artworkUpdateWithoutReactionInput, artworkUncheckedUpdateWithoutReactionInput>
  }

  export type artworkUpdateWithoutReactionInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    user?: userUpdateOneRequiredWithoutArtworkNestedInput
    category?: categoryUpdateOneRequiredWithoutArtworkNestedInput
    artworkhashtag?: artworkhashtagUpdateManyWithoutArtworkNestedInput
    comment?: commentUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateWithoutReactionInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput
    comment?: commentUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type reactiontypeUpsertWithoutReactionInput = {
    update: XOR<reactiontypeUpdateWithoutReactionInput, reactiontypeUncheckedUpdateWithoutReactionInput>
    create: XOR<reactiontypeCreateWithoutReactionInput, reactiontypeUncheckedCreateWithoutReactionInput>
    where?: reactiontypeWhereInput
  }

  export type reactiontypeUpdateToOneWithWhereWithoutReactionInput = {
    where?: reactiontypeWhereInput
    data: XOR<reactiontypeUpdateWithoutReactionInput, reactiontypeUncheckedUpdateWithoutReactionInput>
  }

  export type reactiontypeUpdateWithoutReactionInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type reactiontypeUncheckedUpdateWithoutReactionInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type userUpsertWithoutReactionInput = {
    update: XOR<userUpdateWithoutReactionInput, userUncheckedUpdateWithoutReactionInput>
    create: XOR<userCreateWithoutReactionInput, userUncheckedCreateWithoutReactionInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutReactionInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutReactionInput, userUncheckedUpdateWithoutReactionInput>
  }

  export type userUpdateWithoutReactionInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    role?: roleUpdateOneRequiredWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutReactionInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roleId?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
  }

  export type reactionCreateWithoutReactiontypeInput = {
    createdAt?: Date | string
    artwork: artworkCreateNestedOneWithoutReactionInput
    user: userCreateNestedOneWithoutReactionInput
  }

  export type reactionUncheckedCreateWithoutReactiontypeInput = {
    userId: number
    artworkId: number
    createdAt?: Date | string
  }

  export type reactionCreateOrConnectWithoutReactiontypeInput = {
    where: reactionWhereUniqueInput
    create: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput>
  }

  export type reactionCreateManyReactiontypeInputEnvelope = {
    data: reactionCreateManyReactiontypeInput | reactionCreateManyReactiontypeInput[]
    skipDuplicates?: boolean
  }

  export type reactionUpsertWithWhereUniqueWithoutReactiontypeInput = {
    where: reactionWhereUniqueInput
    update: XOR<reactionUpdateWithoutReactiontypeInput, reactionUncheckedUpdateWithoutReactiontypeInput>
    create: XOR<reactionCreateWithoutReactiontypeInput, reactionUncheckedCreateWithoutReactiontypeInput>
  }

  export type reactionUpdateWithWhereUniqueWithoutReactiontypeInput = {
    where: reactionWhereUniqueInput
    data: XOR<reactionUpdateWithoutReactiontypeInput, reactionUncheckedUpdateWithoutReactiontypeInput>
  }

  export type reactionUpdateManyWithWhereWithoutReactiontypeInput = {
    where: reactionScalarWhereInput
    data: XOR<reactionUpdateManyMutationInput, reactionUncheckedUpdateManyWithoutReactiontypeInput>
  }

  export type userCreateWithoutRoleInput = {
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkCreateNestedManyWithoutUserInput
    comment?: commentCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionCreateNestedManyWithoutUserInput
  }

  export type userUncheckedCreateWithoutRoleInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
    artwork?: artworkUncheckedCreateNestedManyWithoutUserInput
    comment?: commentUncheckedCreateNestedManyWithoutUserInput
    follows_follows_followerIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followerIdTouserInput
    follows_follows_followingIdTouser?: followsUncheckedCreateNestedManyWithoutUser_follows_followingIdTouserInput
    message_message_receiverIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_receiverIdTouserInput
    message_message_senderIdTouser?: messageUncheckedCreateNestedManyWithoutUser_message_senderIdTouserInput
    notification_notification_receiverIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_receiverIdTouserInput
    notification_notification_senderIdTouser?: notificationUncheckedCreateNestedManyWithoutUser_notification_senderIdTouserInput
    reaction?: reactionUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutRoleInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput>
  }

  export type userCreateManyRoleInputEnvelope = {
    data: userCreateManyRoleInput | userCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type userUpsertWithWhereUniqueWithoutRoleInput = {
    where: userWhereUniqueInput
    update: XOR<userUpdateWithoutRoleInput, userUncheckedUpdateWithoutRoleInput>
    create: XOR<userCreateWithoutRoleInput, userUncheckedCreateWithoutRoleInput>
  }

  export type userUpdateWithWhereUniqueWithoutRoleInput = {
    where: userWhereUniqueInput
    data: XOR<userUpdateWithoutRoleInput, userUncheckedUpdateWithoutRoleInput>
  }

  export type userUpdateManyWithWhereWithoutRoleInput = {
    where: userScalarWhereInput
    data: XOR<userUpdateManyMutationInput, userUncheckedUpdateManyWithoutRoleInput>
  }

  export type userScalarWhereInput = {
    AND?: userScalarWhereInput | userScalarWhereInput[]
    OR?: userScalarWhereInput[]
    NOT?: userScalarWhereInput | userScalarWhereInput[]
    id?: IntFilter<"user"> | number
    name?: StringFilter<"user"> | string
    avatarUrl?: StringNullableFilter<"user"> | string | null
    phone?: StringNullableFilter<"user"> | string | null
    email?: StringFilter<"user"> | string
    password?: StringFilter<"user"> | string
    createdAt?: DateTimeFilter<"user"> | Date | string
    roleId?: IntFilter<"user"> | number
    bio?: StringNullableFilter<"user"> | string | null
    coverPhotoUrl?: StringNullableFilter<"user"> | string | null
    skills?: StringNullableFilter<"user"> | string | null
  }

  export type artworkCreateWithoutUserInput = {
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    views?: number
    category: categoryCreateNestedOneWithoutArtworkInput
    artworkhashtag?: artworkhashtagCreateNestedManyWithoutArtworkInput
    comment?: commentCreateNestedManyWithoutArtworkInput
    reaction?: reactionCreateNestedManyWithoutArtworkInput
  }

  export type artworkUncheckedCreateWithoutUserInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    categoryId: number
    views?: number
    artworkhashtag?: artworkhashtagUncheckedCreateNestedManyWithoutArtworkInput
    comment?: commentUncheckedCreateNestedManyWithoutArtworkInput
    reaction?: reactionUncheckedCreateNestedManyWithoutArtworkInput
  }

  export type artworkCreateOrConnectWithoutUserInput = {
    where: artworkWhereUniqueInput
    create: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput>
  }

  export type artworkCreateManyUserInputEnvelope = {
    data: artworkCreateManyUserInput | artworkCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type commentCreateWithoutUserInput = {
    content: string
    image_user: string
    parentId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
    artwork: artworkCreateNestedOneWithoutCommentInput
  }

  export type commentUncheckedCreateWithoutUserInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    artworkId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type commentCreateOrConnectWithoutUserInput = {
    where: commentWhereUniqueInput
    create: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput>
  }

  export type commentCreateManyUserInputEnvelope = {
    data: commentCreateManyUserInput | commentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type followsCreateWithoutUser_follows_followerIdTouserInput = {
    user_follows_followingIdTouser: userCreateNestedOneWithoutFollows_follows_followingIdTouserInput
  }

  export type followsUncheckedCreateWithoutUser_follows_followerIdTouserInput = {
    followingId: number
  }

  export type followsCreateOrConnectWithoutUser_follows_followerIdTouserInput = {
    where: followsWhereUniqueInput
    create: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput>
  }

  export type followsCreateManyUser_follows_followerIdTouserInputEnvelope = {
    data: followsCreateManyUser_follows_followerIdTouserInput | followsCreateManyUser_follows_followerIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type followsCreateWithoutUser_follows_followingIdTouserInput = {
    user_follows_followerIdTouser: userCreateNestedOneWithoutFollows_follows_followerIdTouserInput
  }

  export type followsUncheckedCreateWithoutUser_follows_followingIdTouserInput = {
    followerId: number
  }

  export type followsCreateOrConnectWithoutUser_follows_followingIdTouserInput = {
    where: followsWhereUniqueInput
    create: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput>
  }

  export type followsCreateManyUser_follows_followingIdTouserInputEnvelope = {
    data: followsCreateManyUser_follows_followingIdTouserInput | followsCreateManyUser_follows_followingIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type messageCreateWithoutUser_message_receiverIdTouserInput = {
    content: string
    createdAt?: Date | string
    read?: boolean
    user_message_senderIdTouser: userCreateNestedOneWithoutMessage_message_senderIdTouserInput
  }

  export type messageUncheckedCreateWithoutUser_message_receiverIdTouserInput = {
    id?: number
    content: string
    createdAt?: Date | string
    senderId: number
    read?: boolean
  }

  export type messageCreateOrConnectWithoutUser_message_receiverIdTouserInput = {
    where: messageWhereUniqueInput
    create: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput>
  }

  export type messageCreateManyUser_message_receiverIdTouserInputEnvelope = {
    data: messageCreateManyUser_message_receiverIdTouserInput | messageCreateManyUser_message_receiverIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type messageCreateWithoutUser_message_senderIdTouserInput = {
    content: string
    createdAt?: Date | string
    read?: boolean
    user_message_receiverIdTouser: userCreateNestedOneWithoutMessage_message_receiverIdTouserInput
  }

  export type messageUncheckedCreateWithoutUser_message_senderIdTouserInput = {
    id?: number
    content: string
    createdAt?: Date | string
    receiverId: number
    read?: boolean
  }

  export type messageCreateOrConnectWithoutUser_message_senderIdTouserInput = {
    where: messageWhereUniqueInput
    create: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput>
  }

  export type messageCreateManyUser_message_senderIdTouserInputEnvelope = {
    data: messageCreateManyUser_message_senderIdTouserInput | messageCreateManyUser_message_senderIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type notificationCreateWithoutUser_notification_receiverIdTouserInput = {
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
    user_notification_senderIdTouser: userCreateNestedOneWithoutNotification_notification_senderIdTouserInput
  }

  export type notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput = {
    id?: number
    senderId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type notificationCreateOrConnectWithoutUser_notification_receiverIdTouserInput = {
    where: notificationWhereUniqueInput
    create: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput>
  }

  export type notificationCreateManyUser_notification_receiverIdTouserInputEnvelope = {
    data: notificationCreateManyUser_notification_receiverIdTouserInput | notificationCreateManyUser_notification_receiverIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type notificationCreateWithoutUser_notification_senderIdTouserInput = {
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
    user_notification_receiverIdTouser: userCreateNestedOneWithoutNotification_notification_receiverIdTouserInput
  }

  export type notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput = {
    id?: number
    receiverId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type notificationCreateOrConnectWithoutUser_notification_senderIdTouserInput = {
    where: notificationWhereUniqueInput
    create: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput>
  }

  export type notificationCreateManyUser_notification_senderIdTouserInputEnvelope = {
    data: notificationCreateManyUser_notification_senderIdTouserInput | notificationCreateManyUser_notification_senderIdTouserInput[]
    skipDuplicates?: boolean
  }

  export type reactionCreateWithoutUserInput = {
    createdAt?: Date | string
    artwork: artworkCreateNestedOneWithoutReactionInput
    reactiontype: reactiontypeCreateNestedOneWithoutReactionInput
  }

  export type reactionUncheckedCreateWithoutUserInput = {
    artworkId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type reactionCreateOrConnectWithoutUserInput = {
    where: reactionWhereUniqueInput
    create: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput>
  }

  export type reactionCreateManyUserInputEnvelope = {
    data: reactionCreateManyUserInput | reactionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type roleCreateWithoutUserInput = {
    name: string
    description?: string | null
  }

  export type roleUncheckedCreateWithoutUserInput = {
    id?: number
    name: string
    description?: string | null
  }

  export type roleCreateOrConnectWithoutUserInput = {
    where: roleWhereUniqueInput
    create: XOR<roleCreateWithoutUserInput, roleUncheckedCreateWithoutUserInput>
  }

  export type artworkUpsertWithWhereUniqueWithoutUserInput = {
    where: artworkWhereUniqueInput
    update: XOR<artworkUpdateWithoutUserInput, artworkUncheckedUpdateWithoutUserInput>
    create: XOR<artworkCreateWithoutUserInput, artworkUncheckedCreateWithoutUserInput>
  }

  export type artworkUpdateWithWhereUniqueWithoutUserInput = {
    where: artworkWhereUniqueInput
    data: XOR<artworkUpdateWithoutUserInput, artworkUncheckedUpdateWithoutUserInput>
  }

  export type artworkUpdateManyWithWhereWithoutUserInput = {
    where: artworkScalarWhereInput
    data: XOR<artworkUpdateManyMutationInput, artworkUncheckedUpdateManyWithoutUserInput>
  }

  export type commentUpsertWithWhereUniqueWithoutUserInput = {
    where: commentWhereUniqueInput
    update: XOR<commentUpdateWithoutUserInput, commentUncheckedUpdateWithoutUserInput>
    create: XOR<commentCreateWithoutUserInput, commentUncheckedCreateWithoutUserInput>
  }

  export type commentUpdateWithWhereUniqueWithoutUserInput = {
    where: commentWhereUniqueInput
    data: XOR<commentUpdateWithoutUserInput, commentUncheckedUpdateWithoutUserInput>
  }

  export type commentUpdateManyWithWhereWithoutUserInput = {
    where: commentScalarWhereInput
    data: XOR<commentUpdateManyMutationInput, commentUncheckedUpdateManyWithoutUserInput>
  }

  export type followsUpsertWithWhereUniqueWithoutUser_follows_followerIdTouserInput = {
    where: followsWhereUniqueInput
    update: XOR<followsUpdateWithoutUser_follows_followerIdTouserInput, followsUncheckedUpdateWithoutUser_follows_followerIdTouserInput>
    create: XOR<followsCreateWithoutUser_follows_followerIdTouserInput, followsUncheckedCreateWithoutUser_follows_followerIdTouserInput>
  }

  export type followsUpdateWithWhereUniqueWithoutUser_follows_followerIdTouserInput = {
    where: followsWhereUniqueInput
    data: XOR<followsUpdateWithoutUser_follows_followerIdTouserInput, followsUncheckedUpdateWithoutUser_follows_followerIdTouserInput>
  }

  export type followsUpdateManyWithWhereWithoutUser_follows_followerIdTouserInput = {
    where: followsScalarWhereInput
    data: XOR<followsUpdateManyMutationInput, followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserInput>
  }

  export type followsScalarWhereInput = {
    AND?: followsScalarWhereInput | followsScalarWhereInput[]
    OR?: followsScalarWhereInput[]
    NOT?: followsScalarWhereInput | followsScalarWhereInput[]
    followerId?: IntFilter<"follows"> | number
    followingId?: IntFilter<"follows"> | number
  }

  export type followsUpsertWithWhereUniqueWithoutUser_follows_followingIdTouserInput = {
    where: followsWhereUniqueInput
    update: XOR<followsUpdateWithoutUser_follows_followingIdTouserInput, followsUncheckedUpdateWithoutUser_follows_followingIdTouserInput>
    create: XOR<followsCreateWithoutUser_follows_followingIdTouserInput, followsUncheckedCreateWithoutUser_follows_followingIdTouserInput>
  }

  export type followsUpdateWithWhereUniqueWithoutUser_follows_followingIdTouserInput = {
    where: followsWhereUniqueInput
    data: XOR<followsUpdateWithoutUser_follows_followingIdTouserInput, followsUncheckedUpdateWithoutUser_follows_followingIdTouserInput>
  }

  export type followsUpdateManyWithWhereWithoutUser_follows_followingIdTouserInput = {
    where: followsScalarWhereInput
    data: XOR<followsUpdateManyMutationInput, followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserInput>
  }

  export type messageUpsertWithWhereUniqueWithoutUser_message_receiverIdTouserInput = {
    where: messageWhereUniqueInput
    update: XOR<messageUpdateWithoutUser_message_receiverIdTouserInput, messageUncheckedUpdateWithoutUser_message_receiverIdTouserInput>
    create: XOR<messageCreateWithoutUser_message_receiverIdTouserInput, messageUncheckedCreateWithoutUser_message_receiverIdTouserInput>
  }

  export type messageUpdateWithWhereUniqueWithoutUser_message_receiverIdTouserInput = {
    where: messageWhereUniqueInput
    data: XOR<messageUpdateWithoutUser_message_receiverIdTouserInput, messageUncheckedUpdateWithoutUser_message_receiverIdTouserInput>
  }

  export type messageUpdateManyWithWhereWithoutUser_message_receiverIdTouserInput = {
    where: messageScalarWhereInput
    data: XOR<messageUpdateManyMutationInput, messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserInput>
  }

  export type messageScalarWhereInput = {
    AND?: messageScalarWhereInput | messageScalarWhereInput[]
    OR?: messageScalarWhereInput[]
    NOT?: messageScalarWhereInput | messageScalarWhereInput[]
    id?: IntFilter<"message"> | number
    content?: StringFilter<"message"> | string
    createdAt?: DateTimeFilter<"message"> | Date | string
    senderId?: IntFilter<"message"> | number
    receiverId?: IntFilter<"message"> | number
    read?: BoolFilter<"message"> | boolean
  }

  export type messageUpsertWithWhereUniqueWithoutUser_message_senderIdTouserInput = {
    where: messageWhereUniqueInput
    update: XOR<messageUpdateWithoutUser_message_senderIdTouserInput, messageUncheckedUpdateWithoutUser_message_senderIdTouserInput>
    create: XOR<messageCreateWithoutUser_message_senderIdTouserInput, messageUncheckedCreateWithoutUser_message_senderIdTouserInput>
  }

  export type messageUpdateWithWhereUniqueWithoutUser_message_senderIdTouserInput = {
    where: messageWhereUniqueInput
    data: XOR<messageUpdateWithoutUser_message_senderIdTouserInput, messageUncheckedUpdateWithoutUser_message_senderIdTouserInput>
  }

  export type messageUpdateManyWithWhereWithoutUser_message_senderIdTouserInput = {
    where: messageScalarWhereInput
    data: XOR<messageUpdateManyMutationInput, messageUncheckedUpdateManyWithoutUser_message_senderIdTouserInput>
  }

  export type notificationUpsertWithWhereUniqueWithoutUser_notification_receiverIdTouserInput = {
    where: notificationWhereUniqueInput
    update: XOR<notificationUpdateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedUpdateWithoutUser_notification_receiverIdTouserInput>
    create: XOR<notificationCreateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedCreateWithoutUser_notification_receiverIdTouserInput>
  }

  export type notificationUpdateWithWhereUniqueWithoutUser_notification_receiverIdTouserInput = {
    where: notificationWhereUniqueInput
    data: XOR<notificationUpdateWithoutUser_notification_receiverIdTouserInput, notificationUncheckedUpdateWithoutUser_notification_receiverIdTouserInput>
  }

  export type notificationUpdateManyWithWhereWithoutUser_notification_receiverIdTouserInput = {
    where: notificationScalarWhereInput
    data: XOR<notificationUpdateManyMutationInput, notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserInput>
  }

  export type notificationScalarWhereInput = {
    AND?: notificationScalarWhereInput | notificationScalarWhereInput[]
    OR?: notificationScalarWhereInput[]
    NOT?: notificationScalarWhereInput | notificationScalarWhereInput[]
    id?: IntFilter<"notification"> | number
    receiverId?: IntFilter<"notification"> | number
    senderId?: IntFilter<"notification"> | number
    type?: StringFilter<"notification"> | string
    entityId?: IntNullableFilter<"notification"> | number | null
    read?: BoolFilter<"notification"> | boolean
    createdAt?: DateTimeFilter<"notification"> | Date | string
    title?: StringFilter<"notification"> | string
    message?: StringFilter<"notification"> | string
  }

  export type notificationUpsertWithWhereUniqueWithoutUser_notification_senderIdTouserInput = {
    where: notificationWhereUniqueInput
    update: XOR<notificationUpdateWithoutUser_notification_senderIdTouserInput, notificationUncheckedUpdateWithoutUser_notification_senderIdTouserInput>
    create: XOR<notificationCreateWithoutUser_notification_senderIdTouserInput, notificationUncheckedCreateWithoutUser_notification_senderIdTouserInput>
  }

  export type notificationUpdateWithWhereUniqueWithoutUser_notification_senderIdTouserInput = {
    where: notificationWhereUniqueInput
    data: XOR<notificationUpdateWithoutUser_notification_senderIdTouserInput, notificationUncheckedUpdateWithoutUser_notification_senderIdTouserInput>
  }

  export type notificationUpdateManyWithWhereWithoutUser_notification_senderIdTouserInput = {
    where: notificationScalarWhereInput
    data: XOR<notificationUpdateManyMutationInput, notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserInput>
  }

  export type reactionUpsertWithWhereUniqueWithoutUserInput = {
    where: reactionWhereUniqueInput
    update: XOR<reactionUpdateWithoutUserInput, reactionUncheckedUpdateWithoutUserInput>
    create: XOR<reactionCreateWithoutUserInput, reactionUncheckedCreateWithoutUserInput>
  }

  export type reactionUpdateWithWhereUniqueWithoutUserInput = {
    where: reactionWhereUniqueInput
    data: XOR<reactionUpdateWithoutUserInput, reactionUncheckedUpdateWithoutUserInput>
  }

  export type reactionUpdateManyWithWhereWithoutUserInput = {
    where: reactionScalarWhereInput
    data: XOR<reactionUpdateManyMutationInput, reactionUncheckedUpdateManyWithoutUserInput>
  }

  export type roleUpsertWithoutUserInput = {
    update: XOR<roleUpdateWithoutUserInput, roleUncheckedUpdateWithoutUserInput>
    create: XOR<roleCreateWithoutUserInput, roleUncheckedCreateWithoutUserInput>
    where?: roleWhereInput
  }

  export type roleUpdateToOneWithWhereWithoutUserInput = {
    where?: roleWhereInput
    data: XOR<roleUpdateWithoutUserInput, roleUncheckedUpdateWithoutUserInput>
  }

  export type roleUpdateWithoutUserInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type roleUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type artworkhashtagCreateManyArtworkInput = {
    hashtagId: number
  }

  export type commentCreateManyArtworkInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    authorId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type reactionCreateManyArtworkInput = {
    userId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type artworkhashtagUpdateWithoutArtworkInput = {
    hashtag?: hashtagUpdateOneRequiredWithoutArtworkhashtagNestedInput
  }

  export type artworkhashtagUncheckedUpdateWithoutArtworkInput = {
    hashtagId?: IntFieldUpdateOperationsInput | number
  }

  export type artworkhashtagUncheckedUpdateManyWithoutArtworkInput = {
    hashtagId?: IntFieldUpdateOperationsInput | number
  }

  export type commentUpdateWithoutArtworkInput = {
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    user?: userUpdateOneRequiredWithoutCommentNestedInput
  }

  export type commentUncheckedUpdateWithoutArtworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    authorId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type commentUncheckedUpdateManyWithoutArtworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    authorId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type reactionUpdateWithoutArtworkInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reactiontype?: reactiontypeUpdateOneRequiredWithoutReactionNestedInput
    user?: userUpdateOneRequiredWithoutReactionNestedInput
  }

  export type reactionUncheckedUpdateWithoutArtworkInput = {
    userId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactionUncheckedUpdateManyWithoutArtworkInput = {
    userId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type artworkCreateManyCategoryInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    authorId: number
    views?: number
  }

  export type artworkUpdateWithoutCategoryInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    user?: userUpdateOneRequiredWithoutArtworkNestedInput
    artworkhashtag?: artworkhashtagUpdateManyWithoutArtworkNestedInput
    comment?: commentUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput
    comment?: commentUncheckedUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateManyWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    authorId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
  }

  export type artworkhashtagCreateManyHashtagInput = {
    artworkId: number
  }

  export type artworkhashtagUpdateWithoutHashtagInput = {
    artwork?: artworkUpdateOneRequiredWithoutArtworkhashtagNestedInput
  }

  export type artworkhashtagUncheckedUpdateWithoutHashtagInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
  }

  export type artworkhashtagUncheckedUpdateManyWithoutHashtagInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
  }

  export type reactionCreateManyReactiontypeInput = {
    userId: number
    artworkId: number
    createdAt?: Date | string
  }

  export type reactionUpdateWithoutReactiontypeInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artwork?: artworkUpdateOneRequiredWithoutReactionNestedInput
    user?: userUpdateOneRequiredWithoutReactionNestedInput
  }

  export type reactionUncheckedUpdateWithoutReactiontypeInput = {
    userId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactionUncheckedUpdateManyWithoutReactiontypeInput = {
    userId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type userCreateManyRoleInput = {
    id?: number
    name: string
    avatarUrl?: string | null
    phone?: string | null
    email: string
    password: string
    createdAt?: Date | string
    bio?: string | null
    coverPhotoUrl?: string | null
    skills?: string | null
  }

  export type userUpdateWithoutRoleInput = {
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUpdateManyWithoutUserNestedInput
    comment?: commentUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUpdateManyWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
    artwork?: artworkUncheckedUpdateManyWithoutUserNestedInput
    comment?: commentUncheckedUpdateManyWithoutUserNestedInput
    follows_follows_followerIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserNestedInput
    follows_follows_followingIdTouser?: followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserNestedInput
    message_message_receiverIdTouser?: messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserNestedInput
    message_message_senderIdTouser?: messageUncheckedUpdateManyWithoutUser_message_senderIdTouserNestedInput
    notification_notification_receiverIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserNestedInput
    notification_notification_senderIdTouser?: notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userUncheckedUpdateManyWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    coverPhotoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    skills?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type artworkCreateManyUserInput = {
    id?: number
    title: string
    description?: string | null
    price?: number | null
    status: string
    createdAt?: Date | string
    updatedAt: Date | string
    dimensions?: string | null
    imageUrls: string
    categoryId: number
    views?: number
  }

  export type commentCreateManyUserInput = {
    id?: number
    content: string
    image_user: string
    parentId: number
    artworkId: number
    createdAt?: Date | string
    name_user: string
    isDeleted?: boolean
  }

  export type followsCreateManyUser_follows_followerIdTouserInput = {
    followingId: number
  }

  export type followsCreateManyUser_follows_followingIdTouserInput = {
    followerId: number
  }

  export type messageCreateManyUser_message_receiverIdTouserInput = {
    id?: number
    content: string
    createdAt?: Date | string
    senderId: number
    read?: boolean
  }

  export type messageCreateManyUser_message_senderIdTouserInput = {
    id?: number
    content: string
    createdAt?: Date | string
    receiverId: number
    read?: boolean
  }

  export type notificationCreateManyUser_notification_receiverIdTouserInput = {
    id?: number
    senderId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type notificationCreateManyUser_notification_senderIdTouserInput = {
    id?: number
    receiverId: number
    type: string
    entityId?: number | null
    read?: boolean
    createdAt?: Date | string
    title?: string
    message: string
  }

  export type reactionCreateManyUserInput = {
    artworkId: number
    reactionTypeId: number
    createdAt?: Date | string
  }

  export type artworkUpdateWithoutUserInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    views?: IntFieldUpdateOperationsInput | number
    category?: categoryUpdateOneRequiredWithoutArtworkNestedInput
    artworkhashtag?: artworkhashtagUpdateManyWithoutArtworkNestedInput
    comment?: commentUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
    artworkhashtag?: artworkhashtagUncheckedUpdateManyWithoutArtworkNestedInput
    comment?: commentUncheckedUpdateManyWithoutArtworkNestedInput
    reaction?: reactionUncheckedUpdateManyWithoutArtworkNestedInput
  }

  export type artworkUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    price?: NullableFloatFieldUpdateOperationsInput | number | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    dimensions?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrls?: StringFieldUpdateOperationsInput | string
    categoryId?: IntFieldUpdateOperationsInput | number
    views?: IntFieldUpdateOperationsInput | number
  }

  export type commentUpdateWithoutUserInput = {
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    artwork?: artworkUpdateOneRequiredWithoutCommentNestedInput
  }

  export type commentUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type commentUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    image_user?: StringFieldUpdateOperationsInput | string
    parentId?: IntFieldUpdateOperationsInput | number
    artworkId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    name_user?: StringFieldUpdateOperationsInput | string
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
  }

  export type followsUpdateWithoutUser_follows_followerIdTouserInput = {
    user_follows_followingIdTouser?: userUpdateOneRequiredWithoutFollows_follows_followingIdTouserNestedInput
  }

  export type followsUncheckedUpdateWithoutUser_follows_followerIdTouserInput = {
    followingId?: IntFieldUpdateOperationsInput | number
  }

  export type followsUncheckedUpdateManyWithoutUser_follows_followerIdTouserInput = {
    followingId?: IntFieldUpdateOperationsInput | number
  }

  export type followsUpdateWithoutUser_follows_followingIdTouserInput = {
    user_follows_followerIdTouser?: userUpdateOneRequiredWithoutFollows_follows_followerIdTouserNestedInput
  }

  export type followsUncheckedUpdateWithoutUser_follows_followingIdTouserInput = {
    followerId?: IntFieldUpdateOperationsInput | number
  }

  export type followsUncheckedUpdateManyWithoutUser_follows_followingIdTouserInput = {
    followerId?: IntFieldUpdateOperationsInput | number
  }

  export type messageUpdateWithoutUser_message_receiverIdTouserInput = {
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    read?: BoolFieldUpdateOperationsInput | boolean
    user_message_senderIdTouser?: userUpdateOneRequiredWithoutMessage_message_senderIdTouserNestedInput
  }

  export type messageUncheckedUpdateWithoutUser_message_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senderId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type messageUncheckedUpdateManyWithoutUser_message_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    senderId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type messageUpdateWithoutUser_message_senderIdTouserInput = {
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    read?: BoolFieldUpdateOperationsInput | boolean
    user_message_receiverIdTouser?: userUpdateOneRequiredWithoutMessage_message_receiverIdTouserNestedInput
  }

  export type messageUncheckedUpdateWithoutUser_message_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receiverId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type messageUncheckedUpdateManyWithoutUser_message_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    content?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receiverId?: IntFieldUpdateOperationsInput | number
    read?: BoolFieldUpdateOperationsInput | boolean
  }

  export type notificationUpdateWithoutUser_notification_receiverIdTouserInput = {
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    user_notification_senderIdTouser?: userUpdateOneRequiredWithoutNotification_notification_senderIdTouserNestedInput
  }

  export type notificationUncheckedUpdateWithoutUser_notification_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    senderId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type notificationUncheckedUpdateManyWithoutUser_notification_receiverIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    senderId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type notificationUpdateWithoutUser_notification_senderIdTouserInput = {
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    user_notification_receiverIdTouser?: userUpdateOneRequiredWithoutNotification_notification_receiverIdTouserNestedInput
  }

  export type notificationUncheckedUpdateWithoutUser_notification_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type notificationUncheckedUpdateManyWithoutUser_notification_senderIdTouserInput = {
    id?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    entityId?: NullableIntFieldUpdateOperationsInput | number | null
    read?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
  }

  export type reactionUpdateWithoutUserInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artwork?: artworkUpdateOneRequiredWithoutReactionNestedInput
    reactiontype?: reactiontypeUpdateOneRequiredWithoutReactionNestedInput
  }

  export type reactionUncheckedUpdateWithoutUserInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type reactionUncheckedUpdateManyWithoutUserInput = {
    artworkId?: IntFieldUpdateOperationsInput | number
    reactionTypeId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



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