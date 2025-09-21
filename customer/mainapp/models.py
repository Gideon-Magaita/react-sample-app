from django.db import models
from django.core.validators import RegexValidator,EmailValidator
from django.core.exceptions import ValidationError


def custom_email_validation(value):
    if not value.endswith("@gmail.com"):
        raise ValidationError("Only Gmail addresses are allowed!")


STATUS=[
    ('New','New'),
    ('Used','Used'),
]

OrderStatus=[
    ('Pending','Pending'),
    ('Delivered','Delivered'),
]

class Product(models.Model):
    product_name = models.CharField(max_length=200)
    quantity = models.IntegerField()
    descriptions = models.TextField()
    price = models.FloatField()
    image = models.ImageField(blank=True,upload_to='images/')
    status = models.CharField(max_length=200,choices=STATUS)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.product_name


class Order(models.Model):
    product = models.ForeignKey(Product,null=True,blank=True,on_delete=models.CASCADE)
    quantity = models.IntegerField()
    descriptions = models.TextField()
    phone_number = models.CharField(max_length=13,
    validators=[
        RegexValidator(
        regex=r'^\+255\d{9}$',
        message = "Phone number must start with +255 followed by 9 digits",
        )]
    )
    email = models.EmailField(max_length=20,validators=[
        EmailValidator(message="Enter a valid email"),
        custom_email_validation,
    ])
    status = models.CharField(max_length=200,default='Pending',choices=OrderStatus)
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.product

