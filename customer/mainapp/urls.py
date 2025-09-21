from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from .views import *

urlpatterns=[
    #Order urls
    path('',ListOrder.as_view()),
    path('create-order/',CreateOrder.as_view()),
    path('show-order/<int:pk>',ShowOrder.as_view()),
    path('update-order/<int:pk>',UpdateOrder.as_view()),
    path('delete-order/<int:pk>',DeleteOrder.as_view()),
    #Product urls
    path('list-product/',ListProduct.as_view()),
    path('create-product/',CreateProduct.as_view()),
    path('show-product/<int:pk>',ShowProduct.as_view()),
    path('update-product/<int:pk>',UpdateProduct.as_view()),
    path('delete-product/<int:pk>',DeleteProduct.as_view()),

]+static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)