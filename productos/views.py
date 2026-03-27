from rest_framework import viewsets, permissions
from .models import Producto
from .serializers import ProductoSerializer

class ProductoViewSet(viewsets.ModelViewSet):
    # Trae todos los productos ordenados del más nuevo al más viejo
    queryset = Producto.objects.all().order_by('-creado_en')
    serializer_class = ProductoSerializer
    # Solo usuarios con sesión iniciada pueden usar esto
    permission_classes = [permissions.IsAuthenticated]