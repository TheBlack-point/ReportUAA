# ReportUAA — Furniture and facilities issue reporting system

Web application where students and staff of the UAA report problems with furniture, equipment and facilities. Each report is automatically routed to the department that has to take care of it (Maintenance, Systems or Networks). The area manager assigns a technician, the technician starts the service and writes observations, and the administrator manages users, departments, locations and the inventory. Its goal is to replace the manual way of passing reports around and to let anyone check the progress of a report.

## Technologies

| Layer | Technology |
|---|---|
| Backend | Node.js + Express 5 + TypeScript (ES modules) |
| Database | MySQL 8.4 in Docker, with Sequelize |
| Authentication | JWT (jsonwebtoken) and bcrypt |
| Tests | Vitest |
| Frontend | React 19 + TypeScript, built with Vite (React Router and Axios) |

## Project structure

```
ReportUAA/
├── backend/
│   ├── src/
│   │   ├── config/         # connection to MySQL (Sequelize)
│   │   ├── models/         # tables (Sequelize) and their relations
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # receive the request and respond
│   │   ├── dto/            # validate the data that comes from the front
│   │   ├── services/       # logic: classification, priority, routing, tracking, inventory, notifications
│   │   ├── middlewares/    # auth (JWT)
│   │   ├── utils/          # password hashing
│   │   ├── app.ts          # starts the connection and the server
│   │   └── server.ts       # Express configuration
│   ├── tests/              # Vitest tests
│   ├── .env.example        # variables template (no real values)
│   └── package.json
├── frontend/
│   └── src/
│       ├── pages/          # Login, NewReport, Admin, AreaManager, Technician
│       ├── components/     # components of each role
│       ├── services/       # calls to the API
│       ├── types/
│       └── config/         # Axios client
├── docker-compose.yml      # MySQL for development
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js (a recent version, the project uses TypeScript 7 and Vite 8)
- npm
- Docker Desktop (for MySQL)

## Installation and startup

```bash
git clone <repo-url>
cd ReportUAA/backend
npm install
cp .env.example .env                           # and fill in the values
cd ..
docker compose --env-file backend/.env up -d   # starts MySQL
cd backend
npm run dev                                    # back on http://localhost:3000
```

On startup the back creates the tables that are missing (`sequelize.sync()`). It does **not** change tables that already exist, so if a model gets a new column you have to run the `ALTER TABLE` by hand (or recreate the database with `docker compose down -v`, which deletes the data).

Then, in another terminal, start the front:

```bash
cd ReportUAA/frontend
npm install
cp .env.example .env     # and set VITE_API_URL
npm run dev              # front on http://localhost:5173
```

### Backend `.env` variables

| Variable | What it is for |
|---|---|
| `PORT` | Port of the back. It is not in `.env.example` yet, but the server needs it |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_ROOT_PASSWORD` | Connection to MySQL (`docker-compose.yml` uses the same ones) |
| `ORIGIN` | Address of the front allowed by CORS, for example `http://localhost:5173`. Empty = any origin |
| `JWT_SECRET` | Key used to sign the tokens |
| `JWT_EXPIRES_IN` | In the template, but the code does not use it yet (tokens last 1 hour) |

### Frontend `.env` variables

| Variable | What it is for |
|---|---|
| `VITE_API_URL` | Base URL of the API, for example `http://localhost:3000/api/v1` |

## How it works

1. **Report**: anyone can create a report from `/report/new` with the element code, the issue type, a description, the location and, optionally, photos (up to 3).
2. **Classification**: the back chooses the department from the issue type and some keywords in the description.
   - Screens and computers go to **Systems**. If the description says something is broken they go to **Maintenance**, and if it talks about internet or wifi they go to **Networks**.
   - Network equipment goes to **Networks**, or to **Maintenance** if it is damaged.
   - Furniture, electricity, plumbing and infrastructure go to **Maintenance**.
3. **Priority**: also calculated from keywords. 1 is low, 2 is medium and 3 is high.
4. **Notification**: the responsible of the department receives a notification of the report (status `Pendiente` or `Leída`). Each department has one responsible user.
5. **Assignment**: the area manager sees the reports of the area, assigns a technician (or changes it) and can reassign the report to another department.
6. **Service**: the technician starts the service (the report goes from `Pendiente` to `En Proceso`) and writes observations.
7. **Follow-up**: any user can check the status of a report and its progress with the observations.
8. **Administration**: the admin registers departments and their responsible, registers and edits locations, activates or deactivates users and checks the inventory with the reports of each element.

> The areas **Mantenimiento**, **Sistemas** and **Redes** must exist in the `Area` table with exactly those names, or reports cannot be created. The project has no initial data, so they have to be inserted by hand or with `POST /areas`.

## Main endpoints (`/api/v1`)

Routes marked with a check in *Token* need the header `Authorization: Bearer <token>`.

| Method and route | Token | What it does |
|---|:-:|---|
| `POST /auth/login` | | Logs in with `{ idUser, password }` and returns the token and the user |
| `POST /reports` | | Creates a report (the area and priority are assigned automatically) |
| `GET /reports/:id` · `/:id/details` · `/:id/status` | | Report with its data, full detail or only its status |
| `GET /reports/:id/progress` | ✓ | Progress and observations of a report |
| `GET /reports/user/:userId` | | Reports of a user |
| `GET /reports/area/:areaId` | ✓ | Reports of an area (only for the area manager of that area) |
| `PATCH /reports/:id/route` | | Routes the report to the department that corresponds |
| `PATCH /reports/:id/area` | ✓ | Reassigns the report to another area |
| `POST /reports/:id/notify` | ✓ | Notifies the responsible of the area of the report |
| `PUT /reports/:id/technician` · `PATCH /reports/:id/technician` | | Assigns or reassigns the technician `{ technicianId }` |
| `PATCH /reports/:id/service` | | Starts the service |
| `PATCH /reports/:id/observations` | | Registers observations `{ notes }` |
| `GET /areas` | | Departments with their responsible |
| `POST /areas` | ✓ | Registers a department `{ name }` (admin) |
| `PATCH /areas/:id/responsible` | ✓ | Sets the responsible of a department `{ userId }` (admin) |
| `GET /technicians` | ✓ | List of technicians |
| `GET /technicians/:id/reports` | | Reports assigned to a technician |
| `GET /inventory` · `/inventory/:id` | ✓ | Inventory items |
| `GET /inventory/:id/reports` | ✓ | Reports related to an inventory item |
| `GET/POST /locations` · `PUT /locations/:id` | | List, register and modify locations |
| `PUT /users/:id/activation` · `DELETE /users/:id/activation` | | Activates or deactivates a user |

## Roles

| Function | Reporter | Area manager | Technician | Admin |
|---|:-:|:-:|:-:|:-:|
| Create a report | ✓ | | | |
| Check status and progress of a report | ✓ | ✓ | ✓ | ✓ |
| See the reports of the area | | ✓ | | |
| Assign technicians and reassign the area | | ✓ | | |
| Start the service and write observations | | | ✓ | |
| Register departments and set their responsible | | | | ✓ |
| Register and modify locations | | | | ✓ |
| Activate and deactivate users | | | | ✓ |
| Check the inventory | | | | ✓ |

An area manager can only be the responsible of one department, and a department has only one responsible.

## Project rules

- **Do not upload the `.env` file** or any keys, passwords or tokens. Only `.env.example` is uploaded, without real values.
- **Tests**: `npm test` inside `backend`. The test of `app.ts` needs the database, so it fails if MySQL is not running.
- **Branches**: each user story is developed in its own branch (`feature/us-xxx`) and merged to `development` with a pull request.
- **Models**: if a model changes, the tables have to be updated by hand (see Installation and startup).

## Project owners

- Vladimir Suárez Vega
- Aída Montserrat Venegas Cons
- Paola Sarahí Zermeño Ojeda
- Diana Valeria Zermeño Ojeda
