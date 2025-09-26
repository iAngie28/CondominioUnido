"""
URL configuration for proyecto1 project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from condominio.auth_views import LoginView
from condominio.test_views import test_login, working_login
from django.views.decorators.csrf import csrf_exempt
from condominio.api_auth import api_login

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('condominio.urls')),
    path('api/v1/auth/api-login/', api_login, name='api_login'),  # Nueva ruta simplificada
    path('api/v1/auth/login/', csrf_exempt(working_login), name='working_login'),  # Ruta anterior
    path('api/v1/test/', test_login, name='test'),  # Ruta de prueba
]
