# Inventory Management System

Full-stack web app to manage products. Built with Django and JavaScript.

![Dashboard](frontend/screenshots/dashboard.png)

## What it does

- Login with username and password
- View all products in a table
- Add, edit and delete products
- Only logged-in users can access the dashboard

## Built with

- Python + Django (backend)
- JavaScript + HTML + CSS (frontend)
- SQLite (database)
- JWT (authentication)

## How to run it

**Backend:**
```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

**Frontend:**
Open `frontend/index.html` with Live Server in VS Code.

## Screenshots

| Login | Dashboard | Add Product |
|-------|-----------|-------------|
| ![](frontend/screenshots/login.png) | ![](frontend/screenshots/dashboard.png) | ![](frontend/screenshots/modal.png) |

## Author

Jhon Esteban Gomez — Tecnólogo SENA en Análisis y Desarrollo de Software