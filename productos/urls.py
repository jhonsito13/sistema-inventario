from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductoViewSet

# El Router crea automáticamente todas las URLs del CRUD
router = DefaultRouter()
router.register(r'productos', ProductoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]