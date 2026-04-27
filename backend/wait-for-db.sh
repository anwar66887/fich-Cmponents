#!/bin/sh
# Wait for PostgreSQL to be ready

set -e

host="$1"
port="$2"
shift 2
cmd="$@"

until pg_isready -h "$host" -p "$port" -U user_fichajes; do
  >&2 echo "⏳ Waiting for PostgreSQL at $host:$port..."
  sleep 1
done

>&2 echo "✅ PostgreSQL is ready!"
exec $cmd
