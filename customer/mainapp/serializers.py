from rest_framework import serializers
from mainapp.models import *



class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id','product_name',
                  'quantity',
                  'descriptions',
                  'price',
                  'image',
                  'status',
                  'date'
                  ]





class OrderSerializer(serializers.ModelSerializer):
    #calling the product as a foreign key
    # For reading (returns full product data)
    product_data = ProductSerializer(source='product', read_only=True)
    # For writing (accepts product ID)
    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source='product',
        write_only=True
    )
    
    class Meta:
        model = Order
        fields = ['id', 'product_id', 'product_data', 'quantity', 
                 'descriptions', 'phone_number', 'email', 'status', 'date']