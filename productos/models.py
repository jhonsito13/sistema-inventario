from django.db import models

# Modelo de producto para el inventario
class Producto(models.Model):

    nombre = models.CharField(max_length=200)
 
    descripcion = models.TextField(blank=True)
   

    precio = models.DecimalField(max_digits=10, decimal_places=2)
    

    cantidad = models.IntegerField(default=0)
    

    categoria = models.CharField(max_length=100)
    

    creado_en = models.DateTimeField(auto_now_add=True)
    

    def __str__(self):
        return self.nombre
        # Esto define cómo se muestra el producto en el admin de Django


