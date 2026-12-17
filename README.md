<div align="center">

# VeloVault

### Banking, made clearer.

A full-stack digital banking experience for managing accounts, cards, transactions, loans, and investments.

<br />

![Python](https://img.shields.io/badge/Python-3.10-3776AB?style=flat-square&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-REST-092E20?style=flat-square&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=20232A)

</div>

---

## Overview

VeloVault is a full-stack banking application built with a Django REST API and a React web client. It brings everyday banking tools and account administration together in one place, with JWT-based authentication and a responsive dashboard.

## What you can do

- Create an account and sign in with email and password.
- Manage customer profiles, addresses, bank accounts, and beneficiaries.
- Review transactions and manage payment cards.
- Create and track loans and loan payments.
- Browse bank branches and their details.
- Join investment accounts with configurable access levels.
- Use access tokens and refresh tokens to authenticate API requests.

## Built with

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, Material UI, Tailwind CSS, Recharts |
| Backend | Python 3.10, Django, Django REST Framework |
| Authentication | JSON Web Tokens (Simple JWT) |
| Database | SQLite by default; PostgreSQL dependencies are included |

## Get started

### Requirements

- Python 3.10
- Pipenv
- Node.js and npm

### 1. Get the code

```bash
git clone https://github.com/Gad-Ongoro/GO_Bank.git
cd GO_Bank
```

### 2. Configure and run the backend

In the `server` directory, create a `.env` file and set the Django secret key:

```dotenv
SECRET_KEY=replace-with-a-generated-secret-key
DEBUG=True
```

Generate a secret key with:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Install the locked Python dependencies and initialize the local database:

```bash
cd server
pip install pipenv
pipenv install
pipenv run python manage.py migrate
pipenv run python manage.py createsuperuser
pipenv run python manage.py runserver
```

The API is available at `http://127.0.0.1:8000/api/` and the Django admin at `http://127.0.0.1:8000/admin/`.

### 3. Run the frontend

In a second terminal, from the repository root:

```bash
cd client
npm install
```

Optionally set the API base URL in `client/.env`:

```dotenv
REACT_APP_API_URL=http://127.0.0.1:8000/api/
```

Then start the React development server:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## API at a glance

| Purpose | Endpoint |
| --- | --- |
| Register | `POST /api/users/register/` |
| Obtain or refresh JWT | `POST /api/token/` · `POST /api/token/refresh/` |
| Accounts | `/api/bank_accounts/` |
| Transactions | `/api/transactions/` |
| Cards | `/api/cards/` |
| Loans and payments | `/api/loans/` · `/api/loan_payments/` |
| Branches | `/api/branches/` |

The Django REST Framework browsable API is available at `http://127.0.0.1:8000/api/`.

## Development

Run the frontend test suite from `client`:

```bash
npm test
```

Build the frontend for production:

```bash
npm run build
```

## Contributing

Contributions are welcome. Fork the repository, create a focused feature branch, make and test your changes, then open a pull request.
