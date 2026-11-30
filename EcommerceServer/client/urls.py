from django.urls import path
from .import views
urlpatterns=[
    path('',views.Home,name='home'),
    path('api/emp',views.EmpInfo,name='EmpInfo'),
    path('api/registerdata/',views.Registerview,name='registerdata'),
    path('api/userdatas/',views.Registeruserdatas,name='userdatas'),

]