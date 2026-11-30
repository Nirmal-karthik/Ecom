from django.db import models

# Create your models here.
class Register(models.Model):
    fname = models.CharField(max_length=50)
    mail = models.EmailField(max_length=50)
    phno = models.CharField(max_length=50)
    ppass = models.CharField(max_length=50)
    cpass = models.CharField(max_length=50)

    def __str__(self):
        return self.fname    