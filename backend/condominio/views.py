from django.shortcuts import render
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .serializer import (CasaSerial, RolSerial, PerfilSerial, AreaComunSerial, MascotaSerial, ConfiguracionGeneralSerial,
                          ReservaSerial, IncidenteSerial, InvitacionSerial, ComunicadoSerial, ExpensasSerial)
from .models import Casa, Rol, Perfil, AreaComun, Mascota, ConfiguracionGeneral, Reserva, Incidente, Invitacion, Comunicado, Expensas
import json
# Create your views here.

@csrf_exempt
@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    try:
        # Handle both JSON and form data
        if request.content_type == 'application/json':
            data = json.loads(request.body)
            username = data.get('username')
            password = data.get('password')
        else:
            username = request.POST.get('username')
            password = request.POST.get('password')
        
        if username and password:
            user = authenticate(request, username=username, password=password)
            if user:
                login(request, user)
                return Response({
                    'user': {
                        'id': user.id,
                        'username': user.username,
                        'email': user.email,
                        'first_name': user.first_name,
                        'last_name': user.last_name,
                    }
                }, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'Credenciales inválidas'}, status=status.HTTP_401_UNAUTHORIZED)
        else:
            return Response({'error': 'Username y password requeridos'}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({'error': f'Error interno: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@csrf_exempt
@api_view(['POST'])
def logout_view(request):
    logout(request)
    return Response({'message': 'Logout exitoso'}, status=status.HTTP_200_OK)

@api_view(['GET'])
def user_view(request):
    if request.user.is_authenticated:
        return Response({
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name,
        })
    else:
        return Response({'error': 'No autenticado'}, status=status.HTTP_401_UNAUTHORIZED)


class Casa_View(viewsets.ModelViewSet):
    serializer_class = CasaSerial
    queryset = Casa.objects.all()

class RolViewSet(viewsets.ModelViewSet):
    queryset = Rol.objects.all()
    serializer_class = RolSerial

class PerfilViewSet(viewsets.ModelViewSet):
    queryset = Perfil.objects.all()
    serializer_class = PerfilSerial

class AreaComunViewSet(viewsets.ModelViewSet):
    queryset = AreaComun.objects.all()
    serializer_class = AreaComunSerial

class MascotaViewSet(viewsets.ModelViewSet):
    queryset = Mascota.objects.select_related('casa').all()
    serializer_class = MascotaSerial

class ConfiguracionGeneralViewSet(viewsets.ModelViewSet):
    queryset = ConfiguracionGeneral.objects.all()
    serializer_class = ConfiguracionGeneralSerial

class ReservaViewSet(viewsets.ModelViewSet):
    queryset = Reserva.objects.select_related('area_comun', 'id_cop', 'id_adm').all()
    serializer_class = ReservaSerial

class IncidenteViewSet(viewsets.ModelViewSet):
    queryset = Incidente.objects.select_related('id_user', 'id_adm').all()
    serializer_class = IncidenteSerial

class InvitacionViewSet(viewsets.ModelViewSet):
    queryset = Invitacion.objects.select_related('casa', 'id_guardia').all()
    serializer_class = InvitacionSerial

class ComunicadoViewSet(viewsets.ModelViewSet):
    queryset = Comunicado.objects.select_related('id_cop', 'id_adm').all()
    serializer_class = ComunicadoSerial

class ExpensasViewSet(viewsets.ModelViewSet):
    queryset = Expensas.objects.select_related('casa', 'id_cop').all()
    serializer_class = ExpensasSerial