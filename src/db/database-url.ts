import 'dotenv/config';

export function createDatabaseUrl(): string {

  const host = process.env.PGHOST;
  const port = process.env.PGPORT;
  const database = process.env.PGDATABASE;
  const user = process.env.PGUSER;
  const password = process.env.PGPASSWORD;
  const schema = process.env.PGSCHEMA || 'public';
  const sslmode = process.env.PGSSLMODE;

  if (!host || !port || !database || !user || !password) {
    throw new Error(
      'Faltan variables de entorno para la conexión a PostgreSQL.'
    );
  }

  const url = new URL(
    `postgresql://${host}:${port}/${encodeURIComponent(database)}`
  );

  url.username = user;
  url.password = password;
  url.searchParams.set('schema', schema);

  if (sslmode) {
    url.searchParams.set('sslmode', sslmode);
  }

  return url.toString();
}