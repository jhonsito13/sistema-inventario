from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    # Esta URL es el login → devuelve el token JWT
    path('api/token/', TokenObtainPairView.as_view()),
    # Esta URL renueva el token cuando expira
    path('api/token/refresh/', TokenRefreshView.as_view()),
    # Aquí irán las URLs de productos (las creamos en el siguiente paso)
    path('api/', include('productos.urls')),
]