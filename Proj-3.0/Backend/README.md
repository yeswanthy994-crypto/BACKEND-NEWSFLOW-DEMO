# NewsFlow Backend

This backend follows the demo project pattern:

- `coreservices` - Spring Boot core service, PostgreSQL database, Swagger
- `gateway` - FastAPI gateway, public API routes, Swagger

## 1. Database

Open pgAdmin and create a PostgreSQL database named:

```sql
newsflow
```

Default connection used by Spring Boot:

```text
host: localhost
port: 5432
database: newsflow
username: postgres
password: postgres
```

If your password is different, edit:

```text
coreservices/src/main/resources/application.properties
```

Change:

```text
spring.datasource.password=${DB_PASSWORD:postgres}
```

Spring Boot will auto-create the tables and seed starter NewsFlow articles, categories, and sources.

## 2. Start Spring Boot Core Service

From `Backend/coreservices`:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Core service:

```text
http://localhost:8001
```

Spring Swagger:

```text
http://localhost:8001/swagger-ui/index.html
```

## 3. Start FastAPI Gateway

From `Backend/gateway`:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
```

Gateway:

```text
http://localhost:8000
```

FastAPI Swagger:

```text
http://localhost:8000/docs
```

## 4. Frontend API Base URL

Use the gateway as the frontend backend URL:

```text
http://localhost:8000/api
```

Important endpoints:

```text
POST /api/auth/signup
POST /api/auth/login
GET  /api/articles
GET  /api/articles/{id}
GET  /api/articles/featured
GET  /api/categories
GET  /api/sources
POST /api/search/semantic
POST /api/reading-activity
```
