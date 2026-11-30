from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Register


#Method 1
# class Registerserializers(serializers.Serializer):
#     class Meta:
#         model = Register
#         fields = ['fname,','email','phno','ppass','cpass']

#Method 2
#  class Registerserializers(serializers.Serializer):
#     class Meta:
#         model = Register
#         fields = '__all__'

class Registerserializers(serializers.Serializer):
    fname=serializers.CharField(max_length=50)
    mail=serializers.EmailField(max_length=50)
    phno=serializers.BigIntegerField()
    ppass=serializers.CharField(max_length=50)
    cpass=serializers.CharField(max_length=50)

    def create(self,validate_data):
        return Register.objects.create(**validate_data)

class Registeruserdata(serializers.ModelSerializer):
    class Meta:
            model=Register
            fields='__all__'

