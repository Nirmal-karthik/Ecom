from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
# Create your viewsstatus

def Home(request):
    return HttpResponse("Hello World 🕺")

@api_view(["GET"])
def EmpInfo(request):
    datas=[
        {
            "id":1,
            "EmpName":"Anbu",
            "EmpRole":"Developer",
            "EmpSalary":35000
        },
        {
            "id":2,
            "EmpName":"Rajan",
            "EmpRole":"Tester",
            "EmpSalary":50000
        },
        {
            "id":3,
            "EmpName":"Guna",
            "EmpRole":"Fronend",
            "EmpSalary":25000
        },
        {
            "id":4,
            "EmpName":"Senthil",
            "EmpRole":"Backend",
            "EmpSalary":55000
        },
        {
            "id":5,
            "EmpName":"Velu",
            "EmpRole":"DataBase",
            "EmpSalary":70000
        }
    ]
    return Response(datas)


from .models import Register
from .serializers import Registerserializers

@api_view(['POST'])
def Registerview(request):
    print('front end data',request.data)
    mySerialize = Registerserializers(data=request.data)
    if mySerialize.is_valid():
        userRegister = mySerialize.save()
        Response({
            'Messages':"Register Successfully....! Datas Saved",
            'user': userRegister.id,
            'fname':userRegister.fname,
            'mail':userRegister.mail,
            'phno':userRegister.phno,
            'ppass':userRegister.ppass,
            'cpass':userRegister.cpass

        },status=status.HTTP_201_CREATED)
    return Response({
        'Messages':"Data not saved in db"
    },status=status.HTTP_400_BAD_REQUEST)

from .serializers import Registeruserdata

@api_view(['GET'])
def Registeruserdatas(request):
    myuserdata=Register.objects.all()
    print(myuserdata)
    myuserserializer=Registeruserdata(
        myuserdata,
        many=True
    )
    return Response(myuserserializer.data)