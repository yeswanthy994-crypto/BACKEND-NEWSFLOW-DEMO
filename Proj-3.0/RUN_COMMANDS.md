# NewsFlow Run Commands

Run these in separate PowerShell terminals.

## 1. PostgreSQL

Create the `newsflow` database in pgAdmin. Start Spring Boot once, then run the seed inserts from `Backend/DATABASE_SETUP.sql`.

Demo logins:

- `admin@newsflow.local` / `admin123`
- `editor@newsflow.local` / `editor123`
- `reader@newsflow.local` / `user123`

## 2. Spring Boot Core Service

```powershell
cd "Backend\coreservices"
.\mvnw.cmd spring-boot:run
```

Runs at:

```text
http://localhost:8001
```

## 3. Node.js MongoDB Service

Start MongoDB locally first, or update `Backend\taskservices\.env` with your MongoDB Atlas URL.

```powershell
cd "Backend\taskservices"
npm.cmd install
npm.cmd start
```

Runs at:

```text
http://localhost:8002
```

## 4. FastAPI Gateway

```powershell
cd "Backend\gateway"
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

Runs at:

```text
http://localhost:8000
http://localhost:8000/docs
```

## 5. React Frontend

```powershell
cd "news-platform"
npm.cmd install
npm.cmd run dev
```

Runs at:

```text
http://localhost:5173
```
